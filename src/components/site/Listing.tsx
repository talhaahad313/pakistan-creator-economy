import Link from "next/link";
import { CREATOR_TYPES, GEOGRAPHIES, type Section } from "@/lib/constants";
import { getCategories, listArticles } from "@/lib/data/public";
import { ArticleCard } from "./ArticleCard";
import { FilterRow } from "./Filters";
import { EmptyState } from "./Misc";
import { Pagination } from "./Pagination";

type RawParams = Record<string, string | string[] | undefined>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

// Pakistan first: this is a Pakistan-first publication.
const REGIONS = [...GEOGRAPHIES].sort(
  (a, b) => Number(b.value === "pakistan") - Number(a.value === "pakistan"),
);

/**
 * The paginated archive on every section page. Readers get two filters: who
 * the story is for (`for`) and the region. A topic can also arrive in the URL
 * from an article's topic link. All three are checked against the known
 * vocabulary, so an unknown value is ignored instead of reaching the database.
 */
export async function Listing({
  section,
  searchParams,
}: {
  section: Section;
  searchParams: Promise<RawParams>;
}) {
  const raw = await searchParams;
  const basePath = `/${section}`;

  const region = GEOGRAPHIES.find((g) => g.value === first(raw.region));
  const creator = CREATOR_TYPES.find((c) => c.slug === first(raw.for));
  const topicSlug = first(raw.topic);
  const topic = topicSlug ? (await getCategories()).find((c) => c.slug === topicSlug) : undefined;
  const page = Math.min(500, Math.max(1, Number.parseInt(first(raw.page) ?? "1", 10) || 1));

  const result = await listArticles({
    section,
    geography: region?.value,
    creatorType: creator?.value,
    categorySlug: topic?.slug,
    page,
  });

  const current = { for: creator?.slug, region: region?.value, topic: topic?.slug };
  const hrefFor = (change: Partial<typeof current>) => {
    const qs = new URLSearchParams();
    for (const [key, value] of Object.entries({ ...current, ...change })) if (value) qs.set(key, value);
    return qs.size > 0 ? `${basePath}?${qs}` : basePath;
  };

  const filtered = Boolean(region || creator || topic);

  return (
    <>
      <div className="grid gap-2.5">
        <FilterRow
          label="For"
          options={[
            { label: "Everyone", href: hrefFor({ for: undefined }), active: !creator },
            ...CREATOR_TYPES.map((c) => ({
              label: c.chip,
              href: hrefFor({ for: c.slug }),
              active: creator?.slug === c.slug,
            })),
          ]}
        />
        <FilterRow
          label="Region"
          options={[
            { label: "All", href: hrefFor({ region: undefined }), active: !region },
            ...REGIONS.map((g) => ({
              label: g.label,
              href: hrefFor({ region: g.value }),
              active: region?.value === g.value,
            })),
          ]}
        />
      </div>

      {topic && (
        <p className="mt-5 text-[0.9375rem]">
          Topic: <span className="font-bold">{topic.name}</span>{" "}
          <Link href={hrefFor({ topic: undefined })} className="ml-2 text-[0.8125rem] font-bold text-brand hover:underline">
            Show all topics
          </Link>
        </p>
      )}

      {result.items.length > 0 ? (
        <div className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {result.items.map((article) => (
            <ArticleCard key={article.id} article={article} headingLevel="h2" />
          ))}
        </div>
      ) : (
        <div className="mt-8">
          <EmptyState
            title={filtered ? "Nothing here for that choice yet" : "Nothing published here yet"}
            body={
              filtered
                ? "Try another filter, or see everything in this section."
                : "New stories will appear here as soon as they are published."
            }
            actionHref={filtered ? basePath : undefined}
            actionLabel={filtered ? "Show everything" : undefined}
          />
        </div>
      )}

      <Pagination basePath={basePath} query={current} page={page} total={result.total} pageSize={result.pageSize} />
    </>
  );
}
