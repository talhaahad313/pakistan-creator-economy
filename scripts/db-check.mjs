#!/usr/bin/env node
/**
 * Verifies the SQL in supabase/migrations without needing a Supabase project.
 *
 * It starts an in-memory Postgres (PGlite), adds a minimal stand-in for the
 * parts of Supabase the migrations depend on (the anon / authenticated roles,
 * auth.users, auth.uid() and the storage tables), applies every migration in
 * order and then checks the security rules by acting as each kind of user.
 *
 * Run with: npm run db:check
 */
import { PGlite } from "@electric-sql/pglite";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const migrationsDir = join(root, "supabase", "migrations");

const SUPABASE_SHIM = `
  create role anon nologin;
  create role authenticated nologin;
  create role service_role nologin bypassrls;

  create schema auth;
  create table auth.users (
    id uuid primary key default gen_random_uuid(),
    email text
  );
  create function auth.uid() returns uuid language sql stable as $$
    select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
  $$;
  grant usage on schema auth to anon, authenticated;
  grant execute on function auth.uid() to anon, authenticated;

  create schema storage;
  create table storage.buckets (
    id text primary key,
    name text,
    public boolean,
    file_size_limit bigint,
    allowed_mime_types text[]
  );
  create table storage.objects (
    id uuid primary key default gen_random_uuid(),
    bucket_id text,
    name text
  );
  alter table storage.objects enable row level security;

  grant usage on schema public to anon, authenticated;
`;

const db = new PGlite();
let passed = 0;
let failed = 0;

function ok(name) {
  passed += 1;
  console.log(`  ✓ ${name}`);
}
function fail(name, detail) {
  failed += 1;
  console.log(`  ✗ ${name}\n      ${detail}`);
}

/** Run statements as a given API role and (optionally) signed-in user. */
async function as(role, uid, fn) {
  await db.exec("begin");
  try {
    await db.exec(`set local role ${role}`);
    await db.query("select set_config('request.jwt.claim.sub', $1, true)", [uid ?? ""]);
    const result = await fn();
    await db.exec("commit");
    return result;
  } catch (error) {
    await db.exec("rollback");
    throw error;
  }
}

async function expectOk(name, fn, check) {
  try {
    const result = await fn();
    if (check && !check(result)) return fail(name, `unexpected result: ${JSON.stringify(result?.rows ?? result)}`);
    ok(name);
    return result;
  } catch (error) {
    fail(name, error.message);
  }
}

async function expectError(name, fn, pattern) {
  try {
    await fn();
    fail(name, "expected this to be refused, but it succeeded");
  } catch (error) {
    if (pattern && !pattern.test(error.message)) return fail(name, `wrong error: ${error.message}`);
    ok(name);
  }
}

const rows = (r) => r.rows;
const one = (r) => r.rows[0];

