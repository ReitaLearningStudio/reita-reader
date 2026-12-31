import { createFileRoute, Link } from "@tanstack/react-router";
import { BookCard } from "@/components/learning/book-cover";
import { HubBar, HubIntro } from "@/components/learning/hub-parts";
import { PageShell } from "@/components/page-shell";
import { BOOKS, STORY_LEVELS } from "@/lib/learning/books";
import type { StoryLevel } from "@/lib/learning/types";
import { pageHead } from "@/lib/page-head";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/learning-hub/stories/")({
  validateSearch: (search: Record<string, unknown>): { level?: StoryLevel } => {
    const found = STORY_LEVELS.find((item) => item.level === Number(search["level"]));
    return found ? { level: found.level } : {};
  },
  head: () =>
    pageHead(
      "/learning-hub/stories",
      "Stories Library: 20 Original Children's Stories | Reita Learning Studio",
      "Discover 20 original children's stories on four reading levels. Read online for free and answer questions about each one.",
    ),
  component: StoriesLibrary,
});

const tab =
  "flex h-full min-h-16 flex-col justify-center rounded-md border-2 border-navy bg-card px-4 py-3 text-navy transition-colors hover:bg-sky";

function StoriesLibrary() {
  const { level } = Route.useSearch();
  const shown = STORY_LEVELS.filter((item) => !level || item.level === level);
  return (
    <PageShell>
      <HubBar />
      <HubIntro
        title="Welcome to the Reita Stories Library!"
        text="Discover exciting stories, meet interesting characters and grow your reading confidence one story at a time."
      >
        <nav aria-label="Reading levels" className="mt-8">
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-5">
            {STORY_LEVELS.map((item) => (
              <li key={item.level}>
                <Link
                  to="/learning-hub/stories"
                  search={{ level: item.level }}
                  resetScroll={false}
                  aria-current={level === item.level ? "true" : undefined}
                  className={cn(tab, level === item.level && "bg-navy text-white hover:bg-navy")}
                >
                  <span className="font-display text-xl font-semibold">Level {item.level}</span>
                  <span className="text-sm">{item.name}</span>
                </Link>
              </li>
            ))}
            <li className="max-lg:col-span-2">
              <Link
                to="/learning-hub/stories"
                search={{}}
                resetScroll={false}
                aria-current={level ? undefined : "true"}
                className={cn(tab, !level && "bg-navy text-white hover:bg-navy")}
              >
                <span className="font-display text-xl font-semibold">All levels</span>
                <span className="text-sm">All 20 stories</span>
              </Link>
            </li>
          </ul>
        </nav>
      </HubIntro>
      <div className="container-px mx-auto grid max-w-7xl gap-16 py-12 sm:gap-20 sm:py-16">
        {shown.map((item) => (
          <section key={item.level} aria-labelledby={`level-${item.level}`}>
            <div className="border-t-2 border-navy pt-5">
              <h2 id={`level-${item.level}`} className="text-3xl text-navy sm:text-4xl">
                Level {item.level}: {item.name}
              </h2>
              <p className="mt-1.5 text-lg text-body">{item.text}</p>
            </div>
            <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-7 lg:grid-cols-5">
              {BOOKS.filter((book) => book.level === item.level).map((book) => (
                <li key={book.slug}>
                  <BookCard book={book} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
