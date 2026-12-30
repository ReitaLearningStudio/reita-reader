import { createFileRoute, Link } from "@tanstack/react-router";
import { buttonClass, textLinkClass } from "@/components/brand";
import { ExploresCard, ExploresCover } from "@/components/explores-video";
import { PageShell } from "@/components/page-shell";
import { EXPLORES_CATEGORIES, EXPLORES_VIDEOS, type ExploresCategory } from "@/lib/explores";
import { pageHead } from "@/lib/page-head";
import { SOCIAL_LINKS } from "@/lib/site";

export const Route = createFileRoute("/reita-explores/")({
  validateSearch: (search: Record<string, unknown>): { category?: ExploresCategory } => {
    const match = EXPLORES_CATEGORIES.find((item) => item.slug === search["category"]);
    return match ? { category: match.slug } : {};
  },
  head: () =>
    pageHead(
      "/reita-explores",
      "Reita Explores: Learning Videos for Children | Reita Learning Studio",
      "Reita Explores is our educational video series for children aged 3–14: letter sounds, word building, vocabulary, stories, quizzes and reading challenges.",
    ),
  component: ReitaExploresPage,
});

function ReitaExploresPage() {
  const { category } = Route.useSearch();
  const videos = EXPLORES_VIDEOS.filter((video) => !category || video.category === category);
  const featured = EXPLORES_VIDEOS[0];

  return (
    <PageShell>
      <section className="bg-butter">
        <div className="container-px mx-auto grid max-w-7xl items-center gap-10 py-12 md:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <h1 className="text-[3.25rem] leading-none text-navy sm:text-7xl md:text-6xl lg:text-8xl">
              Reita Explores
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-navy lg:text-xl lg:leading-relaxed">
              A video series for curious children aged 3–14. Discover sounds, build words, step into
              stories and take on a challenge.
            </p>
            <p className="mt-4 max-w-lg leading-relaxed font-medium text-navy">
              The first videos are being prepared. Until then, every topic has an activity to try at
              home.
            </p>
          </div>
          {featured ? (
            <Link
              to="/reita-explores/$slug"
              params={{ slug: featured.slug }}
              className="group block rounded-md"
            >
              <ExploresCover video={featured} large />
              <h2 className="mt-4 text-2xl text-navy underline-offset-4 group-hover:underline">
                Featured: {featured.title}
              </h2>
            </Link>
          ) : null}
        </div>
      </section>

      <section aria-label="All videos" className="container-px mx-auto max-w-7xl py-12 sm:py-20">
        <nav aria-label="Video categories" className="border-b border-rule">
          <ul className="-mx-5 flex gap-x-7 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            {[{ slug: undefined, label: "All videos" }, ...EXPLORES_CATEGORIES].map((item) => (
              <li key={item.label}>
                <Link
                  to="/reita-explores"
                  search={item.slug ? { category: item.slug } : {}}
                  resetScroll={false}
                  aria-current={category === item.slug ? "page" : undefined}
                  className="inline-flex min-h-13 items-center border-b-3 border-transparent font-medium whitespace-nowrap text-navy hover:border-sky aria-[current=page]:border-navy aria-[current=page]:font-semibold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="mt-10 grid gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <li key={video.slug}>
              <ExploresCard video={video} heading="h2" />
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-neutral py-16 sm:py-20">
        <div className="container-px mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-[3fr_2fr]">
          <div>
            <h2 className="text-3xl text-navy sm:text-4xl">Be there for the first video</h2>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-body">
              Follow Reita on Instagram or TikTok for news, or find more reading help in Parents'
              Corner.
            </p>
            <Link to="/parents-corner" className={textLinkClass("mt-3")}>
              Visit Parents' Corner
            </Link>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row md:justify-end">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("navy")}
            >
              Follow on Instagram
            </a>
            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("outline")}
            >
              Follow on TikTok
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
