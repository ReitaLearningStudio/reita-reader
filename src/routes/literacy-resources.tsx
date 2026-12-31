import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { buttonClass, textLinkClass } from "@/components/brand";
import { downloadUrl } from "@/components/explores/cards";
import { PageHero, PageShell } from "@/components/page-shell";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { loadStudio } from "@/lib/explores/content";
import { pictureUrl } from "@/lib/explores/library";
import { pageHead } from "@/lib/page-head";
import {
  AGE_GROUPS,
  READING_SKILLS,
  RESOURCE_CATEGORIES,
  filterResources,
  withUploads,
  type Resource,
  type ResourceFilters,
} from "@/lib/resources";

const FILTERS = [
  { key: "category", label: "Category", all: "All categories", options: RESOURCE_CATEGORIES },
  { key: "age", label: "Age group", all: "All ages (3–14)", options: AGE_GROUPS },
  { key: "skill", label: "Reading skill", all: "All skills", options: READING_SKILLS },
] as const;

export const Route = createFileRoute("/literacy-resources")({
  validateSearch: (search: Record<string, unknown>): ResourceFilters => {
    const filters: ResourceFilters = {};
    for (const { key, options } of FILTERS) {
      const match = options.find((option) => option.slug === search[key]);
      if (match) filters[key] = match.slug;
    }
    return filters;
  },
  loader: async () => (await loadStudio()).download,
  head: () =>
    pageHead(
      "/literacy-resources",
      "Literacy Resources | Reita Learning Studio",
      "Browse free literacy resources for ages 3–14 by category, age group and reading skill. Download worksheets, learning packs and parent guides.",
    ),
  component: LiteracyResourcesPage,
});

function LiteracyResourcesPage() {
  const filters = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const resources = withUploads(Route.useLoaderData());
  const results = filterResources(filters, resources);
  /* A category appears in the filter once it has something in it. */
  const inUse = new Set<string>(resources.flatMap((item) => item.categories));
  const filtered = Object.keys(filters).length > 0;

  const update = (key: keyof ResourceFilters, value: string) =>
    navigate({
      to: ".",
      search: (prev) => {
        const { [key]: _removed, ...rest } = prev;
        return value === "all" ? rest : { ...rest, [key]: value };
      },
      replace: true,
      resetScroll: false,
    });

  return (
    <PageShell>
      <PageHero
        title="Literacy Resources"
        text="Support reading at home for ages 3–14. Download free worksheets, learning packs and our reading level checker, or browse parent guides."
        photo="letter-card"
        alt="A young girl sitting on the floor holding up a letter R card"
      >
        <Link to="/literacy-resources" hash="library" className={buttonClass("navy")}>
          Browse the Library
        </Link>
      </PageHero>

      <section
        id="library"
        aria-label="Resource library"
        className="container-px mx-auto max-w-7xl py-14 sm:py-20"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {FILTERS.map((filter) => (
            <div key={filter.key}>
              <span id={`filter-${filter.key}`} className="mb-2 block font-semibold text-navy">
                {filter.label}
              </span>
              <Select
                value={filters[filter.key] ?? "all"}
                onValueChange={(value) => update(filter.key, value)}
              >
                <SelectTrigger
                  aria-labelledby={`filter-${filter.key}`}
                  className="h-13 bg-card px-4 text-base shadow-none"
                >
                  <SelectValue>
                    {filter.options.find((option) => option.slug === filters[filter.key])?.label ??
                      filter.all}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" className="min-h-11 text-base">
                    {filter.all}
                  </SelectItem>
                  {filter.options
                    .filter((option) => filter.key !== "category" || inUse.has(option.slug))
                    .map((option) => (
                      <SelectItem
                        key={option.slug}
                        value={option.slug}
                        className="min-h-11 text-base"
                      >
                        {option.label}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
          ))}
        </div>

        <div className="mt-8 flex min-h-11 flex-wrap items-center justify-between gap-x-6">
          <p aria-live="polite" className="font-medium text-navy">
            {results.length} {results.length === 1 ? "resource" : "resources"}
          </p>
          {filtered ? (
            <Link
              to="/literacy-resources"
              search={{}}
              resetScroll={false}
              className={textLinkClass()}
            >
              Clear filters
            </Link>
          ) : null}
        </div>

        {results.length > 0 ? (
          <ul className="mt-3 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((resource) => (
              <ResourceCard key={resource.slug ?? resource.title} resource={resource} />
            ))}
          </ul>
        ) : (
          <p className="mt-3 rounded-md bg-neutral p-8 text-lg text-body">
            We don't have a resource for that combination yet. Try a different age group or skill.
          </p>
        )}
      </section>

      <section className="bg-sky-soft">
        <div className="container-px mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-10 gap-y-6 py-12">
          <div className="max-w-xl">
            <h2 className="text-3xl text-navy">Learning Hub</h2>
            <p className="mt-2 text-lg leading-relaxed text-body">
              Read 20 original stories and play seven reading games online.
            </p>
          </div>
          <Link to="/learning-hub" className={buttonClass("navy")}>
            Open the Learning Hub
          </Link>
        </div>
      </section>
    </PageShell>
  );
}

