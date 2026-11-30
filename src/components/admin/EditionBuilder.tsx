"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useTransition } from "react";
import {
  deleteEditionAction,
  saveEditionAction,
  sendEditionAction,
  sendTestAction,
  suggestBlockAction,
  type EditionIntent,
} from "@/app/admin/(panel)/newsletter/actions";
import { EDITION_STATUSES, contentTypeLabel, type EditionStatus } from "@/lib/constants";
import { renderEditionEmail } from "@/lib/email/render";
import type { Edition, EditionBlock, StaffRole } from "@/lib/types";
import { formatDateTime, newId } from "@/lib/utils";
import { Button, Card, Field, Notice, StatusBadge } from "./ui";

type ArticleOption = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  why_it_matters: string | null;
  source_name: string | null;
  source_url: string | null;
  content_type: string;
  published_at: string | null;
};

const blankBlock = (kind: EditionBlock["kind"]): EditionBlock => ({
  id: newId(),
  kind,
  label: "",
  article_id: null,
  headline: "",
  summary: "",
  why_it_matters: "",
  link_url: "",
  source_name: "",
  source_url: "",
});

export function EditionBuilder({
  edition,
  articles,
  role,
  staffEmail,
  siteUrl,
  email,
  aiConfigured,
  subscriberCount,
}: {
  edition: Edition;
  articles: ArticleOption[];
  role: StaffRole;
  staffEmail: string;
  siteUrl: string;
  email: { configured: boolean; missing: string[]; from: string };
  aiConfigured: boolean;
  subscriberCount: number;
}) {
  const router = useRouter();
  const [title, setTitle] = useState(edition.title);
  const [subject, setSubject] = useState(edition.subject ?? "");
  const [previewText, setPreviewText] = useState(edition.preview_text ?? "");
  const [introduction, setIntroduction] = useState(edition.introduction ?? "");
  const [blocks, setBlocks] = useState<EditionBlock[]>(edition.content ?? []);
  const [status, setStatus] = useState<EditionStatus>(edition.status);
  const [dirty, setDirty] = useState(false);
  const [message, setMessage] = useState<{ tone: "success" | "error" | "info"; text: string } | null>(null);
  const [pendingAction, setPendingAction] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const [articleToAdd, setArticleToAdd] = useState("");
  const [testEmail, setTestEmail] = useState(staffEmail);
  const [view, setView] = useState<"desktop" | "mobile">("desktop");

  const isAdmin = role === "admin";
  const readOnly = status === "sent" || status === "sending" || (!isAdmin && status !== "draft");
  const busy = pendingAction !== null;

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const touch = () => setDirty(true);

  const updateBlock = (id: string, patch: Partial<EditionBlock>) => {
    setBlocks((list) => list.map((b) => (b.id === id ? { ...b, ...patch } : b)));
    touch();
  };
  const moveBlock = (index: number, delta: number) => {
    setBlocks((list) => {
      const target = index + delta;
      if (target < 0 || target >= list.length) return list;
      const next = [...list];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
    touch();
  };
  const removeBlock = (id: string) => {
    setBlocks((list) => list.filter((b) => b.id !== id));
    touch();
  };

  const addArticle = () => {
    const article = articles.find((a) => a.id === articleToAdd);
    if (!article) return;
    setBlocks((list) => [
      ...list,
      {
        ...blankBlock("story"),
        article_id: article.id,
        headline: article.title,
        summary: article.excerpt ?? "",
        why_it_matters: article.why_it_matters ?? "",
        link_url: `/articles/${article.slug}`,
        source_name: article.source_name ?? "",
        source_url: article.source_url ?? "",
      },
    ]);
    setArticleToAdd("");
    touch();
  };

  const input = () => ({ id: edition.id, title, subject, preview_text: previewText, introduction, content: blocks });

  const save = (intent: EditionIntent) => {
    setMessage(null);
    setPendingAction(intent);
    startTransition(async () => {
      const result = await saveEditionAction(input(), intent);
      setPendingAction(null);
      if (!result.ok) return setMessage({ tone: "error", text: result.message });
      setDirty(false);
      if (result.data) setStatus(result.data.status);
      setMessage({ tone: "success", text: result.message ?? "Saved." });
      router.refresh();
    });
  };

  const run = (name: string, fn: () => Promise<{ ok: boolean; message?: string; data?: { status: EditionStatus } }>) => {
    setMessage(null);
    setPendingAction(name);
    startTransition(async () => {
      const result = await fn();
      setPendingAction(null);
      if (result.data?.status) setStatus(result.data.status);
      else if (name === "send" && !result.ok) setStatus("failed");
      setMessage({ tone: result.ok ? "success" : "error", text: result.message ?? (result.ok ? "Done." : "Something went wrong.") });
      router.refresh();
    });
  };

  // Live preview: exactly the HTML that will be emailed, rendered in the browser.
  const previewHtml = useMemo(
    () =>
      renderEditionEmail(
        { title, subject, preview_text: previewText, introduction, content: blocks, newsletter_type: edition.newsletter_type, slug: edition.slug },
        { siteUrl, unsubscribeUrl: `${siteUrl}/unsubscribe` },
      ).html,
    [title, subject, previewText, introduction, blocks, edition.newsletter_type, edition.slug, siteUrl],
  );

  const used = new Set(blocks.map((b) => b.article_id).filter(Boolean));
  const filledCount = blocks.filter((b) => b.headline || b.summary).length;
  const label = (name: string, idle: string) => (pendingAction === name ? "Working…" : idle);

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
      {/* ---------------------------------------------------------------- editor */}
      <div className="min-w-0 space-y-6">
        {message && <Notice tone={message.tone}>{message.text}</Notice>}
        {status === "sent" && (
          <Notice tone="success">
            Sent {formatDateTime(edition.sent_at)} to {edition.delivered_count} subscribers. Sent editions cannot be
            edited.{" "}
            <Link href={`/newsletter/${edition.slug}`} target="_blank" className="font-semibold underline">
              View in the public archive ↗
            </Link>
          </Notice>
        )}
        {!isAdmin && status !== "draft" && status !== "sent" && (
          <Notice tone="warning">This edition has been approved. Only an admin can change it now.</Notice>
        )}

        <Card title="Edition details">
          <div className="space-y-4">
            <Field label="Internal title" htmlFor="ed-title" hint="Only the team sees this.">
              <input id="ed-title" value={title} disabled={readOnly} maxLength={200} onChange={(e) => { setTitle(e.target.value); touch(); }} className="field-input" />
            </Field>
            <Field label="Email subject line" htmlFor="ed-subject" hint={`${subject.length} characters. Aim for under 60.`}>
              <input id="ed-subject" value={subject} disabled={readOnly} maxLength={200} onChange={(e) => { setSubject(e.target.value); touch(); }} className="field-input" />
            </Field>
            <Field label="Preview text" htmlFor="ed-preview" hint="The grey line shown after the subject in most inboxes.">
              <input id="ed-preview" value={previewText} disabled={readOnly} maxLength={200} onChange={(e) => { setPreviewText(e.target.value); touch(); }} className="field-input" />
            </Field>
            <Field label="Introduction" htmlFor="ed-intro" hint="Optional opening note. Leave a blank line between paragraphs.">
              <textarea id="ed-intro" value={introduction} disabled={readOnly} rows={4} maxLength={4000} onChange={(e) => { setIntroduction(e.target.value); touch(); }} className="field-input" />
            </Field>
          </div>
        </Card>

        <Card title={`Stories and sections (${filledCount} filled)`} description="Empty blocks are left out of the email.">
          <ol className="space-y-4">
            {blocks.map((block, index) => (
              <li key={block.id} className="border border-rule">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule bg-mist px-3 py-2">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold">{index + 1}</span>
                    <select
                      aria-label="Block type"
                      value={block.kind}
                      disabled={readOnly}
                      onChange={(e) => updateBlock(block.id, { kind: e.target.value as EditionBlock["kind"] })}
                      className="rounded-[2px] border border-[#cfcfcf] bg-white px-1.5 py-1 text-xs"
                    >
                      <option value="story">Numbered story</option>
                      <option value="custom">Custom section</option>
                    </select>
                    {block.article_id && <StatusBadge status="approved" label="From article" />}
                  </div>
                  {!readOnly && (
                    <div className="flex items-center gap-1">
                      {aiConfigured && block.article_id && (
                        <Button
                          size="sm"
                          variant="ghost"
                          disabled={busy}
                          onClick={() => {
                            setMessage(null);
                            setPendingAction(`ai-${block.id}`);
                            startTransition(async () => {
                              const result = await suggestBlockAction(block.article_id!);
                              setPendingAction(null);
                              if (!result.ok) return setMessage({ tone: "error", text: result.message });
                              updateBlock(block.id, result.data);
                              setMessage({ tone: "info", text: "AI suggestion added to the block. Check it against the article before approving." });
                            });
                          }}
                        >
                          {pendingAction === `ai-${block.id}` ? "Writing…" : "Suggest with AI"}
                        </Button>
                      )}
                      <Button size="sm" variant="ghost" aria-label="Move up" disabled={index === 0} onClick={() => moveBlock(index, -1)}>
                        ↑
                      </Button>
                      <Button size="sm" variant="ghost" aria-label="Move down" disabled={index === blocks.length - 1} onClick={() => moveBlock(index, 1)}>
                        ↓
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => removeBlock(block.id)}>
                        Remove
                      </Button>
                    </div>
                  )}
                </div>
                <div className="grid gap-3 p-3 sm:grid-cols-2">
                  <Field label="Section label" htmlFor={`label-${block.id}`} hint="Optional, e.g. “One interview worth watching”.">
                    <input id={`label-${block.id}`} value={block.label} disabled={readOnly} maxLength={120} onChange={(e) => updateBlock(block.id, { label: e.target.value })} className="field-input" />
                  </Field>
                  <Field label="Link" htmlFor={`link-${block.id}`} hint="Where the headline goes: /articles/… or a full https:// link.">
                    <input id={`link-${block.id}`} value={block.link_url} disabled={readOnly} onChange={(e) => updateBlock(block.id, { link_url: e.target.value })} className="field-input" />
                  </Field>
                  <Field label="Headline" htmlFor={`headline-${block.id}`} className="sm:col-span-2">
                    <input id={`headline-${block.id}`} value={block.headline} disabled={readOnly} maxLength={300} onChange={(e) => updateBlock(block.id, { headline: e.target.value })} className="field-input font-semibold" />
                  </Field>
                  <Field label="Short explanation" htmlFor={`summary-${block.id}`} className="sm:col-span-2">
                    <textarea id={`summary-${block.id}`} value={block.summary} disabled={readOnly} rows={3} maxLength={4000} onChange={(e) => updateBlock(block.id, { summary: e.target.value })} className="field-input" />
                  </Field>
                  <Field label="Why it matters" htmlFor={`why-${block.id}`} className="sm:col-span-2">
                    <textarea id={`why-${block.id}`} value={block.why_it_matters} disabled={readOnly} rows={2} maxLength={1500} onChange={(e) => updateBlock(block.id, { why_it_matters: e.target.value })} className="field-input" />
                  </Field>
                  <Field label="Original source name" htmlFor={`sname-${block.id}`}>
                    <input id={`sname-${block.id}`} value={block.source_name} disabled={readOnly} maxLength={200} onChange={(e) => updateBlock(block.id, { source_name: e.target.value })} className="field-input" />
                  </Field>
                  <Field label="Original source link" htmlFor={`surl-${block.id}`}>
                    <input id={`surl-${block.id}`} value={block.source_url} disabled={readOnly} placeholder="https://" onChange={(e) => updateBlock(block.id, { source_url: e.target.value })} className="field-input" />
                  </Field>
                </div>
              </li>
            ))}
          </ol>

          {blocks.length === 0 && <p className="text-[0.8125rem] text-slate">No stories yet. Add a published article or a custom section below.</p>}

          {!readOnly && (
            <div className="mt-4 grid gap-3 border-t border-rule pt-4 lg:grid-cols-[1fr_auto]">
              <div className="flex gap-2">
                <label htmlFor="add-article" className="sr-only">
                  Add a published article
                </label>
                <select id="add-article" value={articleToAdd} onChange={(e) => setArticleToAdd(e.target.value)} className="field-input">
                  <option value="">{articles.length ? "Add a published article…" : "No published articles yet"}</option>
                  {articles.map((a) => (
                    <option key={a.id} value={a.id} disabled={used.has(a.id)}>
                      {used.has(a.id) ? "✓ " : ""}
                      {a.title} ({contentTypeLabel(a.content_type)})
                    </option>
                  ))}
                </select>
                <Button disabled={!articleToAdd} onClick={addArticle}>
                  Add
                </Button>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => { setBlocks((l) => [...l, blankBlock("story")]); touch(); }}>Add blank story</Button>
                <Button onClick={() => { setBlocks((l) => [...l, blankBlock("custom")]); touch(); }}>Add custom section</Button>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* --------------------------------------------------------------- sidebar */}
      <div className="min-w-0 space-y-6">
        <Card title="Status and sending">
          <div className="flex items-center justify-between gap-2">
            <StatusBadge status={status} label={EDITION_STATUSES.find((s) => s.value === status)?.label} />
            {dirty && <span className="text-xs text-slate">Unsaved changes</span>}
          </div>

          {(status === "sent" || status === "failed" || status === "sending") && (
            <dl className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
              {[
                ["Recipients", edition.recipients_count],
                ["Delivered", edition.delivered_count],
                ["Failed", edition.failed_count],
              ].map(([name, value]) => (
                <div key={name} className="border border-rule py-2">
                  <dd className="font-display text-xl font-semibold">{value}</dd>
                  <dt className="text-slate">{name}</dt>
                </div>
              ))}
            </dl>
          )}
          {status === "failed" && edition.send_error && (
            <Notice tone="error" className="mt-3">
              {edition.send_error}
            </Notice>
          )}

          {!readOnly && (
            <div className="mt-4 space-y-2">
              <Button variant="primary" className="w-full" disabled={busy} onClick={() => save("save")}>
                {label("save", "Save draft")}
              </Button>
              {isAdmin && status === "draft" && (
                <Button className="w-full" disabled={busy} onClick={() => save("approve")}>
                  {label("approve", "Save and approve")}
                </Button>
              )}
              {isAdmin && (status === "approved" || status === "failed") && (
                <Button className="w-full" disabled={busy} onClick={() => save("unapprove")}>
                  {label("unapprove", "Return to draft")}
                </Button>
              )}
            </div>
          )}
          {!isAdmin && status === "draft" && (
            <p className="mt-3 text-xs text-slate">An admin approves and sends each edition.</p>
          )}

          <div className="mt-4 border-t border-rule pt-4">
            <p className="text-[0.8125rem] font-semibold">Send a test</p>
            {email.configured ? (
              <>
                <p className="mt-0.5 text-xs text-slate">Sends the last saved version to one inbox.</p>
                <div className="mt-2 flex gap-2">
                  <label htmlFor="test-email" className="sr-only">
                    Test email address
                  </label>
                  <input id="test-email" type="email" value={testEmail} onChange={(e) => setTestEmail(e.target.value)} className="field-input" />
                  <Button disabled={busy || dirty || !testEmail} title={dirty ? "Save first" : undefined} onClick={() => run("test", () => sendTestAction(edition.id, testEmail))}>
                    {label("test", "Send test")}
                  </Button>
                </div>
                {dirty && <p className="mt-1 text-xs text-slate">Save your changes before sending a test.</p>}
              </>
            ) : (
              <Notice tone="warning" className="mt-2">
                Sending is unavailable: email is not configured (missing {email.missing.join(", ")}). Writing,
                previewing and approving all work without it.
              </Notice>
            )}
          </div>

          {isAdmin && status !== "sent" && (
            <div className="mt-4 border-t border-rule pt-4">
              <p className="text-[0.8125rem] font-semibold">Send to subscribers</p>
              <p className="mt-0.5 text-xs text-slate">
                {subscriberCount} active {subscriberCount === 1 ? "subscriber" : "subscribers"}.
                {email.configured && email.from && <> From: {email.from}.</>}
              </p>
              <Button
                variant="brand"
                className="mt-2 w-full"
                disabled={busy || dirty || !email.configured || !["approved", "failed", "sending"].includes(status) || subscriberCount === 0}
                onClick={() => {
                  const verb = status === "approved" ? "Send" : "Resume sending";
                  if (!window.confirm(`${verb} “${subject || title}” to ${subscriberCount} subscribers? This cannot be undone.`)) return;
                  run("send", () => sendEditionAction(edition.id));
                }}
              >
                {pendingAction === "send" ? "Sending… keep this tab open" : status === "approved" ? "Send final edition" : status === "draft" ? "Approve before sending" : "Resume sending"}
              </Button>
            </div>
          )}

          {isAdmin && status !== "sending" && (
            <div className="mt-4 border-t border-rule pt-3 text-xs">
              <button
                type="button"
                disabled={busy}
                className="text-brand hover:underline disabled:opacity-50"
                onClick={() => {
                  if (!window.confirm("Delete this edition permanently?")) return;
                  setPendingAction("delete");
                  startTransition(async () => {
                    const result = await deleteEditionAction(edition.id);
                    setPendingAction(null);
                    if (result && !result.ok) setMessage({ tone: "error", text: result.message });
                  });
                }}
              >
                {label("delete", "Delete edition")}
              </button>
            </div>
          )}
        </Card>

        <Card
          title="Email preview"
          padded={false}
          actions={
            <div className="flex overflow-hidden rounded-[2px] border border-[#cfcfcf] text-xs font-semibold">
              {(["desktop", "mobile"] as const).map((v) => (
                <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={`px-2.5 py-1 capitalize ${view === v ? "bg-ink text-white" : "bg-white"}`}>
                  {v}
                </button>
              ))}
            </div>
          }
        >
          <div className="border-b border-rule px-4 py-2.5 text-xs">
            <p className="truncate font-semibold">{subject || title || "No subject yet"}</p>
            <p className="truncate text-slate">{previewText || introduction || "No preview text"}</p>
          </div>
          <div className="flex justify-center bg-mist p-3">
            <iframe
              title="Email preview"
              srcDoc={previewHtml}
              sandbox=""
              className="h-[40rem] border border-rule bg-white"
              style={{ width: view === "mobile" ? 360 : "100%" }}
            />
          </div>
        </Card>
      </div>
    </div>
  );
}
