import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { buttonClass, SectionHeading, textLinkClass } from "@/components/brand";
import {
  ActivityCard,
  AreaCard,
  DownloadCard,
  StoryFeature,
  VideoCard,
  VideoSpace,
} from "@/components/explores/cards";
import { ExploresIntro, ExploresMissing } from "@/components/explores/page-parts";
import { SoundExplorer } from "@/components/explores/sound-explorer";
import { PageShell } from "@/components/page-shell";
import {
  AREAS,
  LEVELS,
  OLD_PAGES,
  STORY_SPACES,
  VIDEO_TOPICS,
  fillSpaces,
} from "@/lib/explores/areas";
import { library, loadStudio } from "@/lib/explores/content";
import type { Activity } from "@/lib/explores/types";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/reita-explores/$slug")({
  loader: async ({ params }) => {
    const old = OLD_PAGES[params.slug];
    if (old)
      throw redirect({
        to: "/reita-explores/$slug",
        params: { slug: old.slug },
        ...(old.hash ? { hash: old.hash } : {}),
        statusCode: 301,
      });
    const area = AREAS.find((item) => item.slug === params.slug);
    if (!area) throw notFound();
    return { slug: area.slug, studio: await loadStudio() };
  },
  head: ({ params }) => {
    const area = AREAS.find((item) => item.slug === params.slug);
    return pageHead(
      `/reita-explores/${params.slug}`,
      `${area?.title ?? "Page not found"} | Reita Explores`,
      area
        ? `${area.text} Free activities for children from Reita Explores.`
        : "This Reita Explores page could not be found.",
    );
  },
  component: AreaPage,
  notFoundComponent: () => <ExploresMissing title="We couldn't find that page" />,
  errorComponent: () => <ExploresMissing title="This page didn't load" />,
});

function AreaPage() {
  const { slug, studio } = Route.useLoaderData();
  const { activities, stories, downloads, videos, recordings } = library(studio);
  const area = AREAS.find((item) => item.slug === slug)!;
  const features: readonly { id: string; title: string; text: string }[] = area.features;
  const topics = features.map((item) => item.id);
  const areaDownloads = downloads.filter((item) => topics.includes(item.topic));
  const videoTopics = VIDEO_TOPICS.filter((topic) => topic.area === slug).map((t) => t.slug);
  /* Video stories have their own section below. */
  const areaVideos = videos.filter(
    (video) => videoTopics.includes(video.topic) && video.topic !== "stories",
  );
  const videoStories = fillSpaces(
    STORY_SPACES,
    videos.filter((video) => video.topic === "stories"),
  );

  return (
    <PageShell>
      <ExploresIntro title={area.title} text={area.text}>
        {features.length > 1 ? (
          <p className="mt-5 flex flex-wrap gap-x-7">
            {features.map((feature) => (
              <a
                key={feature.id}
                href={`#${feature.id}`}
                className={textLinkClass("decoration-navy")}
              >
                {feature.title}
              </a>
            ))}
          </p>
        ) : null}
      </ExploresIntro>

      {slug === "story-world" ? (
        <section aria-label="Stories" className="container-px mx-auto max-w-7xl py-14 sm:py-20">
          <SectionHeading title="Written Stories" />
          {LEVELS.map((level) => (
            <section
              key={level.level}
              aria-label={`${level.label} written stories`}
              className="mt-12 first:mt-9"
            >
              <SectionHeading title={level.label}>
                {level.ages} · {level.text}
              </SectionHeading>
              <div className="mt-9 grid gap-16">
                {stories
                  .filter((story) => story.level === level.level)
                  .map((story) => (
                    <StoryFeature key={story.slug} story={story} watch />
                  ))}
              </div>
            </section>
          ))}
          <div id="video-stories" className="mt-16 scroll-mt-20">
            <SectionHeading title="Video Stories" />
            <ul className="mt-9 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {videoStories.others.map((video) => (
                <li key={video.slug}>
                  <VideoCard video={video} />
                </li>
              ))}
              {videoStories.spaces.map((video, index) => (
                <li key={index}>
                  {video ? (
                    <VideoCard video={video} />
                  ) : (
                    <VideoSpace title={`Video Story ${index + 1}`} />
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {features.map((feature, index) => (
        <section
          key={feature.id}
          id={feature.id}
          className={`scroll-mt-20 py-14 sm:py-20 ${index % 2 || slug === "story-world" ? "bg-sky-soft" : ""}`}
        >
          <div className="container-px mx-auto max-w-7xl">
            <SectionHeading title={feature.title}>{feature.text}</SectionHeading>
            {feature.id === "phonics" ? (
              <div className="mt-9">
                <SoundExplorer recordings={recordings} />
                <p className="mt-4 text-body">
                  A letter between lines, such as /s/, means the sound, not the letter's name.
                </p>
              </div>
            ) : null}
            <ByLevel activities={activities.filter((item) => item.topic === feature.id)} />
          </div>
        </section>
      ))}

      {slug === "reading-challenges" ? (
        <section className="bg-sky-soft py-14 sm:py-20">
          <div className="container-px mx-auto max-w-7xl">
            <SectionHeading title="More challenges by level">
              Sounds, words and meaning from across Reita Explores.
            </SectionHeading>
            <ByLevel activities={activities.filter((item) => item.topic !== "quizzes")} />
          </div>
        </section>
      ) : null}

      {areaVideos.length ? (
        <section className="container-px mx-auto max-w-7xl py-14 sm:py-20">
          <SectionHeading title="Watch" />
          <ul className="mt-9 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {areaVideos.map((video) => (
              <li key={video.slug}>
                <VideoCard video={video} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {areaDownloads.length ? (
        <section className="bg-neutral py-14 sm:py-20">
          <div className="container-px mx-auto max-w-7xl">
            <SectionHeading title="Print and practise" />
            <ul className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {areaDownloads.map((item) => (
                <li key={item.slug}>
                  <DownloadCard item={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="container-px mx-auto max-w-7xl py-14 sm:py-20">
        <SectionHeading title="Keep exploring" />
        <ul className="mt-9 grid gap-x-7 gap-y-10 sm:grid-cols-3">
          {AREAS.filter((item) => item.slug !== slug).map((item) => (
            <li key={item.slug}>
              <AreaCard area={item} />
            </li>
          ))}
        </ul>
        <Link to="/reita-explores/videos" className={buttonClass("outline", "mt-10")}>
          Open the Video Library
        </Link>
      </section>
    </PageShell>
  );
}

function ByLevel({ activities }: { activities: Activity[] }) {
  return (
    <div className="mt-10 grid gap-12">
      {LEVELS.map((level) => {
        const items = activities.filter((item) => item.level === level.level);
        return items.length ? (
          <div key={level.level}>
            <h3 className="border-t-2 border-navy pt-4 text-2xl text-navy">
              {level.label}
              <span className="ml-3 font-sans text-base font-medium text-body">
                {level.text} · {level.ages}
              </span>
            </h3>
            <ul className="mt-6 grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((activity) => (
                <li key={activity.slug}>
                  <ActivityCard activity={activity} heading="h4" />
                </li>
              ))}
            </ul>
          </div>
        ) : null;
      })}
    </div>
  );
}
