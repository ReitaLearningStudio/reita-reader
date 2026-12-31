import { createFileRoute } from "@tanstack/react-router";
import { GameCard } from "@/components/learning/game-card";
import { HubBar, HubIntro } from "@/components/learning/hub-parts";
import { PageShell } from "@/components/page-shell";
import { GAMES } from "@/lib/learning/games";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/learning-hub/games/")({
  head: () =>
    pageHead(
      "/learning-hub/games",
      "Play & Learn: Interactive Reading Games | Reita Learning Studio",
      "Play seven free phonics and reading games online: sounds, word building, rhymes, syllables, sight words and reading comprehension.",
    ),
  component: ReadingGames,
});

function ReadingGames() {
  return (
    <PageShell>
      <HubBar />
      <HubIntro
        title="Let's Play & Learn!"
        text="Practise your reading skills through fun, interactive games designed to help you become a more confident reader."
      />
      <section
        aria-label="Play & Learn – Interactive Reading Games"
        className="container-px mx-auto max-w-7xl py-12 sm:py-16"
      >
        <p className="mb-7 font-display text-2xl text-navy">
          Play &amp; Learn – Interactive Reading Games
        </p>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GAMES.map((game) => (
            <li key={game.slug} className="sm:first:col-span-2">
              <GameCard game={game} />
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
