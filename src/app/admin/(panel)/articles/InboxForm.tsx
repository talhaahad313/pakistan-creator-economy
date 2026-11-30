"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef } from "react";
import { Notice, buttonClass } from "@/components/admin/ui";
import type { ActionResult } from "@/lib/types";
import { addToInboxAction } from "./actions";

const initial: ActionResult = { ok: true };

export function InboxForm() {
  const [state, action, pending] = useActionState(addToInboxAction, initial);
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (state.ok && state.message) {
      formRef.current?.reset();
      router.refresh();
    }
  }, [state, router]);

  return (
    <form ref={formRef} action={action} className="grid gap-3 md:grid-cols-[1fr_1fr_auto] md:items-end">
      <div>
        <label htmlFor="inbox-title" className="field-label">
          Working headline
        </label>
        <input id="inbox-title" name="title" required maxLength={300} className="field-input" />
      </div>
      <div>
        <label htmlFor="inbox-url" className="field-label">
          Source link (optional)
        </label>
        <input id="inbox-url" name="source_url" type="url" placeholder="https://" className="field-input" />
      </div>
      <button type="submit" disabled={pending} className={buttonClass("primary")}>
        {pending ? "Adding…" : "Add to Inbox"}
      </button>
      {state.message && (
        <Notice tone={state.ok ? "success" : "error"} className="md:col-span-3">
          {state.message}
        </Notice>
      )}
    </form>
  );
}
