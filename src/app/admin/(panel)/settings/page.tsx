import type { Metadata } from "next";
import { ActionForm, ConfirmButton } from "@/components/admin/ActionForm";
import { Card, Field, Notice, PageTitle, StatusBadge } from "@/components/admin/ui";
import { DEFAULT_ANTHROPIC_MODEL } from "@/lib/ai/anthropic";
import { requireStaff } from "@/lib/auth";
import { STATIC_PAGES } from "@/lib/constants";
import { DEFAULT_PAGES } from "@/lib/demo/content";
import { getAiConfig, getEmailConfig, siteUrl, supabaseUrl } from "@/lib/env";
import { createServerSupabase } from "@/lib/supabase/server";
import type { Category, SiteSettings, StaffUser } from "@/lib/types";
import {
  addStaffAction,
  deleteCategoryAction,
  loadDemoContentAction,
  removeDemoContentAction,
  removeStaffAction,
  saveCategoryAction,
  savePageAction,
  saveSiteSettingsAction,
} from "./actions";

export const metadata: Metadata = { title: "Settings" };

const SOCIAL_FIELDS = [
  { name: "instagram_url", label: "Instagram" },
  { name: "youtube_url", label: "YouTube" },
  { name: "linkedin_url", label: "LinkedIn" },
  { name: "x_url", label: "X" },
  { name: "tiktok_url", label: "TikTok" },
] as const;

function IntegrationRow({
  name,
  ready,
  detail,
  readyLabel = "Ready",
}: {
  name: string;
  ready: boolean;
  detail: React.ReactNode;
  readyLabel?: string;
}) {
  return (
    <li className="flex flex-wrap items-start justify-between gap-3 border-b border-rule py-3 last:border-b-0">
      <div className="min-w-0">
        <p className="text-[0.8125rem] font-semibold">{name}</p>
        <div className="mt-0.5 text-xs leading-relaxed text-slate">{detail}</div>
      </div>
      {ready ? <StatusBadge status="active" label={readyLabel} /> : <StatusBadge status="paused" label="Not configured" />}
    </li>
  );
}

