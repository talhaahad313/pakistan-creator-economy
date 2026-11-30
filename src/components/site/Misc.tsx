import Link from "next/link";
import { cn } from "@/lib/utils";

/** Shown across the public site while it runs on demonstration content. */
export function DemoBanner() {
  return (
    <div className="bg-ink text-white">
      <p className="site-container py-2 text-center text-xs leading-relaxed">
        <span className="font-semibold">Preview mode.</span> The stories shown here are demonstration
        content, not real reporting. They disappear once the site is connected to its database.
      </p>
    </div>
  );
}

/** Serialises structured data for search engines. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped cannot break out of the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function PageHeader({
  kicker,
  title,
  description,
  className,
}: {
  kicker?: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <header className={cn("site-container pb-7 pt-4 sm:pb-8 sm:pt-6", className)}>
      {kicker && <p className="tile-label text-brand">{kicker}</p>}
      <h1 className="display mt-2 text-[2.5rem] leading-none sm:text-6xl">{title}</h1>
      {description && (
        <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-slate sm:text-lg">{description}</p>
      )}
    </header>
  );
}

export function EmptyState({
  title,
  body,
  actionHref,
  actionLabel,
}: {
  title: string;
  body: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="rounded-3xl border-[1.5px] border-dashed border-stone/60 bg-white px-6 py-14 text-center">
      <h2 className="display text-2xl">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-[0.9375rem] leading-relaxed text-slate">{body}</p>
      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="btn btn-outline mt-5"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

/** Grey placeholder grid shown while a filtered listing streams in. */
export function ListingSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div aria-busy aria-label="Loading stories" className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="animate-pulse rounded-3xl bg-white p-2.5 pb-6">
          <div className="aspect-[3/2] rounded-2xl bg-mist" />
          <div className="mt-4 h-3 w-1/3 bg-mist" />
          <div className="mt-3 h-5 w-full bg-mist" />
          <div className="mt-2 h-5 w-4/5 bg-mist" />
          <div className="mt-3 h-3 w-2/3 bg-mist" />
        </div>
      ))}
    </div>
  );
}
