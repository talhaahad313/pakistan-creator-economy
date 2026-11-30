import Link from "next/link";
import { cn } from "@/lib/utils";

export type FilterGroup = {
  /** Query-string key, e.g. "region". */
  param: string;
  label: string;
  options: { value: string; label: string }[];
};

/**
 * Link-based filters: every chip is a normal link with query parameters, so
 * filtered views are shareable, work without JavaScript and can be crawled.
 * Choosing a filter always returns to page one.
 */
export function Filters({
  basePath,
  groups,
  active,
}: {
  basePath: string;
  groups: FilterGroup[];
  active: Record<string, string | undefined>;
}) {
  const hrefFor = (param: string, value?: string) => {
    const next = new URLSearchParams();
    for (const group of groups) {
      const current = group.param === param ? value : active[group.param];
      if (current) next.set(group.param, current);
    }
    const qs = next.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  const anyActive = groups.some((g) => active[g.param]);

  return (
    <div className="border-y border-rule py-1">
      {groups.map((group) => (
        <div
          key={group.param}
          className="flex items-center gap-3 border-t border-rule py-2.5 first:border-t-0"
        >
          <span className="kicker w-16 shrink-0 text-slate sm:w-24">{group.label}</span>
          <ul
            aria-label={`Filter by ${group.label.toLowerCase()}`}
            className="-mr-5 flex flex-1 gap-1.5 overflow-x-auto pr-5 [scrollbar-width:none] sm:mr-0 sm:flex-wrap sm:pr-0 [&::-webkit-scrollbar]:hidden"
          >
            <li>
              <Chip href={hrefFor(group.param)} active={!active[group.param]}>
                All
              </Chip>
            </li>
            {group.options.map((option) => (
              <li key={option.value}>
                <Chip
                  href={hrefFor(group.param, option.value)}
                  active={active[group.param] === option.value}
                >
                  {option.label}
                </Chip>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {anyActive && (
        <div className="border-t border-rule py-2.5">
          <Link
            href={basePath}
            className="text-xs font-semibold underline decoration-brand underline-offset-4 hover:text-brand"
          >
            Clear all filters
          </Link>
        </div>
      )}
    </div>
  );
}

function Chip({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "true" : undefined}
      className={cn(
        "inline-flex h-8 items-center whitespace-nowrap border px-3 text-[0.8125rem] font-medium transition-colors",
        active
          ? "border-ink bg-ink text-white"
          : "border-rule bg-white text-ink hover:border-ink",
      )}
    >
      {children}
    </Link>
  );
}
