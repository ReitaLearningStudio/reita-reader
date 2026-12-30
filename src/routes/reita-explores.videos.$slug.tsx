import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { buttonClass, textLinkClass } from "@/components/brand";
import { VideoCard } from "@/components/explores/cards";
import { ExploresIntro, ExploresMissing } from "@/components/explores/page-parts";
import { PageShell } from "@/components/page-shell";
import { AREAS, VIDEO_TOPICS } from "@/lib/explores/areas";
import { library, loadStudio } from "@/lib/explores/content";
import { pictureUrl } from "@/lib/explores/library";
import type { Video } from "@/lib/explores/types";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/reita-explores/videos/$slug")({
  loader: async ({ params }) => {
    const { videos, stories } = library(await loadStudio());
    const video = videos.find((item) => item.slug === params.slug);
    if (!video) throw notFound();
    const story = stories.find((item) => item.slug === video.story || item.video === video.slug);
    const others = videos.filter((item) => item.slug !== video.slug);
    const more = [
      ...others.filter((item) => item.topic === video.topic),
      ...others.filter((item) => item.topic !== video.topic),
    ].slice(0, 3);
    return { video, more, storySlug: story?.slug };
  },
  head: ({ loaderData, params }) =>
    pageHead(
      `/reita-explores/videos/${params.slug}`,
      `${loaderData?.video.title ?? "Video not found"}: Video | Reita Explores`,
      loaderData?.video.text || "A video from Reita Explores.",
    ),
  component: VideoPage,
  notFoundComponent: () => <ExploresMissing title="We couldn't find that video" />,
  errorComponent: () => <ExploresMissing title="This video didn't load" />,
});

function VideoPage() {
  const { video, more, storySlug } = Route.useLoaderData();
  const topic = VIDEO_TOPICS.find((item) => item.slug === video.topic);
  const area = AREAS.find((item) => item.slug === topic?.area);

  return (
    <PageShell>
      <ExploresIntro title={video.title} text={video.text} {...(area ? { area } : {})} />
      <section aria-label="Video" className="container-px mx-auto max-w-5xl py-10 sm:py-14">
        <Player key={video.slug} video={video} />
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          {storySlug ? (
            <Link
              to="/reita-explores/stories/$slug"
              params={{ slug: storySlug }}
              className={buttonClass("navy")}
            >
              Read the Story
            </Link>
          ) : null}
          <Link to="/reita-explores/videos" className={textLinkClass()}>
            See the video library
          </Link>
        </div>
      </section>
      {more.length ? (
        <section className="bg-neutral py-14 sm:py-20">
          <div className="container-px mx-auto max-w-7xl">
            <h2 className="text-3xl text-navy">More videos</h2>
            <ul className="mt-8 grid gap-x-7 gap-y-10 sm:grid-cols-3">
              {more.map((item) => (
                <li key={item.slug}>
                  <VideoCard video={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </PageShell>
  );
}

function Player({ video }: { video: Video }) {
  const [failed, setFailed] = useState(false);
  if (video.youtubeId)
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0`}
        title={video.title}
        allow="encrypted-media; picture-in-picture"
        allowFullScreen
        className="aspect-video w-full rounded-md bg-navy"
      />
    );
  return (
    <>
      <video
        src={video.file}
        controls
        playsInline
        preload="metadata"
        {...(video.thumbnail ? { poster: pictureUrl(video.thumbnail) } : {})}
        aria-label={video.title}
        onError={() => setFailed(true)}
        className="aspect-video w-full rounded-md bg-navy"
      />
      {failed ? (
        <p role="alert" className="mt-3 font-medium text-navy">
          This video didn't load. Check your connection and refresh the page.
        </p>
      ) : null}
    </>
  );
}
