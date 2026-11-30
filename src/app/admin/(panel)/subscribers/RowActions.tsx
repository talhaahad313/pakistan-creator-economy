"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { deleteSubscriberAction, unsubscribeSubscriberAction } from "./actions";

export function SubscriberRowActions({ id, email, subscribed }: { id: string; email: string; subscribed: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();

  const run = (fn: () => Promise<{ ok: boolean; message?: string }>) =>
    start(async () => {
      const result = await fn();
      if (!result.ok) window.alert(result.message ?? "That did not work. Please try again.");
      router.refresh();
    });

  return (
    <span className="whitespace-nowrap text-xs">
      {subscribed && (
        <>
          <button
            type="button"
            disabled={pending}
            className="text-slate hover:text-ink disabled:opacity-50"
            onClick={() => {
              if (window.confirm(`Unsubscribe ${email}? They will stop receiving newsletters.`)) {
                run(() => unsubscribeSubscriberAction(id));
              }
            }}
          >
            Unsubscribe
          </button>
          <span className="mx-2 text-rule">|</span>
        </>
      )}
      <button
        type="button"
        disabled={pending}
        className="text-brand hover:underline disabled:opacity-50"
        onClick={() => {
          if (window.confirm(`Permanently delete the record for ${email}? This cannot be undone.`)) {
            run(() => deleteSubscriberAction(id));
          }
        }}
      >
        Delete
      </button>
    </span>
  );
}
