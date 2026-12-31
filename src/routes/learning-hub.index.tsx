import { createFileRoute, Link } from "@tanstack/react-router";
import { buttonClass } from "@/components/brand";
import { BookCover } from "@/components/learning/book-cover";
import { GameArt } from "@/components/learning/game-card";
import { HubBar, HubIntro } from "@/components/learning/hub-parts";
import { PageShell } from "@/components/page-shell";
import { BOOKS } from "@/lib/learning/books";
import { GAMES } from "@/lib/learning/games";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/learning-hub/")({
  head: () =>
    pageHead(
      "/learning-hub",
      "Learning Hub: Stories and Reading Games | Reita Learning Studio",
      "Read 20 original children's stories on four reading levels and play seven free phonics and reading games online.",
    ),
  component: LearningHub,
});

/* One cover from each level. */
const SHELF = ["the-pot-band", "the-blue-cup", "lights-out-for-turtles", "seventeen-litres"];
const TABLE = GAMES.filter((game) =>
  ["sound-match", "rhyme-time", "syllable-detective", "sight-word-challenge"].includes(game.slug),
);

function LearningHub() {
  return (
    <PageShell>
      <HubBar />
      <HubIntro
        title="Reita Learning Hub"
        text="Read a story. Play a game. Become a stronger reader, a little every day."
      />
      <section className="container-px mx-auto grid max-w-7xl items-center gap-8 py-14 sm:py-20 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <h2 className="text-4xl text-navy sm:text-5xl">Stories Library</h2>
          <p className="mt-4 text-lg leading-relaxed text-body">
            20 original stories on four reading levels, each with its own questions to answer.
          </p>
          <Link to="/learning-hub/stories" className={buttonClass("navy", "mt-7")}>
            Choose a Story
          </Link>
        </div>
        <ul className="grid grid-cols-4 gap-2.5 sm:gap-5">
          {SHELF.map((slug) => {
            const book = BOOKS.find((item) => item.slug === slug)!;
            return (
              <li key={slug}>
                <Link
                  to="/learning-hub/stories/$slug"
                  params={{ slug }}
                  aria-label={book.title}
                  className="block rounded-md"
                >
                  <BookCover
                    book={book}
                    alt=""
                    priority={slug === SHELF[0]}
                    sizes="(min-width: 1024px) 170px, 24vw"
                    className="shadow-soft"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="bg-neutral py-14 sm:py-20">
        <div className="container-px mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <ul className="grid gap-3 max-lg:order-last sm:grid-cols-2 sm:gap-5">
            {TABLE.map((game) => (
              <li key={game.slug} className="max-sm:nth-[n+3]:hidden">
                <Link
                  to="/learning-hub/games/$slug"
                  params={{ slug: game.slug }}
                  aria-label={game.title}
                  className="block overflow-hidden rounded-md border-2 border-navy"
                >
                  <GameArt slug={game.slug} className="h-44" />
                </Link>
              </li>
            ))}
          </ul>
          <div>
            <h2 className="text-4xl text-navy sm:text-5xl">Reading Games</h2>
            <p className="mt-4 text-lg leading-relaxed text-body">
              Seven games for sounds, spelling, rhymes, beats and understanding, each with three
              levels.
            </p>
            <Link to="/learning-hub/games" className={buttonClass("navy", "mt-7")}>
              Choose a Game
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
