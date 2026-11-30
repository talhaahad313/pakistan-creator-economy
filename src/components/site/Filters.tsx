import Link from "next/link";
import { cn } from "@/lib/utils";

export type FilterOption = { label: string; href: string; active: boolean };

/**
 * A single row of link chips. Every chip is a normal link with a query
 * parameter, so a filtered view is shareable, works without JavaScript and can
 * be crawled. On small screens the row scrolls sideways instead of wrapping.
 */
export function FilterRow({ label, options }: { label: string; options: FilterOption[] }) {
  return (
    <div className="flex items-center gap-4 border-y border-rule py-3">
      <span className="kicker shrink-0 text-slate">{label}</span>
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
                "inline-flex h-8 items-center whitespace-nowrap border px-3 text-[0.8125rem] font-medium transition-colors",
                option.active ? "border-ink bg-ink text-white" : "border-rule bg-white text-ink hover:border-ink",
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
