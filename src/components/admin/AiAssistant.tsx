"use client";

import { useState, useTransition } from "react";
import {
  addArticleNoteAction,
  analyseSourceAction,
  draftArticleAction,
  fetchSourceAction,
} from "@/app/admin/(panel)/articles/actions";
import type { ArticleDraft, SourceAnalysis } from "@/lib/ai/tasks";
import { contentTypeLabel, creatorTypeLabel, geographyLabel } from "@/lib/constants";
import { Button, Notice } from "./ui";

export type AiApply = {
  title?: string;
  excerpt?: string;
  content?: string;
  appendContent?: string;
  key_takeaways?: string[];
  why_it_matters?: string;
  content_type?: string;
  category_slug?: string;
  geography?: string;
  creator_type?: string;
};

/**
 * AI assistant panel for the article editor. It works only from the source
 * material pasted or fetched here, shows its suggestions for the editor to
 * accept one by one, and never saves or publishes anything itself.
 */
export function AiAssistant({
  configured,
  articleId,
  title,
  contentType,
  sourceUrl,
  sourceName,
  hasBody,
  onApply,
}: {
  configured: boolean;
  articleId?: string;
  title: string;
  contentType: string;
  sourceUrl: string;
  sourceName: string;
  hasBody: boolean;
  onApply: (patch: AiApply) => void;
}) {
  const [source, setSource] = useState("");
  const [analysis, setAnalysis] = useState<SourceAnalysis | null>(null);
  const [draft, setDraft] = useState<ArticleDraft | null>(null);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [task, setTask] = useState<"fetch" | "analyse" | "draft" | "note" | null>(null);
  const [, startTransition] = useTransition();

  const run = (name: NonNullable<typeof task>, fn: () => Promise<void>) => {
    setError("");
    setInfo("");
    setTask(name);
    startTransition(async () => {
      try {
        await fn();
      } catch {
        setError("Something went wrong. Please try again.");
      } finally {
        setTask(null);
      }
    });
  };

  const busy = task !== null;

  if (!configured) {
    return (
      <Notice tone="warning" title="AI assistant is not configured">
        Add <code>AI_API_KEY</code> to the environment to enable summaries, headline ideas and first drafts.
        Everything else in the editor works without it.
      </Notice>
    );
  }

  const verification = [...(analysis?.needs_verification ?? []), ...(draft?.needs_verification ?? [])];

  return (
    <div className="space-y-3">
      <p className="text-xs leading-relaxed text-slate">
        The assistant only works from the source material below. It will not write from a headline alone.
        Treat everything it produces as a draft and check each fact against the original.
      </p>

      <div>
        <label htmlFor="ai-source" className="field-label">
          Source material
        </label>
        <textarea
          id="ai-source"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          rows={7}
          placeholder="Paste the full article text or interview transcript here."
          className="field-input font-mono text-xs"
        />
        <div className="mt-1.5 flex items-center justify-between gap-2">
          <span className="text-xs text-slate">{source.trim().length.toLocaleString("en")} characters</span>
          <Button
            size="sm"
            disabled={busy || !sourceUrl}
            title={sourceUrl ? "Read the page at the source link" : "Add a source link in the Source section first"}
            onClick={() =>
              run("fetch", async () => {
                const result = await fetchSourceAction(sourceUrl);
                if (!result.ok) return setError(result.message);
                setSource(result.data.text);
                setInfo("Source text fetched. Check it reads correctly before using it.");
              })
            }
          >
            {task === "fetch" ? "Fetching…" : "Fetch from source link"}
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          variant="primary"
          size="sm"
          disabled={busy}
          onClick={() =>
            run("analyse", async () => {
              const result = await analyseSourceAction({ sourceText: source, sourceUrl, title });
              if (!result.ok) return setError(result.message);
              setAnalysis(result.data);
            })
          }
        >
          {task === "analyse" ? "Analysing…" : "Analyse source"}
        </Button>
        <Button
          size="sm"
          disabled={busy}
          onClick={() =>
            run("draft", async () => {
              const result = await draftArticleAction({ contentType, sourceText: source, sourceUrl, sourceName, title });
              if (!result.ok) return setError(result.message);
              setDraft(result.data);
            })
          }
        >
          {task === "draft" ? "Drafting…" : `Draft ${contentTypeLabel(contentType).toLowerCase()}`}
        </Button>
      </div>

      {busy && task !== "fetch" && task !== "note" && (
        <p className="text-xs text-slate" role="status">
          This can take up to a minute.
        </p>
      )}
      {error && <Notice tone="error">{error}</Notice>}
      {info && <Notice tone="success">{info}</Notice>}

      {analysis && (
        <div className="space-y-3 border-t border-rule pt-3 text-[0.8125rem]">
          <Section title="Headline ideas">
            <ul className="space-y-1">
              {analysis.headlines.map((h) => (
                <li key={h} className="flex items-start justify-between gap-2">
                  <span>{h}</span>
                  <Button size="sm" variant="ghost" onClick={() => onApply({ title: h })}>
                    Use
                  </Button>
                </li>
              ))}
            </ul>
          </Section>
          <Section title="Description" action={<Button size="sm" variant="ghost" onClick={() => onApply({ excerpt: analysis.excerpt })}>Use</Button>}>
            <p>{analysis.excerpt}</p>
          </Section>
          <Section title="Summary" action={<Button size="sm" variant="ghost" onClick={() => onApply({ appendContent: analysis.summary })}>Add to body</Button>}>
            <p className="whitespace-pre-line">{analysis.summary}</p>
          </Section>
          <Section title="Key takeaways" action={<Button size="sm" variant="ghost" onClick={() => onApply({ key_takeaways: analysis.key_takeaways })}>Use</Button>}>
            <ul className="list-disc space-y-1 pl-4">
              {analysis.key_takeaways.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Section>
          <Section title="Why it matters in Pakistan" action={<Button size="sm" variant="ghost" onClick={() => onApply({ why_it_matters: analysis.why_it_matters })}>Use</Button>}>
            <p>{analysis.why_it_matters}</p>
          </Section>
          <Section
            title="Suggested classification"
            action={
              <Button
                size="sm"
                variant="ghost"
                onClick={() =>
                  onApply({
                    content_type: analysis.suggested_content_type,
                    category_slug: analysis.suggested_category_slug,
                    geography: analysis.suggested_geography,
                    creator_type: analysis.suggested_creator_type === "none" ? "" : analysis.suggested_creator_type,
                  })
                }
              >
                Apply
              </Button>
            }
          >
            <p>
              {contentTypeLabel(analysis.suggested_content_type)} · {geographyLabel(analysis.suggested_geography)}
              {analysis.suggested_creator_type !== "none" && <> · {creatorTypeLabel(analysis.suggested_creator_type)}</>}
              {analysis.suggested_category_slug && <> · {analysis.suggested_category_slug}</>}
            </p>
          </Section>
        </div>
      )}

      {draft && (
        <div className="space-y-2 border-t border-rule pt-3 text-[0.8125rem]">
          <Section title="First draft">
            <p className="font-semibold">{draft.title}</p>
            <p className="mt-1 text-slate">{draft.excerpt}</p>
            <p className="mt-1 text-xs text-slate">
              {draft.content_markdown.trim().split(/\s+/).length} words · {draft.key_takeaways.length} takeaways
            </p>
          </Section>
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              if (hasBody && !window.confirm("Replace the current article body with this draft?")) return;
              onApply({
                title: title ? undefined : draft.title,
                excerpt: draft.excerpt,
                content: draft.content_markdown,
                key_takeaways: draft.key_takeaways,
                why_it_matters: draft.why_it_matters,
              });
              setInfo("Draft placed in the editor. Review and edit it before submitting.");
            }}
          >
            Use this draft
          </Button>
        </div>
      )}

      {verification.length > 0 && (
        <Notice tone="warning" title="Check before publishing">
          <ul className="mt-1 list-disc space-y-1 pl-4">
            {verification.map((v, i) => (
              <li key={i}>{v}</li>
            ))}
          </ul>
          {articleId && (
            <Button
              size="sm"
              className="mt-2"
              disabled={busy}
              onClick={() =>
                run("note", async () => {
                  const result = await addArticleNoteAction(
                    articleId,
                    `To verify before publishing:\n- ${verification.join("\n- ")}`,
                    "verification",
                  );
                  if (!result.ok) return setError(result.message);
                  setInfo("Saved to this article's notes. Reload to see it in the notes list.");
                })
              }
            >
              {task === "note" ? "Saving…" : "Save to article notes"}
            </Button>
          )}
        </Notice>
      )}
    </div>
  );
}

function Section({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-2">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-slate">{title}</p>
        {action}
      </div>
      {children}
    </div>
  );
}
