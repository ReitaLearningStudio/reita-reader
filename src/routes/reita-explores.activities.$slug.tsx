import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { textLinkClass } from "@/components/brand";
import { ActivityCard } from "@/components/explores/cards";
import { ExploresIntro, ExploresMissing } from "@/components/explores/page-parts";
import { QuestionPlayer } from "@/components/explores/question-player";
import { PageShell } from "@/components/page-shell";
import { AREAS, LEVELS } from "@/lib/explores/areas";
import { library, loadStudio } from "@/lib/explores/content";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/reita-explores/activities/$slug")({
  loader: async ({ params }) => {
    const { activities } = library(await loadStudio());
    const activity = activities.find((item) => item.slug === params.slug);
    if (!activity) throw notFound();
    /* Something of the same or the next level to play afterwards. */
    const more = activities
      .filter((item) => item.slug !== activity.slug && item.level >= activity.level)
      .sort(
        (a, b) =>
          a.level - b.level ||
          Number(b.topic === activity.topic) - Number(a.topic === activity.topic),
      )
      .slice(0, 3)
      .map((item) => ({ ...item, questions: item.questions.slice(0, 1) }));
    return { activity, more };
  },
  head: ({ loaderData, params }) =>
    pageHead(
      `/reita-explores/activities/${params.slug}`,
      `${loaderData?.activity.title ?? "Activity not found"} | Reita Explores`,
      loaderData
        ? `${loaderData.activity.text} A free Reita Explores reading activity for children.`
        : "This Reita Explores activity could not be found.",
    ),
  component: ActivityPage,
  notFoundComponent: () => <ExploresMissing title="We couldn't find that activity" />,
  errorComponent: () => <ExploresMissing title="This activity didn't load" />,
});

function ActivityPage() {
  const { activity, more } = Route.useLoaderData();
  const area = AREAS.find((item) => item.features.some((f) => f.id === activity.topic));
  const level = LEVELS.find((item) => item.level === activity.level);
  const next = more[0];

  return (
    <PageShell>
      <ExploresIntro
        title={activity.title}
        text={activity.instructions}
        {...(area ? { area } : {})}
      >
        <p className="mt-4 font-semibold text-navy">
          {level?.label} · {level?.ages}
        </p>
      </ExploresIntro>
      <section aria-label="Activity" className="container-px mx-auto max-w-5xl py-10 sm:py-14">
        <QuestionPlayer key={activity.slug} id={activity.slug} questions={activity.questions}>
          {next ? (
            <Link
              to="/reita-explores/activities/$slug"
              params={{ slug: next.slug }}
              className={textLinkClass("decoration-navy")}
            >
              Next: {next.title}
            </Link>
          ) : null}
        </QuestionPlayer>
      </section>
      {more.length ? (
        <section className="bg-neutral py-14 sm:py-20">
          <div className="container-px mx-auto max-w-7xl">
            <h2 className="text-3xl text-navy">Try another</h2>
            <ul className="mt-8 grid gap-x-7 gap-y-10 sm:grid-cols-3">
              {more.map((item) => (
                <li key={item.slug}>
                  <ActivityCard activity={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </PageShell>
  );
}
