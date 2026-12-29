import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionHeading, buttonClass } from "@/components/brand";
import { BookBuddy, CloudBuddy, LetterTile, PencilBuddy, StarBuddy } from "@/components/doodles";
import { PageHero, PageShell } from "@/components/page-shell";
import { pageHead } from "@/lib/page-head";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/literacy-resources")({
  head: () =>
    pageHead(
      "/literacy-resources",
      "Literacy Resources | Reita Learning Studio",
      "Phonics, flashcards, word activities and reading guides for families, being prepared by Reita Learning Studio.",
    ),
  component: LiteracyResourcesPage,
});

/* Categories only. Add real resources here when they are ready; never show prices or stock before then. */
const CATEGORIES = [
  {
    title: "Phonics",
    text: "Letters and the sounds they make.",
    tint: "bg-pink-soft",
    art: (
      <>
        <LetterTile color="pink" className="-rotate-6">
          sh
        </LetterTile>
        <LetterTile color="white" className="rotate-3">
          ch
        </LetterTile>
        <LetterTile color="pink" className="-rotate-3">
          th
        </LetterTile>
      </>
    ),
  },
  {
    title: "Flashcards",
    text: "Quick practice, anywhere.",
    tint: "bg-sky-soft",
    art: (
      <>
        <LetterTile color="white" className="h-20 -rotate-12">
          A
        </LetterTile>
        <LetterTile color="sky" className="-ml-7 h-20">
          B
        </LetterTile>
        <LetterTile color="white" className="-ml-7 h-20 rotate-12">
          C
        </LetterTile>
      </>
    ),
  },
  {
    title: "CVC words",
    text: "Short words to build and read.",
    tint: "bg-sunshine-soft",
    art: (
      <>
        <LetterTile color="sunshine">d</LetterTile>
        <LetterTile color="white">o</LetterTile>
        <LetterTile color="sunshine">g</LetterTile>
      </>
    ),
  },
  {
    title: "Blending and segmenting",
    text: "Putting sounds together and pulling them apart.",
    tint: "bg-mint-soft",
    art: (
      <>
        <LetterTile color="mint" className="rounded-full">
          s
        </LetterTile>
        <span aria-hidden className="h-1.5 w-6 rounded-full bg-navy" />
        <LetterTile color="white" className="rounded-full">
          un
        </LetterTile>
      </>
    ),
  },
  {
    title: "Sight words",
    text: "Common words to know at a glance.",
    tint: "bg-lavender-soft",
    art: (
      <>
        <LetterTile color="lavender" className="w-20 -rotate-3">
          the
        </LetterTile>
        <LetterTile color="white" className="w-20 rotate-3">
          said
        </LetterTile>
      </>
    ),
  },
  {
    title: "Reading comprehension",
    text: "Passages and questions to talk about.",
    tint: "bg-sky-soft",
    art: <BookBuddy className="size-24" />,
  },
  {
    title: "Parent reading guides",
    text: "Simple ways to help at home.",
    tint: "bg-pink-soft",
    art: <CloudBuddy className="size-24" />,
  },
  {
    title: "Downloadable activities",
    text: "Print, play and practise.",
    tint: "bg-sunshine-soft",
    art: <PencilBuddy className="size-24" />,
  },
];

function LiteracyResourcesPage() {
  return (
    <PageShell>
      <PageHero
        title="Reading practice for home, coming soon"
        text="We are creating reading and phonics materials for families. Here is what we are working on."
        photo="letter-tray"
        alt="A child's hand choosing a wooden letter from a tray"
        tint="sunshine"
        buddy={<StarBuddy />}
      >
        <Link to="/parents-corner" className={buttonClass("pink", "w-full sm:w-auto")}>
          Read Our Parent Tips
        </Link>
      </PageHero>

      <section className="container-px mx-auto max-w-7xl pt-10 pb-20 sm:pb-28">
        <SectionHeading title="What we're preparing">
          <p>
            Nothing is available to buy or download yet. We'll add each resource when it's ready.
          </p>
        </SectionHeading>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <li key={category.title} className={cn("rounded-[2rem] p-6", category.tint)}>
              <div className="flex h-28 items-center justify-center gap-2">{category.art}</div>
              <h3 className="mt-4 text-xl font-bold text-navy">{category.title}</h3>
              <p className="mt-1 leading-relaxed text-body">{category.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
