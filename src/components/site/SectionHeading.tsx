import Link from "next/link";
import { cn } from "@/lib/utils";

/** Section title with an optional "view all" link. */
export function SectionHeading({
  title,
  description,
  href,
  linkLabel = "View all",
  className,
}: {
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className={cn("flex items-baseline justify-between gap-6")}>
        <h2 className="display text-[1.75rem] sm:text-[2rem]">{title}</h2>
        {href && (
          <Link href={href} className="shrink-0 text-sm font-bold text-ink hover:text-brand">
            {linkLabel} <span aria-hidden>→</span>
          </Link>
        )}
      </div>
      {description && <p className="mt-1.5 max-w-2xl text-[0.9375rem] text-slate">{description}</p>}
    </div>
  );
}
