"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import {
  addArticleNoteAction,
  deleteArticleAction,
  saveArticleAction,
  type ArticleInput,
  type ArticleIntent,
} from "@/app/admin/(panel)/articles/actions";
import {
  ARTICLE_STATUSES,
  CONTENT_TYPES,
  CREATOR_TYPES,
  GEOGRAPHIES,
  type ArticleStatus,
} from "@/lib/constants";
import type { ArticleNote, StaffRole } from "@/lib/types";
import { formatDateTime, slugify } from "@/lib/utils";
import { AiAssistant, type AiApply } from "./AiAssistant";
import { ImageField } from "./ImageField";
import { MarkdownEditor } from "./MarkdownEditor";
import { Button, ButtonLink, Card, Field, Notice, StatusBadge } from "./ui";

type FormState = Required<Omit<ArticleInput, "id">> & { id?: string };

type Option = { id: string; name: string };

export type ArticleEditorProps = {
  initial: FormState;
  initialStatus: ArticleStatus | null;
  role: StaffRole;
  categories: (Option & { slug: string })[];
  sources: Option[];
  notes: ArticleNote[];
  aiConfigured: boolean;
  justCreated?: boolean;
};

/** ISO timestamp -> value for <input type="datetime-local"> in the browser's timezone. */
function toLocalInput(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function fromLocalInput(value: string): string {
  if (!value) return "";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "" : d.toISOString();
}

export function ArticleEditor({
  initial,
  initialStatus,
  role,
  categories,
  sources,
  notes,
  aiConfigured,
  justCreated,
}: ArticleEditorProps) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initial);
  const [status, setStatus] = useState<ArticleStatus | null>(initialStatus);
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.slug));
  const [dirty, setDirty] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<{ tone: "success" | "error"; text: string } | null>(
    justCreated ? { tone: "success", text: "Draft created." } : null,
  );
  const [pendingIntent, setPendingIntent] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const [tagsText, setTagsText] = useState(initial.tags.join(", "));
  const [takeawaysText, setTakeawaysText] = useState(initial.key_takeaways.join("\n"));
  const [noteText, setNoteText] = useState("");

  const isAdmin = role === "admin";
  const isNew = !form.id;
  const locked = !isAdmin && (status === "approved" || status === "published");
  const busy = pendingIntent !== null;

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setDirty(true);
  };

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const payload = (): ArticleInput => ({
    ...form,
    slug: form.slug || slugify(form.title),
    tags: tagsText.split(",").map((t) => t.trim()).filter(Boolean),
    key_takeaways: takeawaysText.split("\n").map((t) => t.replace(/^[-*\d.\s]+/, "").trim()).filter(Boolean),
  });

  const submit = (intent: ArticleIntent, reason?: string) => {
    setMessage(null);
    setErrors({});
    setPendingIntent(intent);
    startTransition(async () => {
      const result = await saveArticleAction(payload(), intent, reason);
      setPendingIntent(null);
      if (!result.ok) {
        setErrors(result.fieldErrors ?? {});
        setMessage({ tone: "error", text: result.message });
        return;
      }
      setDirty(false);
      if (result.data) {
        setStatus(result.data.status);
        setForm((f) => ({ ...f, id: result.data!.id, slug: result.data!.slug }));
        setSlugTouched(true);
      }
      setMessage({ tone: "success", text: result.message ?? "Saved." });
      router.refresh();
    });
  };

  const applyAi = (patch: AiApply) => {
    setForm((f) => {
      const next = { ...f, ai_assisted: true };
      if (patch.title !== undefined) {
        next.title = patch.title;
        if (!slugTouched) next.slug = slugify(patch.title);
      }
      if (patch.excerpt !== undefined) next.excerpt = patch.excerpt;
      if (patch.content !== undefined) next.content = patch.content;
      if (patch.appendContent) next.content = f.content.trim() ? `${f.content.trim()}\n\n${patch.appendContent}` : patch.appendContent;
      if (patch.why_it_matters !== undefined) next.why_it_matters = patch.why_it_matters;
      if (patch.content_type) next.content_type = patch.content_type;
      if (patch.geography) next.geography = patch.geography;
      if (patch.creator_type !== undefined) next.creator_type = patch.creator_type;
      if (patch.category_slug) {
        const match = categories.find((c) => c.slug === patch.category_slug);
        if (match) next.category_id = match.id;
      }
      return next;
    });
    if (patch.key_takeaways) setTakeawaysText(patch.key_takeaways.join("\n"));
    setDirty(true);
  };

  // Captured once when the editor opens; good enough to label "Scheduled".
  const [openedAt] = useState(() => Date.now());
  const scheduled = Boolean(form.published_at) && new Date(form.published_at).getTime() > openedAt;
  const statusLabel = ARTICLE_STATUSES.find((s) => s.value === status)?.label ?? "New";

  const label = (intent: string, idle: string) => (pendingIntent === intent ? "Working…" : idle);

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
      {/* ------------------------------------------------------------ main */}
      <div className="min-w-0 space-y-6">
        {message && <Notice tone={message.tone}>{message.text}</Notice>}
        {locked && (
          <Notice tone="warning">
            This article is {statusLabel.toLowerCase()}. Only an admin can change it now.
          </Notice>
        )}
        {form.ai_assisted && (
          <Notice tone="info">
            AI helped draft this article. Check every fact, figure and quotation against the source before
            submitting it.
          </Notice>
        )}

        <Card title="Story">
          <div className="space-y-4">
            <Field label="Headline" htmlFor="title" error={errors.title}>
              <input
                id="title"
                value={form.title}
                maxLength={300}
                onChange={(e) => {
                  set("title", e.target.value);
                  if (!slugTouched) setForm((f) => ({ ...f, slug: slugify(e.target.value) }));
                }}
                className="field-input font-display text-lg font-semibold"
              />
            </Field>

            <Field
              label="URL slug"
              htmlFor="slug"
              error={errors.slug}
              hint={
                status === "published"
                  ? "Changing the slug of a published article breaks existing links to it."
                  : `The article will live at /articles/${form.slug || "your-slug"}`
              }
            >
              <input
                id="slug"
                value={form.slug}
                maxLength={90}
                onChange={(e) => {
                  setSlugTouched(true);
                  set("slug", e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/-{2,}/g, "-"));
                }}
                className="field-input font-mono text-xs"
              />
            </Field>

            <Field
              label="Short description"
              htmlFor="excerpt"
              error={errors.excerpt}
              hint={`${form.excerpt.length}/600. Shown on cards, in search results and under the headline.`}
            >
              <textarea
                id="excerpt"
                value={form.excerpt}
                rows={3}
                maxLength={600}
                onChange={(e) => set("excerpt", e.target.value)}
                className="field-input"
              />
            </Field>

            <Field label="Body" htmlFor="content" error={errors.content} hint="Markdown. Write original summary and analysis; never paste another publication's article.">
              <MarkdownEditor id="content" value={form.content} onChange={(v) => set("content", v)} invalid={Boolean(errors.content)} />
            </Field>

            <Field label="Key takeaways" htmlFor="takeaways" hint="One per line, up to ten. Shown in a box above the article body.">
              <textarea
                id="takeaways"
                value={takeawaysText}
                rows={4}
                onChange={(e) => {
                  setTakeawaysText(e.target.value);
                  setDirty(true);
                }}
                className="field-input"
              />
            </Field>

            <Field label="Why it matters for Pakistani creators" htmlFor="why" hint="Your analysis. Shown at the end of the article and in the newsletter.">
              <textarea
                id="why"
                value={form.why_it_matters}
                rows={3}
                maxLength={2000}
                onChange={(e) => set("why_it_matters", e.target.value)}
                className="field-input"
              />
            </Field>
          </div>
        </Card>

        <Card title="Source attribution" description="Always credit and link the original reporting.">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="From the source library" htmlFor="source_id" hint={<Link href="/admin/sources" className="underline">Manage sources</Link>}>
              <select
                id="source_id"
                value={form.source_id}
                onChange={(e) => {
                  const id = e.target.value;
                  const match = sources.find((s) => s.id === id);
                  setForm((f) => ({ ...f, source_id: id, source_name: match ? match.name : f.source_name }));
                  setDirty(true);
                }}
                className="field-input"
              >
                <option value="">Not in the library</option>
                {sources.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Source name" htmlFor="source_name" hint="Shown publicly, e.g. the publication or channel.">
              <input id="source_name" value={form.source_name} maxLength={200} onChange={(e) => set("source_name", e.target.value)} className="field-input" />
            </Field>
            <Field label="Original link" htmlFor="source_url" error={errors.source_url} className="sm:col-span-2">
              <input id="source_url" type="url" value={form.source_url} placeholder="https://" onChange={(e) => set("source_url", e.target.value)} className="field-input" />
            </Field>
            <Field label="Original author" htmlFor="source_author">
              <input id="source_author" value={form.source_author} maxLength={200} onChange={(e) => set("source_author", e.target.value)} className="field-input" />
            </Field>
            <Field label="Originally published" htmlFor="original_published_at">
              <input
                id="original_published_at"
                type="date"
                value={form.original_published_at ? form.original_published_at.slice(0, 10) : ""}
                onChange={(e) => set("original_published_at", e.target.value ? `${e.target.value}T12:00:00.000Z` : "")}
                className="field-input"
              />
            </Field>
            <Field label="Date discovered" htmlFor="discovered_at" hint="When we first found this story.">
              <input
                id="discovered_at"
                type="date"
                value={form.discovered_at ? form.discovered_at.slice(0, 10) : ""}
                onChange={(e) => set("discovered_at", e.target.value ? `${e.target.value}T12:00:00.000Z` : "")}
                className="field-input"
              />
            </Field>
          </div>
        </Card>

        {form.id && (
          <Card title="Editorial notes" description="Private to the team: rejection reasons, facts to check, reminders.">
            {notes.length === 0 ? (
              <p className="text-[0.8125rem] text-slate">No notes yet.</p>
            ) : (
              <ul className="space-y-3">
                {notes.map((note) => (
                  <li key={note.id} className="border-l-2 border-rule pl-3 text-[0.8125rem]">
                    <p className="whitespace-pre-line">{note.body}</p>
                    <p className="mt-1 text-xs text-slate">
                      {note.kind !== "note" && <span className="mr-1.5 font-semibold capitalize text-brand">{note.kind}</span>}
                      {note.author_email?.split("@")[0]} · {formatDateTime(note.created_at)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-4 flex gap-2">
              <label htmlFor="note" className="sr-only">
                Add a note
              </label>
              <input id="note" value={noteText} onChange={(e) => setNoteText(e.target.value)} placeholder="Add a note for the team" className="field-input" />
              <Button
                disabled={busy || !noteText.trim()}
                onClick={() => {
                  setPendingIntent("note");
                  startTransition(async () => {
                    const result = await addArticleNoteAction(form.id!, noteText);
                    setPendingIntent(null);
                    if (!result.ok) return setMessage({ tone: "error", text: result.message });
                    setNoteText("");
                    router.refresh();
                  });
                }}
              >
                {label("note", "Add note")}
              </Button>
            </div>
          </Card>
        )}
      </div>

      {/* --------------------------------------------------------- sidebar */}
      <div className="space-y-6">
        <Card title="Status">
          <div className="flex items-center justify-between gap-2">
            <StatusBadge
              status={status === "published" && scheduled ? "scheduled" : (status ?? "draft")}
              label={status === "published" && scheduled ? "Scheduled" : statusLabel}
            />
            {dirty && <span className="text-xs text-slate">Unsaved changes</span>}
          </div>

          <div className="mt-4 space-y-2">
            <Button variant="primary" className="w-full" disabled={busy || locked} onClick={() => submit("save")}>
              {label("save", isNew ? "Save draft" : status === "published" ? "Update live article" : "Save")}
            </Button>

            {!isNew && (status === "inbox" || status === "rejected" || status === "archived") && (
              <Button className="w-full" disabled={busy} onClick={() => submit("draft")}>
                {label("draft", "Move to drafts")}
              </Button>
            )}

            {(isNew || status === "draft" || status === "inbox" || status === "rejected") && (
              <Button className="w-full" disabled={busy} onClick={() => submit("submit")}>
                {label("submit", "Submit for approval")}
              </Button>
            )}

            {isAdmin && status === "in_review" && (
              <div className="grid grid-cols-2 gap-2">
                <Button disabled={busy} onClick={() => submit("approve")}>
                  {label("approve", "Approve")}
                </Button>
                <Button
                  variant="danger"
                  disabled={busy}
                  onClick={() => {
                    const reason = window.prompt("What needs to change? This is saved as a note for the writer.");
                    if (reason && reason.trim()) submit("reject", reason);
                  }}
                >
                  {label("reject", "Reject")}
                </Button>
              </div>
            )}

            {isAdmin && status !== "published" && status !== "archived" && (
              <Button variant="brand" className="w-full" disabled={busy} onClick={() => submit("publish")}>
                {label("publish", scheduled ? "Approve & schedule" : status === "approved" ? "Publish now" : "Approve & publish now")}
              </Button>
            )}

            {isAdmin && status === "published" && (
              <Button variant="danger" className="w-full" disabled={busy} onClick={() => submit("unpublish")}>
                {label("unpublish", "Unpublish")}
              </Button>
            )}
          </div>

          {!isAdmin && (
            <p className="mt-3 text-xs leading-relaxed text-slate">
              Editors write and submit. An admin approves and publishes.
            </p>
          )}

          <div className="mt-4 border-t border-rule pt-4">
            <Field
              label="Publish date and time"
              htmlFor="published_at"
              hint={
                status === "published"
                  ? "Shown on the article."
                  : "Leave empty to publish immediately. Set a future time to schedule. Uses your device's timezone."
              }
            >
              <input
                id="published_at"
                type="datetime-local"
                value={toLocalInput(form.published_at)}
                onChange={(e) => set("published_at", fromLocalInput(e.target.value))}
                disabled={!isAdmin}
                className="field-input"
              />
            </Field>
          </div>

          {form.id && (
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-rule pt-4 text-xs">
              <ButtonLink href={`/admin/articles/${form.id}/preview`} size="sm" target="_blank">
                Preview ↗
              </ButtonLink>
              {status === "published" && !scheduled && (
                <Link href={`/articles/${form.slug}`} target="_blank" className="font-medium hover:underline">
                  View live ↗
                </Link>
              )}
              {(status === "approved" || status === "published") && (
                <Link href={`/admin/carousels/new?article=${form.id}`} className="font-medium hover:underline">
                  Make a carousel
                </Link>
              )}
              {status !== "published" && status !== "archived" && (
                <button type="button" disabled={busy || locked} onClick={() => submit("archive")} className="text-slate hover:text-ink disabled:opacity-50">
                  Archive
                </button>
              )}
              {isAdmin && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => {
                    if (!window.confirm("Delete this article permanently? This cannot be undone.")) return;
                    setPendingIntent("delete");
                    startTransition(async () => {
                      const result = await deleteArticleAction(form.id!);
                      setPendingIntent(null);
                      if (result && !result.ok) setMessage({ tone: "error", text: result.message });
                    });
                  }}
                  className="text-brand hover:underline disabled:opacity-50"
                >
                  {label("delete", "Delete")}
                </button>
              )}
            </div>
          )}
        </Card>

        <Card title="Classification">
          <div className="space-y-4">
            <Field label="Content type" htmlFor="content_type" hint="Decides the section: News and research go to News, interview breakdowns to Interviews, case studies to Case Studies, guides and insights to Guides.">
              <select id="content_type" value={form.content_type} onChange={(e) => set("content_type", e.target.value)} className="field-input">
                {CONTENT_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Topic" htmlFor="category_id">
              <select id="category_id" value={form.category_id} onChange={(e) => set("category_id", e.target.value)} className="field-input">
                <option value="">No topic</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Region" htmlFor="geography">
              <select id="geography" value={form.geography} onChange={(e) => set("geography", e.target.value)} className="field-input">
                {GEOGRAPHIES.map((g) => (
                  <option key={g.value} value={g.value}>
                    {g.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Creator type" htmlFor="creator_type">
              <select id="creator_type" value={form.creator_type} onChange={(e) => set("creator_type", e.target.value)} className="field-input">
                <option value="">Not specific</option>
                {CREATOR_TYPES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Tags" htmlFor="tags" hint="Separate with commas.">
              <input
                id="tags"
                value={tagsText}
                onChange={(e) => {
                  setTagsText(e.target.value);
                  setDirty(true);
                }}
                className="field-input"
              />
            </Field>
            <label className="flex items-start gap-2 text-[0.8125rem]">
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) => set("is_featured", e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#0e7a43]"
              />
              <span>
                <span className="font-semibold">Feature on the homepage</span>
                <span className="block text-xs text-slate">The most recent featured article leads the homepage.</span>
              </span>
            </label>
          </div>
        </Card>

        <Card title="Featured image">
          <ImageField value={form.featured_image} onChange={(url) => set("featured_image", url)} />
          <div className="mt-4 space-y-4">
            <Field label="Alt text" htmlFor="featured_image_alt" hint="Describe the image for readers who cannot see it.">
              <input id="featured_image_alt" value={form.featured_image_alt} maxLength={300} onChange={(e) => set("featured_image_alt", e.target.value)} className="field-input" />
            </Field>
            <Field label="Image credit" htmlFor="featured_image_credit">
              <input id="featured_image_credit" value={form.featured_image_credit} maxLength={200} onChange={(e) => set("featured_image_credit", e.target.value)} className="field-input" />
            </Field>
          </div>
        </Card>

        <Card title="AI assistant" description="Suggestions only. Nothing is saved or published automatically.">
          <AiAssistant
            configured={aiConfigured}
            articleId={form.id}
            title={form.title}
            contentType={form.content_type}
            sourceUrl={form.source_url}
            sourceName={form.source_name}
            hasBody={form.content.trim().length > 0}
            onApply={applyAi}
          />
        </Card>
      </div>
    </div>
  );
}
