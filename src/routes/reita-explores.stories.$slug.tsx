import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { buttonClass, textLinkClass } from "@/components/brand";
import { ExploresIntro, ExploresMissing } from "@/components/explores/page-parts";
import { QuestionPlayer } from "@/components/explores/question-player";
import { StoryReader } from "@/components/explores/story-reader";
import { PageShell } from "@/components/page-shell";
import { AREAS, LEVELS } from "@/lib/explores/areas";
import { library, loadStudio } from "@/lib/explores/content";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/reita-explores/stories/$slug")({
  loader: async ({ params }) => {
    const { stories, videos } = library(await loadStudio());
    const story = stories.find((item) => item.slug === params.slug);
    if (!story) throw notFound();
    /* A video points at its story, or the story at its video; either is enough. */
    const video = videos.find((item) => item.slug === story.video || item.story === story.slug);
    return { story, videoSlug: video?.slug };
  },
  head: ({ loaderData, params }) =>
    pageHead(
      `/reita-explores/stories/${params.slug}`,
      `${loaderData?.story.title ?? "Story not found"} | Reita Explores`,
      loaderData
        ? `${loaderData.story.text} A free story to read online, with questions.`
        : "This Reita Explores story could not be found.",
    ),
  component: StoryPage,
  notFoundComponent: () => <ExploresMissing title="We couldn't find that story" />,
  errorComponent: () => <ExploresMissing title="This story didn't load" />,
});

const STORY_WORLD = AREAS.find((area) => area.slug === "story-world")!;

function StoryPage() {
  const { story, videoSlug } = Route.useLoaderData();
  const level = LEVELS.find((item) => item.level === story.level);
  return (
    <PageShell>
      <ExploresIntro title={story.title} text={story.text} area={STORY_WORLD}>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1">
          <p className="font-semibold text-navy">
            {level?.label} · {story.ages}
          </p>
          {videoSlug ? (
            <Link
              to="/reita-explores/videos/$slug"
              params={{ slug: videoSlug }}
              className={textLinkClass("decoration-navy")}
            >
              Watch the video
            </Link>
          ) : null}
        </div>
      </ExploresIntro>
      <section
        aria-label="Read the story"
        className="container-px mx-auto max-w-5xl py-10 sm:py-14"
      >
        <StoryReader key={story.slug} story={story} />
      </section>
      {story.words?.length ? (
        <section className="bg-sky-soft py-12 sm:py-16">
          <div className="container-px mx-auto max-w-5xl">
            <h2 className="text-3xl text-navy">Words from the story</h2>
            <dl className="mt-6 grid gap-x-12 sm:grid-cols-2">
              {story.words.map((item) => (
                <div key={item.word} className="border-t border-navy py-4">
                  <dt className="text-xl font-semibold text-navy">{item.word}</dt>
                  <dd className="mt-1 text-lg text-body">{item.meaning}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}
      <section
        id="questions"
        className="container-px mx-auto max-w-5xl scroll-mt-20 py-12 sm:py-16"
      >
        {story.questions.length ? (
          <>
            <h2 className="mb-7 text-3xl text-navy">What do you remember?</h2>
            <QuestionPlayer key={story.slug} id={story.slug} questions={story.questions}>
              <Link
                to="/reita-explores/$slug"
                params={{ slug: "story-world" }}
                className={textLinkClass("decoration-navy")}
              >
                More in Story World
              </Link>
            </QuestionPlayer>
          </>
        ) : (
          <Link
            to="/reita-explores/$slug"
            params={{ slug: "story-world" }}
            className={buttonClass("navy")}
          >
            More in Story World
          </Link>
        )}
      </section>
    </PageShell>
  );
}
