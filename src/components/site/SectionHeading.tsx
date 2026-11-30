import Link from "next/link";
import { cn } from "@/lib/utils";

/** Section title on a heavy top rule, with an optional "view all" link. */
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
    <div className={cn("border-t-2 border-ink pt-4", className)}>
      <div className="flex items-baseline justify-between gap-6">
        <h2 className="font-serif text-[1.75rem] font-semibold leading-tight tracking-[-0.015em] sm:text-[2rem]">
          {title}
        </h2>
        {href && (
          <Link
            href={href}
            className="shrink-0 text-[0.8125rem] font-semibold text-ink underline decoration-brand decoration-[1.5px] underline-offset-4 hover:text-brand"
          >
            {linkLabel} <span aria-hidden>→</span>
          </Link>
        )}
      </div>
      {description && <p className="mt-1.5 max-w-2xl text-[0.9375rem] text-slate">{description}</p>}
    </div>
  );
}