async function main() {
  console.log("Applying Supabase stand-in and migrations");
  await db.exec(SUPABASE_SHIM);
  const files = readdirSync(migrationsDir).filter((f) => f.endsWith(".sql")).sort();
  for (const file of files) {
    try {
      await db.exec(readFileSync(join(migrationsDir, file), "utf8"));
      ok(`migration ${file}`);
    } catch (error) {
      fail(`migration ${file}`, error.message);
      throw new Error("Migrations did not apply; stopping.");
    }
  }

  // --- Fixtures (created as the database owner) --------------------------------
  const admin = one(await db.query("insert into auth.users (email) values ('admin@example.test') returning id")).id;
  const editor = one(await db.query("insert into auth.users (email) values ('editor@example.test') returning id")).id;
  const outsider = one(await db.query("insert into auth.users (email) values ('outsider@example.test') returning id")).id;
  const invitee = one(await db.query("insert into auth.users (email) values ('invitee@example.test') returning id")).id;
  await db.query("insert into public.admin_users (id, email, role) values ($1, 'admin@example.test', 'admin')", [admin]);
  await db.query("insert into public.admin_users (id, email, role) values ($1, 'editor@example.test', 'editor')", [editor]);

  console.log("\nSeed data");
  await expectOk("topic categories are seeded", () => db.query("select count(*)::int as n from public.categories"), (r) => one(r).n === 7);
  await expectOk("site settings row exists", () => db.query("select count(*)::int as n from public.site_settings"), (r) => one(r).n === 1);
  await expectOk("media bucket is created", () => db.query("select public from storage.buckets where id = 'media'"), (r) => one(r)?.public === true);

  console.log("\nNewsletter sign-up (visitor)");
  await expectError("visitor cannot read the subscriber list", () =>
    as("anon", null, () => db.query("select * from public.newsletter_subscribers")), /permission denied/);
  await expectError("visitor cannot insert a subscriber directly", () =>
    as("anon", null, () => db.query("insert into public.newsletter_subscribers (email, consent) values ('x@example.test', true)")), /permission denied/);
  await expectOk("visitor can subscribe through the function", () =>
    as("anon", null, () => db.query("select public.subscribe_newsletter('  Reader@Example.test ', 'I agree', 'test') as r")), (r) => one(r).r === "subscribed");
  await expectOk("email is stored lower-cased with consent recorded", () =>
    db.query("select email, consent, consent_text, status from public.newsletter_subscribers"),
    (r) => rows(r).length === 1 && one(r).email === "reader@example.test" && one(r).consent === true && one(r).consent_text === "I agree");
  await expectOk("duplicate sign-up does not create a second row", () =>
    as("anon", null, () => db.query("select public.subscribe_newsletter('reader@example.test', 'I agree') as r")), (r) => one(r).r === "already_subscribed");
  await expectError("invalid email is rejected", () =>
    as("anon", null, () => db.query("select public.subscribe_newsletter('not-an-email', 'I agree')")), /invalid_email/);
  await expectError("sign-up without consent wording is rejected", () =>
    as("anon", null, () => db.query("select public.subscribe_newsletter('other@example.test', '  ')")), /consent_required/);

  const token = one(await db.query("select unsubscribe_token from public.newsletter_subscribers")).unsubscribe_token;
  await expectOk("unknown unsubscribe token returns false", () =>
    as("anon", null, () => db.query("select public.unsubscribe_newsletter(gen_random_uuid()) as r")), (r) => one(r).r === false);
  await expectOk("visitor can unsubscribe with their token", () =>
    as("anon", null, () => db.query("select public.unsubscribe_newsletter($1) as r", [token])), (r) => one(r).r === true);
  await expectOk("status and timestamp are updated on unsubscribe", () =>
    db.query("select status, unsubscribed_at from public.newsletter_subscribers"), (r) => one(r).status === "unsubscribed" && one(r).unsubscribed_at !== null);
  await expectOk("subscribing again reactivates the same row", () =>
    as("anon", null, () => db.query("select public.subscribe_newsletter('reader@example.test', 'I agree') as r")), (r) => one(r).r === "resubscribed");
  await expectError("an active subscription cannot exist without consent", () =>
    db.query("insert into public.newsletter_subscribers (email, status, consent) values ('noconsent@example.test', 'subscribed', false)"), /newsletter_subscribers_consent/);

  console.log("\nArticle workflow");
  await expectError("signed-in non-staff user cannot create an article", () =>
    as("authenticated", outsider, () => db.query("insert into public.articles (title, slug) values ('Nope', 'nope')")), /row-level security/);
  await expectError("visitor cannot create an article", () =>
    as("anon", null, () => db.query("insert into public.articles (title, slug) values ('Nope', 'nope-2')")), /permission denied/);

  const draft = await expectOk("editor can create a draft", () =>
    as("authenticated", editor, () => db.query("insert into public.articles (title, slug, status) values ('First story', 'first-story', 'draft') returning id, created_by")),
    (r) => one(r).created_by === editor);
  const articleId = one(draft).id;

  await expectOk("visitor cannot see a draft", () =>
    as("anon", null, () => db.query("select id from public.articles")), (r) => rows(r).length === 0);
  await expectOk("signed-in non-staff user cannot see a draft", () =>
    as("authenticated", outsider, () => db.query("select id from public.articles")), (r) => rows(r).length === 0);
  await expectError("editor cannot publish", () =>
    as("authenticated", editor, () => db.query("update public.articles set status = 'published' where id = $1", [articleId])), /Only an admin/);
  await expectError("editor cannot approve", () =>
    as("authenticated", editor, () => db.query("update public.articles set status = 'approved' where id = $1", [articleId])), /Only an admin/);
  await expectOk("editor can submit for review", () =>
    as("authenticated", editor, () => db.query("update public.articles set status = 'in_review' where id = $1 returning status", [articleId])), (r) => one(r).status === "in_review");
  await expectOk("admin can approve; approval is stamped", () =>
    as("authenticated", admin, () => db.query("update public.articles set status = 'approved' where id = $1 returning approved_by, approved_at, published_at", [articleId])),
    (r) => one(r).approved_by === admin && one(r).approved_at !== null && one(r).published_at === null);
  await expectOk("approved but unpublished article stays private", () =>
    as("anon", null, () => db.query("select id from public.articles")), (r) => rows(r).length === 0);
  await expectOk("admin can publish; publish time is stamped", () =>
    as("authenticated", admin, () => db.query("update public.articles set status = 'published' where id = $1 returning published_at, approved_by", [articleId])),
    (r) => one(r).published_at !== null && one(r).approved_by === admin);
  await expectOk("visitor can now read the published article", () =>
    as("anon", null, () => db.query("select id from public.articles")), (r) => rows(r).length === 1);
  await expectError("editor cannot change a published article", () =>
    as("authenticated", editor, () => db.query("update public.articles set title = 'Changed' where id = $1", [articleId])), /Only an admin/);
  await expectOk("non-staff user cannot change a published article (no rows affected)", () =>
    as("authenticated", outsider, () => db.query("update public.articles set title = 'Hacked' where id = $1 returning id", [articleId])), (r) => rows(r).length === 0);
  await expectError("visitor cannot update articles", () =>
    as("anon", null, () => db.query("update public.articles set title = 'Hacked'")), /permission denied/);

  await expectOk("admin can schedule an article for the future", () =>
    as("authenticated", admin, () => db.query("insert into public.articles (title, slug, status, published_at) values ('Later', 'later', 'published', now() + interval '2 days') returning id")));
  await expectOk("scheduled article is hidden from visitors until its time", () =>
    as("anon", null, () => db.query("select slug from public.articles")), (r) => rows(r).length === 1 && one(r).slug === "first-story");

  await expectOk("unpublishing clears the approval", () =>
    as("authenticated", admin, () => db.query("update public.articles set status = 'draft' where id = $1 returning approved_at", [articleId])), (r) => one(r).approved_at === null);
  await expectOk("unpublished article disappears from the public site", () =>
    as("anon", null, () => db.query("select id from public.articles")), (r) => rows(r).length === 0);
  await expectError("slug must be URL-safe", () =>
    as("authenticated", admin, () => db.query("insert into public.articles (title, slug) values ('Bad', 'Bad Slug!')")), /check constraint/);
  await expectError("source link must be http(s)", () =>
    as("authenticated", admin, () => db.query("insert into public.articles (title, slug, source_url) values ('Bad', 'bad-url', 'javascript:alert(1)')")), /check constraint/);
  await expectOk("editor cannot delete an article (no rows affected)", () =>
    as("authenticated", editor, () => db.query("delete from public.articles where id = $1 returning id", [articleId])), (r) => rows(r).length === 0);
  await expectOk("editor can add an internal note", () =>
    as("authenticated", editor, () => db.query("insert into public.article_notes (article_id, author_id, body) values ($1, $2, 'Check the figure in paragraph two') returning id", [articleId, editor])));
  await expectError("visitor cannot read internal notes", () =>
    as("anon", null, () => db.query("select * from public.article_notes")), /permission denied/);
  await expectOk("non-staff user sees no internal notes", () =>
    as("authenticated", outsider, () => db.query("select * from public.article_notes")), (r) => rows(r).length === 0);
  await expectOk("admin can delete an article", () =>
    as("authenticated", admin, () => db.query("delete from public.articles where slug = 'later' returning id")), (r) => rows(r).length === 1);

  console.log("\nSources and taxonomy");
  await expectOk("editor can add a source", () =>
    as("authenticated", editor, () => db.query("insert into public.sources (name, website_url) values ('Example Wire', 'https://example.test') returning id")));
  await expectError("visitor cannot read the source library", () =>
    as("anon", null, () => db.query("select * from public.sources")), /permission denied/);
  await expectOk("visitor can read categories", () =>
    as("anon", null, () => db.query("select slug from public.categories")), (r) => rows(r).length === 7);
  await expectError("visitor cannot add a category", () =>
    as("anon", null, () => db.query("insert into public.categories (name, slug) values ('X', 'x')")), /permission denied/);

  console.log("\nNewsletter editions");
  const edition = await expectOk("editor can create a draft edition", () =>
    as("authenticated", editor, () => db.query("insert into public.newsletter_editions (title, slug) values ('Brief 1', 'brief-1') returning id")));
  const editionId = one(edition).id;
  await expectError("editor cannot approve an edition", () =>
    as("authenticated", editor, () => db.query("update public.newsletter_editions set status = 'approved' where id = $1", [editionId])), /Only an admin/);
  await expectOk("admin can approve; approval is stamped", () =>
    as("authenticated", admin, () => db.query("update public.newsletter_editions set status = 'approved' where id = $1 returning approved_by", [editionId])), (r) => one(r).approved_by === admin);
  await expectError("editor cannot change an approved edition", () =>
    as("authenticated", editor, () => db.query("update public.newsletter_editions set title = 'Changed' where id = $1", [editionId])), /Only an admin/);
  await expectOk("unsent edition is hidden from visitors", () =>
    as("anon", null, () => db.query("select id from public.newsletter_editions")), (r) => rows(r).length === 0);
  await expectOk("admin can mark an edition sent; sent time is stamped", () =>
    as("authenticated", admin, () => db.query("update public.newsletter_editions set status = 'sent' where id = $1 returning sent_at", [editionId])), (r) => one(r).sent_at !== null);
  await expectOk("sent edition appears in the public archive", () =>
    as("anon", null, () => db.query("select id from public.newsletter_editions")), (r) => rows(r).length === 1);

  const subscriberId = one(await db.query("select id from public.newsletter_subscribers")).id;
  await expectOk("admin can record a delivery", () =>
    as("authenticated", admin, () => db.query("insert into public.newsletter_deliveries (edition_id, subscriber_id, status) values ($1, $2, 'sent')", [editionId, subscriberId])));
  await expectError("the same person cannot be recorded twice for one edition", () =>
    as("authenticated", admin, () => db.query("insert into public.newsletter_deliveries (edition_id, subscriber_id, status) values ($1, $2, 'sent')", [editionId, subscriberId])), /duplicate key/);
  await expectOk("staff can read subscribers", () =>
    as("authenticated", editor, () => db.query("select email from public.newsletter_subscribers")), (r) => rows(r).length === 1);
  await expectOk("non-staff user sees no subscribers", () =>
    as("authenticated", outsider, () => db.query("select email from public.newsletter_subscribers")), (r) => rows(r).length === 0);

  console.log("\nCarousels");
  const carousel = await expectOk("editor can create a carousel", () =>
    as("authenticated", editor, () => db.query("insert into public.carousel_projects (title) values ('Test carousel') returning id")));
  const carouselId = one(carousel).id;
  const slides = JSON.stringify([
    { slide_type: "cover", headline: "One", body: "", background_style: "dark" },
    { slide_type: "point", headline: "Two", body: "Body", background_style: "light" },
    { slide_type: "cta", headline: "Three", body: "", background_style: "brand" },
  ]);
  await expectOk("slides are saved in order", () =>
    as("authenticated", editor, () => db.query("select public.replace_carousel_slides($1, $2::jsonb) as n", [carouselId, slides])), (r) => one(r).n === 3);
  const reordered = JSON.stringify([
    { slide_type: "cta", headline: "Three", body: "", background_style: "brand" },
    { slide_type: "cover", headline: "One", body: "", background_style: "dark" },
  ]);
  await expectOk("slides can be replaced and reordered", () =>
    as("authenticated", editor, () => db.query("select public.replace_carousel_slides($1, $2::jsonb) as n", [carouselId, reordered])), (r) => one(r).n === 2);
  await expectOk("slide order and count match after reordering", () =>
    db.query("select s.headline, p.slide_count from public.carousel_slides s join public.carousel_projects p on p.id = s.carousel_id where s.carousel_id = $1 order by s.slide_number", [carouselId]),
    (r) => rows(r).length === 2 && rows(r)[0].headline === "Three" && rows(r)[0].slide_count === 2);
  await expectError("non-staff user cannot touch a carousel", () =>
    as("authenticated", outsider, () => db.query("select public.replace_carousel_slides($1, $2::jsonb)", [carouselId, slides])), /carousel_not_found/);
  await expectError("editor cannot approve a carousel", () =>
    as("authenticated", editor, () => db.query("update public.carousel_projects set status = 'approved' where id = $1", [carouselId])), /Only an admin/);
  await expectOk("admin can approve a carousel", () =>
    as("authenticated", admin, () => db.query("update public.carousel_projects set status = 'approved' where id = $1 returning approved_by", [carouselId])), (r) => one(r).approved_by === admin);

  console.log("\nTeam and audit");
  await expectError("editor cannot add team members", () =>
    as("authenticated", editor, () => db.query("select public.add_staff_member('invitee@example.test', 'editor')")), /Only an admin/);
  await expectError("editor cannot promote themselves", () =>
    as("authenticated", editor, () => db.query("update public.admin_users set role = 'admin' where id = $1 returning id", [editor]).then((r) => {
      if (rows(r).length === 0) throw new Error("refused: no rows affected");
    })), /refused/);
  await expectError("non-staff user cannot grant themselves access", () =>
    as("authenticated", outsider, () => db.query("insert into public.admin_users (id, email, role) values ($1, 'outsider@example.test', 'admin')", [outsider])), /row-level security/);
  await expectOk("admin can add an existing user to the team", () =>
    as("authenticated", admin, () => db.query("select public.add_staff_member('Invitee@Example.test', 'editor') as r")), (r) => one(r).r === "added");
  await expectOk("adding an unknown email reports user_not_found", () =>
    as("authenticated", admin, () => db.query("select public.add_staff_member('nobody@example.test', 'editor') as r")), (r) => one(r).r === "user_not_found");
  await expectError("the last admin cannot be removed", () =>
    as("authenticated", admin, () => db.query("delete from public.admin_users where id = $1", [admin])), /at least one admin/);
  await expectError("the last admin cannot be demoted", () =>
    as("authenticated", admin, () => db.query("update public.admin_users set role = 'editor' where id = $1", [admin])), /at least one admin/);
  await expectOk("admin can remove an editor", () =>
    as("authenticated", admin, () => db.query("delete from public.admin_users where id = $1 returning id", [invitee])), (r) => rows(r).length === 1);
  await expectOk("staff can record their own activity", () =>
    as("authenticated", editor, () => db.query("insert into public.activity_log (actor_id, action, entity_type) values ($1, 'created', 'article')", [editor])));
  await expectError("staff cannot record activity as someone else", () =>
    as("authenticated", editor, () => db.query("insert into public.activity_log (actor_id, action, entity_type) values ($1, 'created', 'article')", [admin])), /row-level security/);

  console.log("\nSettings, pages and storage");
  await expectOk("visitor can read site settings", () =>
    as("anon", null, () => db.query("select id from public.site_settings")), (r) => rows(r).length === 1);
  await expectOk("editor cannot change site settings (no rows affected)", () =>
    as("authenticated", editor, () => db.query("update public.site_settings set contact_email = 'x@example.test' returning id")), (r) => rows(r).length === 0);
  await expectOk("admin can change site settings", () =>
    as("authenticated", admin, () => db.query("update public.site_settings set contact_email = 'hello@example.test' returning id")), (r) => rows(r).length === 1);
  await expectOk("admin can save a static page", () =>
    as("authenticated", admin, () => db.query("insert into public.pages (slug, title, content) values ('about', 'About', 'Hello') returning slug")));
  await expectError("unknown page slugs are rejected", () =>
    as("authenticated", admin, () => db.query("insert into public.pages (slug, title) values ('jobs', 'Jobs')")), /check constraint/);
  await db.exec("grant usage on schema storage to anon, authenticated; grant select, insert on storage.objects to anon, authenticated");
  await expectError("non-staff user cannot upload media", () =>
    as("authenticated", outsider, () => db.query("insert into storage.objects (bucket_id, name) values ('media', 'a.png')")), /row-level security/);
  await expectOk("staff can upload media", () =>
    as("authenticated", editor, () => db.query("insert into storage.objects (bucket_id, name) values ('media', 'a.png')")));
  await expectError("staff cannot upload to another bucket", () =>
    as("authenticated", editor, () => db.query("insert into storage.objects (bucket_id, name) values ('private', 'a.png')")), /row-level security/);

  console.log(`\n${passed} passed, ${failed} failed`);
  await db.close();
  process.exit(failed === 0 ? 0 : 1);
}

main().catch(async (error) => {
  console.error(`\n${error.message}`);
  console.log(`\n${passed} passed, ${failed + 1} failed`);
  process.exit(1);
});
