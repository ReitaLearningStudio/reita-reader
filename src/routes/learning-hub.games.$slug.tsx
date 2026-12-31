import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { buttonClass } from "@/components/brand";
import { GameCard } from "@/components/learning/game-card";
import { GamePlayer } from "@/components/learning/game-player";
import { HubBar, HubMissing } from "@/components/learning/hub-parts";
import { PageShell } from "@/components/page-shell";
import { GAMES } from "@/lib/learning/games";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/learning-hub/games/$slug")({
  loader: ({ params }) => {
    const place = GAMES.findIndex((item) => item.slug === params.slug);
    if (place < 0) throw notFound();
    return { place };
  },
  head: ({ params }) => {
    const game = GAMES.find((item) => item.slug === params.slug);
    return pageHead(
      `/learning-hub/games/${params.slug}`,
      `${game?.title ?? "Game not found"} | Reita Reading Games`,
      game
        ? `${game.text} ${game.learn} A free online reading game for children.`
        : "This reading game could not be found.",
    );
  },
  component: GamePage,
  notFoundComponent: () => <HubMissing back="games" title="We couldn't find that game" />,
  errorComponent: () => <HubMissing back="games" title="This game didn't load" />,
});

function GamePage() {
  const { place } = Route.useLoaderData();
  const game = GAMES[place]!;
  const more = [1, 2, 3].map((step) => GAMES[(place + step) % GAMES.length]!);
  return (
    <PageShell closing={false}>
      <HubBar />
      <div className="container-px mx-auto max-w-6xl pt-6 pb-14 sm:pt-10 sm:pb-20">
        <Link to="/learning-hub/games" className={buttonClass("outline", "min-h-11 gap-2 py-2")}>
          <ArrowLeft className="size-5" aria-hidden />
          All Games
        </Link>
        <h1 className="mt-6 mb-6 text-4xl text-navy sm:text-6xl">{game.title}</h1>
        <GamePlayer key={game.slug} game={game} />
      </div>
      <section className="bg-neutral py-12 sm:py-16">
        <div className="container-px mx-auto max-w-6xl">
          <h2 className="mb-7 text-3xl text-navy">Play another game</h2>
          <ul className="grid gap-5 md:grid-cols-3">
            {more.map((item) => (
              <li key={item.slug}>
                <GameCard game={item} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
