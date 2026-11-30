import Link from "next/link";
import { GEOGRAPHIES, type Geography, type Section } from "@/lib/constants";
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
 * The paginated archive on every section page. Readers get one filter, the
 * region. A topic can also arrive in the URL from an article's topic link.
 * Both are checked against the known vocabulary, so an unknown value is
 * ignored instead of reaching the database.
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

  const region = GEOGRAPHIES.find((g) => g.value === first(raw.region))?.value as Geography | undefined;
  const topicSlug = first(raw.topic);
  const topic = topicSlug ? (await getCategories()).find((c) => c.slug === topicSlug) : undefined;
  const page = Math.min(500, Math.max(1, Number.parseInt(first(raw.page) ?? "1", 10) || 1));

  const result = await listArticles({ section, geography: region, categorySlug: topic?.slug, page });

  const hrefFor = (nextRegion?: string, nextTopic?: string) => {
    const qs = new URLSearchParams();
    if (nextRegion) qs.set("region", nextRegion);
    if (nextTopic) qs.set("topic", nextTopic);
    return qs.size > 0 ? `${basePath}?${qs}` : basePath;
  };

  const filtered = Boolean(region || topic);

  return (
    <>
      <FilterRow
        label="Region"
        options={[
          { label: "All", href: hrefFor(undefined, topic?.slug), active: !region },
          ...REGIONS.map((g) => ({
            label: g.label,
            href: hrefFor(g.value, topic?.slug),
            active: region === g.value,
          })),
        ]}
      />

      {topic && (
        <p className="mt-5 text-[0.9375rem]">
          Topic: <span className="font-semibold">{topic.name}</span>{" "}
          <Link
            href={hrefFor(region)}
            className="ml-2 text-[0.8125rem] font-semibold underline decoration-brand decoration-[1.5px] underline-offset-4 hover:text-brand"
          >
            Show all topics
          </Link>
        </p>
      )}

      {result.items.length > 0 ? (
        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {result.items.map((article) => (
            <ArticleCard key={article.id} article={article} headingLevel="h2" />
          ))}
        </div>
      ) : (
        <div className="mt-10">
          <EmptyState
            title={filtered ? "Nothing here for that choice yet" : "Nothing published here yet"}
            body={
              filtered
                ? "Try another region, or see everything in this section."
                : "New stories will appear here as soon as they are published."
            }
            actionHref={filtered ? basePath : undefined}
            actionLabel={filtered ? "Show everything" : undefined}
          />
        </div>
      )}

      <Pagination
        basePath={basePath}
        query={{ region, topic: topic?.slug }}
        page={page}
        total={result.total}
        pageSize={result.pageSize}
      />
    </>
  );
}
