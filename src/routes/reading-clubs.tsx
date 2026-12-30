import { createFileRoute, Link } from "@tanstack/react-router";
import { BookButton, SectionHeading, buttonClass, textLinkClass } from "@/components/brand";
import { PageHero, PageShell } from "@/components/page-shell";
import { Photo } from "@/components/photo";
import { READING_CLUBS } from "@/lib/clubs";
import { pageHead } from "@/lib/page-head";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/reading-clubs")({
  head: () =>
    pageHead(
      "/reading-clubs",
      "Online Reading Clubs for Children | Reita Learning Studio",
      "Five small-group online reading clubs for children aged 3–14, with 3–4 children in each group and placement by reading ability after a free assessment.",
    ),
  component: ReadingClubsPage,
});

const CLUB_FACTS = [
  { term: "Where", detail: "Online" },
  { term: "Group size", detail: "3–4 children" },
  { term: "Each session", detail: "60 minutes" },
  { term: "Learning cycle", detail: "Four weeks" },
];

function ReadingClubsPage() {
  return (
    <PageShell>
      <PageHero
        title="Small-Group Reading Clubs"
        text="Small, interactive online groups for ages 3–14, where children practise, take part and grow in confidence together."
        photo="classmates-reading"
        alt="Three girls in school uniform sharing a book at a table"
      >
        <BookButton className="w-full sm:w-auto" />
        <Link to="/classes" className={textLinkClass()}>
          Compare all classes
        </Link>
      </PageHero>

      <section className="container-px mx-auto max-w-7xl pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div
          id="fee"
          role="group"
          aria-label="Monthly Reading Clubs fee"
          className="mx-auto mb-16 max-w-3xl rounded-md bg-butter-soft px-6 py-8 text-center sm:px-10"
        >
          <p className="font-display text-4xl font-medium text-navy sm:text-5xl">₦30,000 / $30</p>
          <p className="mt-2 text-lg font-semibold text-navy">Per month</p>
          <p className="mt-4 leading-relaxed text-balance text-body">
            2 online classes per week · 60 minutes per class · Groups of 3–4 children.
          </p>
        </div>
        <SectionHeading id="clubs" title="Five clubs, one for every stage" />
        <ul className="mt-10 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-6">
          {READING_CLUBS.map((club, index) => (
            <li
              key={club.name}
              className={cn(
                "flex flex-col lg:col-span-2",
                index > 2 && "lg:col-span-3",
                index === 4 && "sm:max-lg:col-span-2",
              )}
            >
              <Photo
                name={club.photo}
                alt={club.alt}
                sizes="(min-width: 640px) 45vw, 90vw"
                className={cn(
                  "aspect-[4/3] rounded-md",
                  index > 2 && "lg:aspect-[3/2]",
                  index === 4 && "sm:max-lg:aspect-[3/2]",
                )}
              />
              <h3 className="mt-5 text-2xl text-navy">{club.name}</h3>
              <p className="mt-1 font-semibold text-navy">{club.level}</p>
              <p className="mt-2 mb-5 leading-relaxed text-body">{club.text}</p>
              <BookButton className="mt-auto w-full px-3 text-sm uppercase" />
            </li>
          ))}
        </ul>
      </section>

      <section className="surface-navy bg-navy py-14 text-white sm:py-16">
        <dl className="container-px mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {CLUB_FACTS.map((fact) => (
            <div key={fact.term}>
              <dt className="text-white/85">{fact.term}</dt>
              <dd className="mt-1 font-display text-2xl font-medium sm:text-4xl">{fact.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-px mx-auto max-w-7xl py-16 sm:py-24">
        <SectionHeading title="Not sure which club fits?">
          <p>
            You don't need to choose. We place your child by reading ability and needs after the
            free assessment.
          </p>
        </SectionHeading>
        <Link to="/one-on-one-classes" className={buttonClass("outline", "mt-7")}>
          Explore One-on-One Classes
        </Link>
      </section>
    </PageShell>
  );
}
