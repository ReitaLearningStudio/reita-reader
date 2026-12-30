import { createFileRoute, Link } from "@tanstack/react-router";
import { buttonClass, SectionHeading, textLinkClass } from "@/components/brand";
import {
  ActivityCard,
  AreaCard,
  DownloadCard,
  StoryFeature,
  VideoCard,
} from "@/components/explores/cards";
import { PageShell } from "@/components/page-shell";
import { AREAS } from "@/lib/explores/areas";
import { library, loadStudio } from "@/lib/explores/content";
import { pictureUrl } from "@/lib/explores/library";
import { pageHead } from "@/lib/page-head";
import { SOCIAL_LINKS } from "@/lib/site";

export const Route = createFileRoute("/reita-explores/")({
  loader: () => loadStudio(),
  head: () =>
    pageHead(
      "/reita-explores",
      "Reita Explores: Free Reading Activities and Stories | Reita",
      "Free phonics games, word-building challenges, stories, quizzes, videos and printable worksheets for children aged 3–14, from Reita Learning Studio.",
    ),
  component: ReitaExploresPage,
});

const STARTERS = ["first-sound-safari", "build-a-cvc-word", "sentence-builder", "context-clues"];

function ReitaExploresPage() {
  const { activities, stories, downloads, videos } = library(Route.useLoaderData());
  const starters = STARTERS.flatMap((slug) => activities.filter((item) => item.slug === slug));
  const story = stories.find((item) => item.slug === "the-moon-in-the-bucket") ?? stories[0];

  return (
    <PageShell>
      <section className="bg-butter">
        <div className="container-px mx-auto grid max-w-7xl items-center gap-10 py-12 md:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <h1 className="text-[3.25rem] leading-none text-navy sm:text-7xl md:text-6xl lg:text-8xl">
              Reita Explores
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-navy lg:text-xl lg:leading-relaxed">
              Sounds, words, stories and challenges for ages 3–14. Free to play, read, watch and
              print.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#areas" className={buttonClass("navy")}>
                Start Exploring
              </a>
              <Link to="/reita-explores/worksheets" className={buttonClass("outline")}>
                Free Worksheets
              </Link>
            </div>
          </div>
          <Link
            to="/reita-explores/stories/$slug"
            params={{ slug: "the-moon-in-the-bucket" }}
            className="group block rounded-md"
          >
            <img
              src={pictureUrl("moon-2")}
              alt="Kemi looks with delight at the moon shining in a bucket of water"
              width={1200}
              height={675}
              fetchPriority="high"
              className="aspect-video w-full rounded-md border border-navy object-cover"
            />
            <h2 className="mt-4 text-2xl text-navy underline-offset-4 group-hover:underline">
              Read a story: The Moon in the Bucket
            </h2>
          </Link>
        </div>
      </section>

      <section
        id="areas"
        aria-label="Learning areas"
        className="container-px mx-auto max-w-7xl scroll-mt-20 py-14 sm:py-20"
      >
        <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {AREAS.map((area) => (
            <li key={area.slug}>
              <AreaCard area={area} heading="h2" />
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-neutral py-14 sm:py-20">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading title="Good places to begin">
            Start at Level 1 and move up when it feels easy.
          </SectionHeading>
          <ul className="mt-9 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {starters.map((activity) => (
              <li key={activity.slug}>
                <ActivityCard activity={activity} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {story ? (
        <section className="container-px mx-auto max-w-7xl py-14 sm:py-20">
          <h2 className="mb-9 text-[2rem] text-navy sm:text-4xl">Story time</h2>
          <StoryFeature story={story} watch />
        </section>
      ) : null}

      <section className="bg-sky-soft py-14 sm:py-20">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading title="Print and practise">
            Worksheets and learning packs to use at home or in class.
          </SectionHeading>
          <ul className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {downloads.slice(0, 3).map((item) => (
              <li key={item.slug}>
                <DownloadCard item={item} />
              </li>
            ))}
          </ul>
          <Link to="/reita-explores/worksheets" className={buttonClass("navy", "mt-10")}>
            See All Worksheets
          </Link>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-14 sm:py-20">
        <SectionHeading title="Watch and learn" />
        <ul className="mt-9 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {videos
            .slice(-3)
            .reverse()
            .map((video) => (
              <li key={video.slug}>
                <VideoCard video={video} />
              </li>
            ))}
        </ul>
        <Link to="/reita-explores/videos" className={buttonClass("navy", "mt-10")}>
          Open the Video Library
        </Link>
      </section>

      <section className="bg-neutral py-16 sm:py-20">
        <div className="container-px mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-[3fr_2fr]">
          <div>
            <h2 className="text-3xl text-navy sm:text-4xl">Helping your child at home?</h2>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-body">
              See how the skills fit together, or follow Reita for news.
            </p>
            <Link to="/how-reading-develops" className={textLinkClass("mt-3")}>
              Read How Reading Develops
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