export default async function SettingsPage() {
  const staff = await requireStaff();
  const isAdmin = staff.role === "admin";
  const supabase = await createServerSupabase();

  const [settings, categories, pages, team, demoCount] = await Promise.all([
    supabase.from("site_settings").select("*").eq("id", 1).maybeSingle().then((r) => (r.data ?? {}) as Partial<SiteSettings>),
    supabase.from("categories").select("id,name,slug,description,sort_order").order("sort_order").order("name").then((r) => (r.data ?? []) as Category[]),
    supabase.from("pages").select("slug,title,content").then((r) => r.data ?? []),
    supabase.from("admin_users").select("id,email,full_name,role").order("role").order("email").then((r) => (r.data ?? []) as StaffUser[]),
    supabase.from("articles").select("id", { count: "exact", head: true }).eq("is_demo", true).then((r) => r.count ?? 0),
  ]);

  const email = getEmailConfig();
  const ai = getAiConfig();
  const pageMap = new Map(pages.map((p) => [p.slug, p]));

  return (
    <>
      <PageTitle title="Settings" description="Integrations, site details, topics, static pages and the team." />

      <div className="space-y-6">
        <Card
          title="Integrations"
          description="Keys are set as environment variables in Vercel (or .env.local on your computer), never in this dashboard."
        >
          <ul>
            <IntegrationRow
              name="Database, logins and image storage (Supabase)"
              ready
              readyLabel="Connected"
              detail={<>Project: {supabaseUrl.replace(/^https?:\/\//, "")}</>}
            />
            <IntegrationRow
              name="Email sending (Resend)"
              ready={email.configured}
              detail={
                email.configured ? (
                  <>Sending from {email.from}.</>
                ) : (
                  <>
                    Missing <code>{email.missing.join(", ")}</code>. Until these are set, newsletters can be written,
                    previewed and approved but not sent.
                  </>
                )
              }
            />
            <IntegrationRow
              name="AI assistant"
              ready={ai.configured}
              detail={
                ai.configured ? (
                  <>
                    Provider: {ai.provider}. Model: {ai.model || DEFAULT_ANTHROPIC_MODEL}.
                  </>
                ) : (
                  <>
                    Missing <code>AI_API_KEY</code>. Until it is set, summaries, drafts and AI carousel outlines are
                    unavailable; everything else works.
                  </>
                )
              }
            />
            <IntegrationRow
              name="Public site address"
              ready={!/localhost|127\.0\.0\.1/.test(siteUrl)}
              readyLabel="Set"
              detail={
                <>
                  {siteUrl}. Used in emails, the sitemap and social previews. Set <code>NEXT_PUBLIC_SITE_URL</code> to
                  your real domain in production.
                </>
              }
            />
          </ul>
        </Card>

        {!isAdmin && (
          <Notice tone="info">You are signed in as an editor. Site details, pages, the team and demonstration content are managed by admins.</Notice>
        )}

        {isAdmin && (
          <Card title="Site details" description="Shown in the footer and on the Contact page. Leave a field empty to hide it.">
            <ActionForm action={saveSiteSettingsAction} submitLabel="Save site details">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Contact email" htmlFor="contact_email" className="sm:col-span-2">
                  <input id="contact_email" name="contact_email" type="email" defaultValue={settings.contact_email ?? ""} className="field-input" />
                </Field>
                {SOCIAL_FIELDS.map((field) => (
                  <Field key={field.name} label={`${field.label} link`} htmlFor={field.name}>
                    <input id={field.name} name={field.name} type="url" placeholder="https://" defaultValue={settings[field.name] ?? ""} className="field-input" />
                  </Field>
                ))}
              </div>
            </ActionForm>
          </Card>
        )}

        <Card title="Topics" description="The topic list used on articles and in the public filters.">
          <ul className="divide-y divide-rule">
            {categories.map((category) => (
              <li key={category.id} className="py-3">
                <ActionForm action={saveCategoryAction} submitLabel="Save" variant="secondary" inline>
                  <input type="hidden" name="id" value={category.id} />
                  <Field label="Name" htmlFor={`name-${category.id}`} className="w-44">
                    <input id={`name-${category.id}`} name="name" defaultValue={category.name} maxLength={80} required className="field-input" />
                  </Field>
                  <Field label="Description" htmlFor={`desc-${category.id}`} className="min-w-48 flex-1">
                    <input id={`desc-${category.id}`} name="description" defaultValue={category.description ?? ""} maxLength={300} className="field-input" />
                  </Field>
                  <Field label="Order" htmlFor={`order-${category.id}`} className="w-20">
                    <input id={`order-${category.id}`} name="sort_order" type="number" defaultValue={category.sort_order} className="field-input" />
                  </Field>
                </ActionForm>
                {isAdmin && (
                  <div className="mt-2">
                    <ConfirmButton
                      action={deleteCategoryAction.bind(null, category.id)}
                      confirm={`Delete the topic "${category.name}"? Articles using it will have no topic.`}
                      variant="ghost"
                    >
                      Delete topic
                    </ConfirmButton>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-rule pt-4">
            <p className="mb-2 text-[0.8125rem] font-semibold">Add a topic</p>
            <ActionForm action={saveCategoryAction} submitLabel="Add topic" inline resetOnSuccess>
              <input type="hidden" name="id" value="" />
              <Field label="Name" htmlFor="new-cat-name" className="w-44">
                <input id="new-cat-name" name="name" maxLength={80} required className="field-input" />
              </Field>
              <Field label="Description" htmlFor="new-cat-desc" className="min-w-48 flex-1">
                <input id="new-cat-desc" name="description" maxLength={300} className="field-input" />
              </Field>
              <Field label="Order" htmlFor="new-cat-order" className="w-20">
                <input id="new-cat-order" name="sort_order" type="number" defaultValue={100} className="field-input" />
              </Field>
            </ActionForm>
          </div>
        </Card>

        {isAdmin && (
          <Card title="Static pages" description="About, Contact, Editorial Policy and Privacy Policy. Written in Markdown.">
            <div className="space-y-2">
              {STATIC_PAGES.map((page) => {
                const saved = pageMap.get(page.slug);
                const fallback = DEFAULT_PAGES[page.slug];
                return (
                  <details key={page.slug} className="border border-rule">
                    <summary className="cursor-pointer px-4 py-3 text-[0.8125rem] font-semibold">
                      {page.title}
                      <span className="ml-2 font-normal text-slate">
                        /{page.slug} · {saved ? "customised" : "using the default text"}
                      </span>
                    </summary>
                    <div className="border-t border-rule p-4">
                      <ActionForm action={savePageAction} submitLabel="Save page">
                        <input type="hidden" name="slug" value={page.slug} />
                        <div className="space-y-4">
                          <Field label="Page title" htmlFor={`page-title-${page.slug}`}>
                            <input id={`page-title-${page.slug}`} name="title" defaultValue={saved?.title ?? fallback?.title ?? page.title} maxLength={120} required className="field-input" />
                          </Field>
                          <Field label="Content" htmlFor={`page-content-${page.slug}`} hint="Markdown: ## for headings, - for lists, [text](https://link) for links.">
                            <textarea
                              id={`page-content-${page.slug}`}
                              name="content"
                              rows={16}
                              defaultValue={saved?.content ?? fallback?.content ?? ""}
                              className="field-input font-mono text-xs leading-relaxed"
                            />
                          </Field>
                        </div>
                      </ActionForm>
                    </div>
                  </details>
                );
              })}
            </div>
            <p className="mt-3 text-xs text-slate">
              The Privacy Policy and Editorial Policy are sensible starting points, not legal advice. Review them before launch.
            </p>
          </Card>
        )}

        <Card title="Team" description="People who can sign in to this dashboard.">
          <ul className="divide-y divide-rule">
            {team.map((member) => (
              <li key={member.id} className="flex flex-wrap items-center justify-between gap-3 py-2.5 text-[0.8125rem]">
                <span>
                  <span className="font-medium">{member.email}</span>
                  {member.id === staff.id && <span className="ml-2 text-xs text-slate">(you)</span>}
                </span>
                <span className="flex items-center gap-3">
                  <StatusBadge status={member.role} />
                  {isAdmin && member.id !== staff.id && (
                    <ConfirmButton action={removeStaffAction.bind(null, member.id)} confirm={`Remove dashboard access for ${member.email}?`} variant="ghost">
                      Remove
                    </ConfirmButton>
                  )}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-slate">
            Admins approve, publish, send newsletters and manage settings. Editors write, edit and submit for approval.
          </p>
          {isAdmin && (
            <div className="mt-4 border-t border-rule pt-4">
              <p className="text-[0.8125rem] font-semibold">Add a team member</p>
              <p className="mb-3 mt-0.5 text-xs leading-relaxed text-slate">
                First create their login in Supabase (Authentication → Users → Add user), then enter the same email here
                to give it dashboard access. To change someone&apos;s role, add them again with the new role.
              </p>
              <ActionForm action={addStaffAction} submitLabel="Add to team" inline resetOnSuccess>
                <Field label="Email" htmlFor="staff-email" className="min-w-56 flex-1">
                  <input id="staff-email" name="email" type="email" required className="field-input" />
                </Field>
                <Field label="Role" htmlFor="staff-role" className="w-36">
                  <select id="staff-role" name="role" defaultValue="editor" className="field-input">
                    <option value="editor">Editor</option>
                    <option value="admin">Admin</option>
                  </select>
                </Field>
              </ActionForm>
            </div>
          )}
        </Card>

        {isAdmin && (
          <Card
            title="Demonstration content"
            description="Sample stories for reviewing the design. Labelled “Demo” on the site and hidden from search engines."
          >
            <p className="text-[0.8125rem]">
              {demoCount > 0 ? (
                <>
                  <strong>{demoCount}</strong> demonstration {demoCount === 1 ? "article is" : "articles are"} currently
                  on the site. Remove them before launch.
                </>
              ) : (
                "No demonstration content is loaded."
              )}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <ConfirmButton action={loadDemoContentAction} confirm="Load the demonstration articles onto the site? They are clearly labelled and can be removed at any time." variant="secondary" size="md">
                Load demonstration content
              </ConfirmButton>
              {demoCount > 0 && (
                <ConfirmButton action={removeDemoContentAction} confirm="Remove every demonstration article and the sample newsletter edition?" size="md">
                  Remove demonstration content
                </ConfirmButton>
              )}
            </div>
          </Card>
        )}
      </div>
    </>
  );
}
