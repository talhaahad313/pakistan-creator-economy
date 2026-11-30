"use client";

import { useActionState, useState } from "react";
import { Field, Notice, buttonClass } from "@/components/admin/ui";
import {
  CAROUSEL_MAX_SLIDES,
  CAROUSEL_MIN_SLIDES,
  CAROUSEL_TEMPLATES,
  contentTypeLabel,
} from "@/lib/constants";
import type { ActionResult } from "@/lib/types";
import { createCarouselAction } from "../actions";

const initial: ActionResult = { ok: true };

const TEMPLATE_FOR_TYPE: Record<string, string> = {
  news: "breaking_news",
  interview_breakdown: "interview_breakdown",
  case_study: "case_study",
  practical_guide: "practical_guide",
  industry_insight: "key_takeaways",
  research_report: "stats_research",
};

export function NewCarouselForm({
  articles,
  aiConfigured,
  preselected,
}: {
  articles: { id: string; title: string; status: string; content_type: string }[];
  aiConfigured: boolean;
  preselected: string;
}) {
  const [state, action, pending] = useActionState(createCarouselAction, initial);
  const [articleId, setArticleId] = useState(articles.some((a) => a.id === preselected) ? preselected : "");
  const [template, setTemplate] = useState("key_takeaways");

  const onArticle = (id: string) => {
    setArticleId(id);
    const article = articles.find((a) => a.id === id);
    if (article) setTemplate(TEMPLATE_FOR_TYPE[article.content_type] ?? "key_takeaways");
  };

  return (
    <form action={action} className="space-y-5">
      {state.message && <Notice tone={state.ok ? "success" : "error"}>{state.message}</Notice>}

      <Field
        label="Article"
        htmlFor="article_id"
        hint={
          articles.length === 0
            ? "No approved or published articles yet. Approve an article first, or start a blank carousel."
            : "Only articles an admin has approved appear here."
        }
      >
        <select id="article_id" name="article_id" value={articleId} onChange={(e) => onArticle(e.target.value)} className="field-input">
          <option value="">Choose an article…</option>
          {articles.map((a) => (
            <option key={a.id} value={a.id}>
              {a.title} ({contentTypeLabel(a.content_type)}, {a.status})
            </option>
          ))}
        </select>
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Template" htmlFor="template">
          <select id="template" name="template" value={template} onChange={(e) => setTemplate(e.target.value)} className="field-input">
            {CAROUSEL_TEMPLATES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Number of slides" htmlFor="slide_count" hint={`${CAROUSEL_MIN_SLIDES} to ${CAROUSEL_MAX_SLIDES}. You can add or remove slides later.`}>
          <input id="slide_count" name="slide_count" type="number" min={CAROUSEL_MIN_SLIDES} max={CAROUSEL_MAX_SLIDES} defaultValue={8} className="field-input" />
        </Field>
      </div>

      <Field label="Carousel title (optional)" htmlFor="title" hint="Defaults to the article's headline.">
        <input id="title" name="title" maxLength={200} className="field-input" />
      </Field>

      {!aiConfigured && (
        <Notice tone="info">
          The AI assistant is not configured, so the outline is built directly from the article&apos;s headline,
          description, key takeaways and “why it matters” text. Add <code>AI_API_KEY</code> to enable AI outlines.
        </Notice>
      )}

      <div className="flex flex-wrap gap-2 border-t border-rule pt-4">
        {aiConfigured && (
          <button type="submit" name="mode" value="ai" disabled={pending || !articleId} className={buttonClass("brand")}>
            {pending ? "Working… this can take a minute" : "Generate outline with AI"}
          </button>
        )}
        <button type="submit" name="mode" value="scaffold" disabled={pending || !articleId} className={buttonClass(aiConfigured ? "secondary" : "primary")}>
          {pending && !aiConfigured ? "Creating…" : "Build from the article's text"}
        </button>
        <button type="submit" name="mode" value="blank" disabled={pending} className={buttonClass("ghost")}>
          Start blank
        </button>
      </div>
      <p className="text-xs text-slate">
        Every carousel starts as a draft. An admin approves it before it is exported and posted.
      </p>
    </form>
  );
}
