import { createFileRoute, Link } from "@tanstack/react-router";
import { textLinkClass } from "@/components/brand";
import { VideoCard, VideoSpace } from "@/components/explores/cards";
import { ExploresIntro } from "@/components/explores/page-parts";
import { PageShell } from "@/components/page-shell";
import { FOUNDER_SPACES, VIDEO_TOPICS, fillSpaces } from "@/lib/explores/areas";
import { library, loadStudio } from "@/lib/explores/content";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/reita-explores/videos/")({
  loader: () => loadStudio(),
  head: () =>
    pageHead(
      "/reita-explores/videos",
      "Video Library | Reita Explores",
      "The Reita Explores video library: phonics, word building, vocabulary, stories, comprehension, founder videos and literacy education.",
    ),
  component: VideoLibraryPage,
});

function VideoLibraryPage() {
  const { videos } = library(Route.useLoaderData());
  const shelves = VIDEO_TOPICS.map((topic) => ({
    ...topic,
    videos: videos.filter((video) => video.topic === topic.slug),
  })).sort((a, b) => Number(b.videos.length > 0) - Number(a.videos.length > 0));

  return (
    <PageShell>
      <ExploresIntro title="Video Library" text="Short videos to watch, listen to and learn from.">
        <ul className="mt-5 flex flex-wrap gap-x-7">
          {shelves.map((shelf) => (
            <li key={shelf.slug}>
              <a href={`#${shelf.slug}`} className={textLinkClass("decoration-navy")}>
                {shelf.title}
              </a>
            </li>
          ))}
        </ul>
      </ExploresIntro>
      <div className="container-px mx-auto max-w-7xl py-12 sm:py-16">
        {shelves.map((shelf) => {
          const { spaces, others } = fillSpaces(
            shelf.slug === "founder" ? FOUNDER_SPACES : [],
            shelf.videos,
          );
          return (
            <section
              key={shelf.slug}
              id={shelf.slug}
              className="scroll-mt-20 border-t-2 border-navy py-8 not-first:mt-6"
            >
              <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
                <div>
                  <h2 className="text-3xl text-navy">{shelf.title}</h2>
                  <p className="mt-2 text-lg text-body">{shelf.text}</p>
                </div>
                {!shelf.videos.length && shelf.meanwhile ? (
                  shelf.meanwhile.guide ? (
                    <Link to="/how-reading-develops" className={textLinkClass()}>
                      {shelf.meanwhile.label}
                    </Link>
                  ) : shelf.meanwhile.area ? (
                    <Link
                      to="/reita-explores/$slug"
                      params={{ slug: shelf.meanwhile.area }}
                      {...(shelf.meanwhile.hash ? { hash: shelf.meanwhile.hash } : {})}
                      className={textLinkClass()}
                    >
                      {shelf.meanwhile.label}
                    </Link>
                  ) : null
                ) : null}
              </div>
              {spaces.length + others.length > 0 ? (
                <ul className="mt-7 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                  {spaces.map((video, index) => (
                    <li key={index}>
                      {video ? (
                        <VideoCard video={video} />
                      ) : (
                        <VideoSpace title={`Founder Video ${index + 1}`} />
                      )}
                    </li>
                  ))}
                  {others.map((video) => (
                    <li key={video.slug}>
                      <VideoCard video={video} />
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          );
        })}
      </div>
    </PageShell>
  );
}