function labels(options: readonly { slug: string; label: string }[], slugs: readonly string[]) {
  return options.filter((option) => slugs.includes(option.slug)).map((option) => option.label);
}

function ResourceCard({ resource }: { resource: Resource }) {
  const kind = labels(RESOURCE_CATEGORIES, resource.categories).find(
    (label) => label !== "Free reading resources",
  );
  const ages = resource.agesText
    ? resource.agesText
    : resource.ages.length === AGE_GROUPS.length
      ? "Ages 3–14"
      : `Ages ${resource.ages[0]?.split("-")[0]}–${resource.ages.at(-1)?.split("-")[1]}`;

  return (
    <li className="flex flex-col rounded-md border border-rule p-6">
      {resource.preview ? (
        <a
          href={resource.file}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Preview PDF: ${resource.title}`}
        >
          <img
            src={pictureUrl(resource.preview)}
            alt={`First page of ${resource.title}`}
            width={637}
            height={900}
            loading="lazy"
            className="mb-5 h-64 w-full rounded-md bg-neutral object-contain"
          />
        </a>
      ) : null}
      <p className="text-sm font-semibold text-navy">{kind}</p>
      {resource.file && resource.access === "free" ? (
        <p className="mt-2 text-sm font-semibold text-navy">
          FREE · PDF{resource.pages ? ` · ${resource.pages} pages` : ""}
        </p>
      ) : null}
      <h2 className="mt-3 text-2xl text-navy">{resource.title}</h2>
      <p className="mt-2 leading-relaxed text-body">{resource.text}</p>
      <p className="mt-4 mb-5 text-sm leading-relaxed text-body">
        {[ages, labels(READING_SKILLS, resource.skills).join(", ")].filter(Boolean).join(" · ")}
      </p>
      <div className="mt-auto border-t border-rule pt-3">
        {resource.guide ? (
          <Link to="/parents-corner" hash={resource.guide} className={textLinkClass()}>
            Read free guide<span className="sr-only">: {resource.title}</span>
          </Link>
        ) : resource.file ? (
          <div className="flex flex-col items-start gap-2">
            <a
              href={downloadUrl(resource.file, resource.slug ?? "resource")}
              download
              className={buttonClass("navy")}
            >
              Download Free Resource<span className="sr-only">: {resource.title}</span>
            </a>
            {resource.page ? (
              <Link to={resource.page} className={textLinkClass()}>
                Read online<span className="sr-only">: {resource.title}</span>
              </Link>
            ) : null}
            <a
              href={resource.file}
              target="_blank"
              rel="noopener noreferrer"
              className={textLinkClass()}
            >
              Preview PDF<span className="sr-only">: {resource.title} (opens in a new tab)</span>
            </a>
          </div>
        ) : (
          <p className="flex min-h-11 items-center font-medium text-body">Coming soon</p>
        )}
      </div>
    </li>
  );
}
