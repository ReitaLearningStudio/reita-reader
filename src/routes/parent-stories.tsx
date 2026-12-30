import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionHeading, buttonClass } from "@/components/brand";
import { PageHero, PageShell } from "@/components/page-shell";
import { ParentReviews } from "@/components/parent-reviews";
import { SuccessStories } from "@/components/success-stories";
import { pageHead } from "@/lib/page-head";
import { FAMILY_VIDEOS } from "@/lib/reviews";
import { STORY_EMAIL_URL } from "@/lib/site";

export const Route = createFileRoute("/parent-stories")({
  head: () =>
    pageHead(
      "/parent-stories",
      "Parent Stories and Reviews | Reita Learning Studio",
      "Read what parents say about Reita Learning Studio, in their own words, and how children aged 3–14 have grown as readers.",
    ),
  component: ParentStoriesPage,
});

function ParentStoriesPage() {
  return (
    <PageShell
      /* No pictured child or parent beside real reviews: visitors could take them for a Reita family. */
      closingPhoto={{
        name: "letter-tray",
        alt: "A child's hand choosing a wooden letter from a tray",
      }}
    >
      <PageHero
        title="Parent Stories"
        text="Real words from the families who trust us with their children's reading."
        photo="reading-nook"
        alt="An open picture book on a sofa with a cushion and a blanket"
      />
      <ParentReviews tone="neutral" />
      <SuccessStories />
      <section
        id="video-stories"
        className="container-px mx-auto grid max-w-7xl items-center gap-10 py-16 sm:py-24 md:grid-cols-2 lg:gap-20"
      >
        {FAMILY_VIDEOS.length > 0 ? (
          <ul className="space-y-8">
            {FAMILY_VIDEOS.map((video) => (
              <li key={video.src}>
                <video
                  controls
                  preload="none"
                  playsInline
                  poster={video.poster}
                  src={video.src}
                  aria-label={video.title}
                  className="aspect-video w-full rounded-md bg-navy"
                />
                <p className="mt-3 font-semibold text-navy">{video.title}</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="grid aspect-video place-items-center rounded-md border border-dashed border-navy/50 bg-neutral p-6 text-center">
            <p className="font-display text-2xl text-navy">Family videos and photos coming soon</p>
          </div>
        )}
        <div>
          <SectionHeading title="Share your family's story">
            <p>
              Share your Reita experience in words, photos or video. We only share what you approve.
            </p>
          </SectionHeading>
          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <a href={STORY_EMAIL_URL} className={buttonClass("navy")}>
              Email Your Story
            </a>
            <Link to="/classes" className={buttonClass("outline")}>
              Explore Classes
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
