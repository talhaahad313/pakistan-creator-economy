import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Small, dependency-free UI kit for the admin dashboard. */

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost" | "brand";

export function buttonClass(variant: ButtonVariant = "secondary", size: "sm" | "md" = "md") {
  return cn(
    "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[2px] border font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50",
    size === "md" ? "h-9 px-3.5 text-[0.8125rem]" : "h-7 px-2.5 text-xs",
    variant === "primary" && "border-ink bg-ink text-white hover:bg-black",
    variant === "brand" && "border-brand bg-brand text-white hover:bg-brand-dark",
    variant === "secondary" && "border-[#cfcfcf] bg-white text-ink hover:border-ink",
    variant === "danger" && "border-[#e2b6b9] bg-white text-brand hover:border-brand hover:bg-[#fdf3f3]",
    variant === "ghost" && "border-transparent bg-transparent text-slate hover:bg-mist hover:text-ink",
  );
}

export function Button({
  variant = "secondary",
  size = "md",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: ButtonVariant; size?: "sm" | "md" }) {
  return <button type="button" {...props} className={cn(buttonClass(variant, size), className)} />;
}

export function ButtonLink({
  variant = "secondary",
  size = "md",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: ButtonVariant; size?: "sm" | "md" }) {
  return <Link {...props} className={cn(buttonClass(variant, size), className)} />;
}

export function PageTitle({
  title,
  description,
  actions,
  back,
}: {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  back?: { href: string; label: string };
}) {
  return (
    <div className="mb-6">
      {back && (
        <Link href={back.href} className="mb-2 inline-block text-xs font-medium text-slate hover:text-ink">
          ← {back.label}
        </Link>
      )}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="font-display text-[1.75rem] font-semibold leading-tight tracking-[-0.015em]">{title}</h1>
          {description && <p className="mt-1 max-w-2xl text-sm text-slate">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}

export function Card({
  title,
  description,
  actions,
  children,
  className,
  padded = true,
}: {
  title?: string;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <section className={cn("border border-rule bg-white", className)}>
      {(title || actions) && (
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-rule px-4 py-3">
          <div>
            {title && <h2 className="text-sm font-semibold">{title}</h2>}
            {description && <p className="mt-0.5 text-xs text-slate">{description}</p>}
          </div>
          {actions}
        </header>
      )}
      <div className={cn(padded && "p-4")}>{children}</div>
    </section>
  );
}

const TONES = {
  neutral: "bg-mist text-slate border-rule",
  ink: "bg-ink text-white border-ink",
  green: "bg-[#eaf6ee] text-[#1b6b3a] border-[#bfe2cb]",
  amber: "bg-[#fdf5e3] text-[#8a5a00] border-[#f0dcae]",
  blue: "bg-[#ebf2fd] text-[#1d4f9c] border-[#c4d8f6]",
  red: "bg-[#fdf0f0] text-[#a11d24] border-[#f0c5c8]",
} as const;

export type Tone = keyof typeof TONES;

export function Badge({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-[2px] border px-1.5 py-0.5 text-[0.6875rem] font-semibold leading-none",
        TONES[tone],
      )}
    >
      {children}
    </span>
  );
}

const STATUS_TONES: Record<string, Tone> = {
  inbox: "neutral",
  draft: "neutral",
  in_review: "amber",
  approved: "blue",
  published: "green",
  scheduled: "blue",
  rejected: "red",
  archived: "neutral",
  sending: "amber",
  sent: "green",
  failed: "red",
  subscribed: "green",
  unsubscribed: "neutral",
  active: "green",
  paused: "amber",
  high: "red",
  medium: "amber",
  low: "neutral",
  admin: "ink",
  editor: "neutral",
};

export function StatusBadge({ status, label }: { status: string; label?: string }) {
  const text = label ?? status.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());
  return <Badge tone={STATUS_TONES[status] ?? "neutral"}>{text}</Badge>;
}

export function Notice({
  tone = "info",
  title,
  children,
  className,
}: {
  tone?: "info" | "success" | "warning" | "error";
  title?: string;
  children?: ReactNode;
  className?: string;
}) {
  const styles = {
    info: "border-[#c4d8f6] bg-[#f3f7fe] text-[#1d3f73]",
    success: "border-[#bfe2cb] bg-[#f0f9f3] text-[#1b6b3a]",
    warning: "border-[#f0dcae] bg-[#fefaf0] text-[#7a5000]",
    error: "border-[#f0c5c8] bg-[#fdf3f3] text-[#a11d24]",
  }[tone];
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn("border-l-[3px] border px-3.5 py-2.5 text-[0.8125rem] leading-relaxed", styles, className)}
    >
      {title && <p className="font-semibold">{title}</p>}
      {children && <div className={cn(title && "mt-0.5")}>{children}</div>}
    </div>
  );
}

export function EmptyRow({ title, body, action }: { title: string; body?: string; action?: ReactNode }) {
  return (
    <div className="px-4 py-12 text-center">
      <p className="text-sm font-semibold">{title}</p>
      {body && <p className="mx-auto mt-1 max-w-sm text-[0.8125rem] text-slate">{body}</p>}
      {action && <div className="mt-4 flex justify-center">{action}</div>}
    </div>
  );
}

/** Table shell with consistent header and row styling; scrolls sideways on phones. */
export function DataTable({ head, children }: { head: ReactNode; children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[40rem] border-collapse text-left text-[0.8125rem]">
        <thead>
          <tr className="border-b border-rule bg-mist text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-slate [&>th]:px-4 [&>th]:py-2.5 [&>th]:font-semibold">
            {head}
          </tr>
        </thead>
        <tbody className="[&>tr:hover]:bg-[#fafafa] [&>tr]:border-b [&>tr]:border-rule [&>tr:last-child]:border-b-0 [&_td]:px-4 [&_td]:py-3 [&_td]:align-middle">
          {children}
        </tbody>
      </table>
    </div>
  );
}

export function Field({
  label,
  htmlFor,
  hint,
  error,
  children,
  className,
}: {
  label: string;
  htmlFor?: string;
  hint?: ReactNode;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="field-label">
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-brand">{error}</p>
      ) : (
        hint && <p className="field-hint">{hint}</p>
      )}
    </div>
  );
}

export function StatCard({
  label,
  value,
  href,
  hint,
}: {
  label: string;
  value: number | string;
  href?: string;
  hint?: string;
}) {
  const inner = (
    <>
      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-slate">{label}</p>
      <p className="mt-2 font-display text-[2rem] font-semibold leading-none tracking-[-0.02em]">{value}</p>
      {hint && <p className="mt-2 text-xs text-slate">{hint}</p>}
    </>
  );
  const cls = "block border border-rule bg-white p-4";
  return href ? (
    <Link href={href} className={cn(cls, "transition-colors hover:border-ink")}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}
