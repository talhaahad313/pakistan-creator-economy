"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef, useTransition, type ReactNode } from "react";
import type { ActionResult } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Notice, buttonClass } from "./ui";

type FormAction = (prev: ActionResult, formData: FormData) => Promise<ActionResult>;

const initial: ActionResult = { ok: true };

/**
 * Wraps a server action in a form with pending state and a result message.
 * Lets settings screens stay simple server-rendered forms.
 */
export function ActionForm({
  action,
  children,
  submitLabel = "Save",
  pendingLabel = "Saving…",
  variant = "primary",
  className,
  resetOnSuccess = false,
  inline = false,
}: {
  action: FormAction;
  children: ReactNode;
  submitLabel?: string;
  pendingLabel?: string;
  variant?: "primary" | "secondary" | "brand";
  className?: string;
  resetOnSuccess?: boolean;
  inline?: boolean;
}) {
  const [state, formAction, pending] = useActionState(action, initial);
  const ref = useRef<HTMLFormElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (state.ok && state.message) {
      if (resetOnSuccess) ref.current?.reset();
      router.refresh();
    }
  }, [state, resetOnSuccess, router]);

  return (
    <form ref={ref} action={formAction} className={className}>
      <div className={cn(inline && "flex flex-wrap items-end gap-3")}>
        {children}
        <button type="submit" disabled={pending} className={cn(buttonClass(variant), !inline && "mt-4")}>
          {pending ? pendingLabel : submitLabel}
        </button>
      </div>
      {state.message && (
        <Notice tone={state.ok ? "success" : "error"} className="mt-3">
          {state.message}
        </Notice>
      )}
    </form>
  );
}

/** A button that asks for confirmation, runs a server action and reports failures. */
export function ConfirmButton({
  action,
  confirm,
  children,
  variant = "danger",
  size = "sm",
  pendingLabel = "Working…",
}: {
  action: () => Promise<ActionResult>;
  confirm: string;
  children: ReactNode;
  variant?: "danger" | "secondary" | "primary" | "ghost";
  size?: "sm" | "md";
  pendingLabel?: string;
}) {
  const [pending, start] = useTransition();
  const router = useRouter();
  return (
    <button
      type="button"
      disabled={pending}
      className={buttonClass(variant, size)}
      onClick={() => {
        if (!window.confirm(confirm)) return;
        start(async () => {
          const result = await action();
          if (!result.ok) window.alert(result.message);
          else if (result.message) window.alert(result.message);
          router.refresh();
        });
      }}
    >
      {pending ? pendingLabel : children}
    </button>
  );
}
