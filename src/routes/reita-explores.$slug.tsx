import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { buttonClass, textLinkClass } from "@/components/brand";
import { ExploresCard, ExploresCover } from "@/components/explores-video";
import { PageShell } from "@/components/page-shell";
import { EXPLORES_CATEGORIES, EXPLORES_VIDEOS, relatedVideos } from "@/lib/explores";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/reita-explores/$slug")({
  loader: ({ params }) => {
    const video = EXPLORES_VIDEOS.find((item) => item.slug === params.slug);
    if (!video) throw notFound();
    return { video };
  },
  head: ({ loaderData, params }) => {
    const video = loaderData?.video;
    const head = pageHead(
      `/reita-explores/${params.slug}`,
      `${video?.title ?? "Video not found"} | Reita Explores`,
      video?.text ?? "This Reita Explores video could not be found.",
    );
    /* Keep pages without a video out of search results until it is added. */
    return video?.youtubeId
      ? head
      : { ...head, meta: [...head.meta, { name: "robots", content: "noindex" }] };
  },
  component: ExploresVideoPage,
  notFoundComponent: VideoNotFound,
  errorComponent: VideoError,
});

function VideoError() {
  return (
    <PageShell>
      <section className="container-px mx-auto max-w-7xl py-20">
        <h1 className="text-4xl text-navy">This video page didn't load</h1>
        <Link to="/reita-explores" className={buttonClass("navy", "mt-8")}>
          See All Videos
        </Link>
      </section>
    </PageShell>
  );
}

function VideoNotFound() {
  return (
    <PageShell>
      <section className="container-px mx-auto max-w-7xl py-20">
        <h1 className="text-4xl text-navy">We couldn't find that video</h1>
        <Link to="/reita-explores" className={buttonClass("navy", "mt-8")}>
          See All Videos
        </Link>
      </section>
    </PageShell>
  );
}

function ExploresVideoPage() {
  const { video } = Route.useLoaderData();
  const category = EXPLORES_CATEGORIES.find((item) => item.slug === video.category);

  return (
    <PageShell>
      <section className="bg-butter">
        <div className="container-px mx-auto max-w-5xl pt-6 pb-12 sm:pb-16">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-3">
            <Link to="/reita-explores" className={textLinkClass("decoration-navy")}>
              Reita Explores
            </Link>
            {category ? (
              <>
                <span aria-hidden>/</span>
                <Link
                  to="/reita-explores"
                  search={{ category: category.slug }}
                  className={textLinkClass("decoration-navy")}
                >
                  {category.label}
                </Link>
              </>
            ) : null}
          </nav>
          <h1 className="mt-4 text-4xl text-balance text-navy sm:text-5xl">{video.title}</h1>
          <p className="mt-3 text-lg text-navy">{video.text}</p>
          <div className="mt-8">
            {video.youtubeId ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0`}
                title={video.title}
                allow="encrypted-media; picture-in-picture"
                allowFullScreen
                className="aspect-video w-full rounded-md bg-navy"
              />
            ) : (
              <>
                <ExploresCover video={video} large />
                <p className="mt-4 font-medium text-navy">
                  This video is being prepared. Try the activity below while you wait.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="container-px mx-auto grid max-w-5xl gap-10 py-14 sm:py-20 md:grid-cols-2 lg:gap-16">
        <div className="border-t-2 border-navy pt-5">
          <h2 className="text-2xl text-navy">Try this at home</h2>
          <p className="mt-3 text-lg leading-relaxed text-body">{video.activity}</p>
        </div>
        <div className="border-t-2 border-navy pt-5">
          <h2 className="text-2xl text-navy">What children practise</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-lg text-body marker:text-navy">
            {video.practise.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-neutral py-14 sm:py-20">
        <div className="container-px mx-auto max-w-7xl">
          <h2 className="text-3xl text-navy">Related videos</h2>
          <ul className="mt-8 grid gap-x-7 gap-y-10 sm:grid-cols-3">
            {relatedVideos(video).map((item) => (
              <li key={item.slug}>
                <ExploresCard video={item} />
              </li>
            ))}
          </ul>
          <Link to="/reita-explores" className={textLinkClass("mt-8")}>
            See all videos
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
