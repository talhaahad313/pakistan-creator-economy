import {
  CONTENT_TYPES,
  CREATOR_TYPES,
  GEOGRAPHIES,
  contentTypesIn,
  type ContentType,
  type CreatorType,
  type Geography,
  type Section,
} from "@/lib/constants";
import { getCategories, listArticles } from "@/lib/data/public";
import { ArticleCard } from "./ArticleCard";
import { Filters, type FilterGroup } from "./Filters";
import { EmptyState } from "./Misc";
import { Pagination } from "./Pagination";

type RawParams = Record<string, string | string[] | undefined>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

/**
 * Filtered, paginated archive used by both /latest and /learn. Query
 * parameters are validated against the known vocabulary, so an unknown value
 * is simply ignored instead of reaching the database.
 */
export async function Listing({
  section,
  basePath,
  searchParams,
}: {
  section: Section;
  basePath: string;
  searchParams: Promise<RawParams>;
}) {
  const raw = await searchParams;
  const categories = await getCategories();
  const sectionTypes = contentTypesIn(section);

  const region = GEOGRAPHIES.find((g) => g.value === first(raw.region))?.value as Geography | undefined;
  const creator = CREATOR_TYPES.find((c) => c.value === first(raw.creator))?.value as CreatorType | undefined;
  const topic = categories.find((c) => c.slug === first(raw.topic))?.slug;
  const format = sectionTypes.find((t) => t === first(raw.format)) as ContentType | undefined;
  const page = Math.min(500, Math.max(1, Number.parseInt(first(raw.page) ?? "1", 10) || 1));

  const result = await listArticles({
    section,
    contentTypes: format ? [format] : undefined,
    geography: region,
    creatorType: creator,
    categorySlug: topic,
    page,
  });

  const groups: FilterGroup[] = [
    ...(sectionTypes.length > 1
      ? [
          {
            param: "format",
            label: "Format",
            options: CONTENT_TYPES.filter((t) => t.section === section).map((t) => ({
              value: t.value,
              label: t.plural,
            })),
          },
        ]
      : []),
    { param: "region", label: "Region", options: GEOGRAPHIES.map((g) => ({ value: g.value, label: g.label })) },
    { param: "creator", label: "Creator", options: CREATOR_TYPES.map((c) => ({ value: c.value, label: c.label })) },
    { param: "topic", label: "Topic", options: categories.map((c) => ({ value: c.slug, label: c.name })) },
  ];

  const active = { format, region, creator, topic };
  const filtered = Boolean(format || region || creator || topic);

  return (
    <>
      <Filters basePath={basePath} groups={groups} active={active} />

      <p className="mt-6 text-[0.8125rem] text-slate" aria-live="polite">
        {result.total === 0
          ? "No stories"
          : `${result.total} ${result.total === 1 ? "story" : "stories"}`}
        {filtered && " match these filters"}
      </p>

      {result.items.length > 0 ? (
        <div className="mt-6 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {result.items.map((article) => (
            <ArticleCard key={article.id} article={article} headingLevel="h2" showType={section === "learn"} />
          ))}
        </div>
      ) : (
        <div className="mt-6">
          <EmptyState
            title={filtered ? "Nothing matches those filters yet" : "Nothing published here yet"}
            body={
              filtered
                ? "Try removing a filter, or browse everything in this section."
                : "New stories will appear here as soon as they are published."
            }
            actionHref={filtered ? basePath : undefined}
            actionLabel={filtered ? "Clear filters" : undefined}
          />
        </div>
      )}

      <Pagination
        basePath={basePath}
        query={active}
        page={page}
        total={result.total}
        pageSize={result.pageSize}
      />
    </>
  );
}
