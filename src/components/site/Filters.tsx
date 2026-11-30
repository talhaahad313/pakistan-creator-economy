import Link from "next/link";
import { cn } from "@/lib/utils";

export type FilterOption = { label: string; href: string; active: boolean };

/**
 * A row of link pills. Every pill is a normal link, so a filtered view is
 * shareable, works without JavaScript and can be crawled. On small screens the
 * row scrolls sideways instead of wrapping.
 */
export function FilterRow({
  label,
  options,
  className,
}: {
  /** Shown before the pills; also names the list for screen readers. */
  label: string;
  options: FilterOption[];
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="kicker w-14 shrink-0 text-slate">{label}</span>
      <ul
        aria-label={`Filter by ${label.toLowerCase()}`}
        className="-mr-5 flex flex-1 gap-1.5 overflow-x-auto pr-5 [scrollbar-width:none] sm:mr-0 sm:flex-wrap sm:pr-0 [&::-webkit-scrollbar]:hidden"
      >
        {options.map((option) => (
          <li key={option.href}>
            <Link
              href={option.href}
              scroll={false}
              aria-current={option.active ? "true" : undefined}
              className={cn(
                "inline-flex h-9 items-center whitespace-nowrap rounded-full border-[1.5px] px-3.5 text-[0.8125rem] font-semibold transition-colors",
                option.active ? "border-ink bg-ink text-white" : "border-rule text-ink hover:border-ink",
              )}
            >
              {option.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
