"use client";

import { useActionState, useTransition } from "react";
import { Button, Field, Notice, buttonClass } from "@/components/admin/ui";
import { GEOGRAPHIES, PRIORITIES, SOURCE_STATUSES, SOURCE_TYPES } from "@/lib/constants";
import type { ActionResult, Source } from "@/lib/types";
import { deleteSourceAction, saveSourceAction } from "./actions";

const initial: ActionResult = { ok: true };

export function SourceForm({ source, canDelete }: { source?: Source; canDelete: boolean }) {
  const [state, action, pending] = useActionState(saveSourceAction, initial);
  const [deleting, startDelete] = useTransition();
  const errors = !state.ok ? (state.fieldErrors ?? {}) : {};

  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="id" value={source?.id ?? ""} />
      {state.message && <Notice tone={state.ok ? "success" : "error"}>{state.message}</Notice>}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Source name" htmlFor="name" error={errors.name} className="sm:col-span-2">
          <input id="name" name="name" required maxLength={160} defaultValue={source?.name} className="field-input" />
        </Field>
        <Field label="Website" htmlFor="website_url" error={errors.website_url}>
          <input id="website_url" name="website_url" type="url" placeholder="https://" defaultValue={source?.website_url ?? ""} className="field-input" />
        </Field>
        <Field
          label="RSS feed"
          htmlFor="rss_url"
          error={errors.rss_url}
          hint="Optional. Stored now so automatic monitoring can be switched on later."
        >
          <input id="rss_url" name="rss_url" type="url" placeholder="https://" defaultValue={source?.rss_url ?? ""} className="field-input" />
        </Field>
        <Field label="Source type" htmlFor="source_type">
          <select id="source_type" name="source_type" defaultValue={source?.source_type ?? "publication"} className="field-input">
            {SOURCE_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Country or region" htmlFor="geography">
          <select id="geography" name="geography" defaultValue={source?.geography ?? ""} className="field-input">
            <option value="">Not set</option>
            {GEOGRAPHIES.map((g) => (
              <option key={g.value} value={g.value}>
                {g.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Priority" htmlFor="priority">
          <select id="priority" name="priority" defaultValue={source?.priority ?? "medium"} className="field-input">
            {PRIORITIES.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Monitoring status" htmlFor="status">
          <select id="status" name="status" defaultValue={source?.status ?? "active"} className="field-input">
            {SOURCE_STATUSES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Main topics" htmlFor="topics" hint="Separate with commas." className="sm:col-span-2">
          <input id="topics" name="topics" maxLength={500} defaultValue={source?.topics.join(", ") ?? ""} className="field-input" />
        </Field>
        <Field
          label="Reliability notes"
          htmlFor="notes"
          hint="Private. How trustworthy is this source, and what should editors double-check?"
          className="sm:col-span-2"
        >
          <textarea id="notes" name="notes" rows={4} maxLength={4000} defaultValue={source?.notes ?? ""} className="field-input" />
        </Field>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-rule pt-4">
        <button type="submit" disabled={pending} className={buttonClass("primary")}>
          {pending ? "Saving…" : source ? "Save source" : "Add source"}
        </button>
        {source && canDelete && (
          <Button
            variant="danger"
            disabled={deleting}
            onClick={() => {
              if (!window.confirm(`Delete "${source.name}"? Articles that cite it keep their source name and link.`)) return;
              startDelete(async () => {
                await deleteSourceAction(source.id);
              });
            }}
          >
            {deleting ? "Deleting…" : "Delete"}
          </Button>
        )}
      </div>
    </form>
  );
}
