import Link from "next/link";

export function Pagination({
  basePath,
  query,
  page,
  total,
  pageSize,
}: {
  basePath: string;
  query: Record<string, string | undefined>;
  page: number;
  total: number;
  pageSize: number;
}) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (pages <= 1) return null;

  const hrefFor = (target: number) => {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(query)) if (value) params.set(key, value);
    if (target > 1) params.set("page", String(target));
    const qs = params.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  const linkClass = "btn btn-outline";
  const disabledClass = "btn border-[1.5px] border-rule text-stone";

  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-between">
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} className={linkClass} rel="prev">
          ← Newer
        </Link>
      ) : (
        <span className={disabledClass} aria-disabled>
          ← Newer
        </span>
      )}
      <p className="text-[0.8125rem] text-slate">
        Page {page} of {pages}
      </p>
      {page < pages ? (
        <Link href={hrefFor(page + 1)} className={linkClass} rel="next">
          Older →
        </Link>
      ) : (
        <span className={disabledClass} aria-disabled>
          Older →
        </span>
      )}
    </nav>
  );
}
