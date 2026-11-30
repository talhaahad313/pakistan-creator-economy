"use client";

import { useRouter } from "next/navigation";
import { Fragment, type ReactNode } from "react";

/**
 * Next.js keeps recently visited pages mounted (hidden) so their state
 * survives navigation. That is wrong for editing forms: opening "New article"
 * again must give an empty form, not the previous one.
 *
 * Wrapping a form in this component resets it on every fresh navigation
 * (link clicks, redirects) while browser back/forward and router.refresh()
 * still keep what the editor had typed.
 */
export function FreshOnNavigate({ children }: { children: ReactNode }) {
  const { bfcacheId } = useRouter();
  return <Fragment key={bfcacheId}>{children}</Fragment>;
}
