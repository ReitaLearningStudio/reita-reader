import { createFileRoute, Link } from "@tanstack/react-router";
import { BookButton, SectionHeading, buttonClass } from "@/components/brand";
import { CloudBuddy, PencilBuddy } from "@/components/doodles";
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
        title="Reading is more fun with friends"
        text="Small, interactive online groups where children practise, take part and grow in confidence together."
        photo="classmates-reading"
        alt="Three girls in school uniform sharing a book at a table"
        tint="sky"
        buddy={<PencilBuddy className="-rotate-12" />}
      />

      <section className="container-px mx-auto max-w-7xl pt-10 pb-20">
        <div
          role="group"
          aria-label="Monthly Reading Clubs fee"
          className="mx-auto mb-14 max-w-3xl rounded-[2.25rem] bg-pink-soft px-6 py-7 text-center sm:px-10 sm:py-8"
        >
          <p className="font-display text-4xl font-bold text-navy sm:text-5xl">₦30,000 / $30</p>
          <p className="mt-1 text-lg font-semibold text-navy">Per month</p>
          <p className="mt-4 leading-relaxed text-balance text-body">
            2 online classes per week · 60 minutes per class · Groups of 3–4 children.
          </p>
        </div>
        <SectionHeading title="Five clubs, one for every stage" />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-7">
          {READING_CLUBS.map((club, index) => (
            <li
              key={club.name}
              className={cn(
                "flex flex-col rounded-[2.25rem] bg-card p-3 lg:col-span-2",
                index > 2 && "lg:col-span-3",
                index === 4 && "sm:max-lg:col-span-2",
              )}
            >
              <Photo
                name={club.photo}
                alt={club.alt}
                sizes="(min-width: 1024px) 45vw, (min-width: 640px) 45vw, 90vw"
                className={cn(
                  "aspect-[4/3] rounded-[1.75rem]",
                  index > 2 && "lg:aspect-[3/2]",
                  index === 4 && "sm:max-lg:aspect-[3/2]",
                )}
              />
              <div className="flex flex-1 flex-col items-start px-3 pt-5 pb-4 sm:px-4">
                <p
                  className={cn(
                    "rounded-full px-3.5 py-1 text-sm font-semibold text-navy",
                    club.pill,
                  )}
                >
                  {club.level}
                </p>
                <h3 className="mt-3 text-2xl font-bold text-navy">{club.name}</h3>
                <p className="mt-1.5 mb-5 leading-relaxed text-body">{club.text}</p>
                <BookButton className="mt-auto w-full gap-2 px-3 text-sm uppercase sm:px-2" />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-card py-16 sm:py-20">
        <div className="container-px mx-auto max-w-7xl">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {CLUB_FACTS.map((fact) => (
              <div key={fact.term}>
                <dt className="text-body">{fact.term}</dt>
                <dd className="mt-1 font-display text-3xl font-bold text-navy sm:text-4xl">
                  {fact.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-px mx-auto grid max-w-5xl items-center gap-8 py-16 sm:py-24 md:grid-cols-[auto_1fr] md:gap-14">
        <CloudBuddy className="size-32 md:size-48" />
        <div>
          <SectionHeading title="Not sure which club fits?">
            <p>
              You don't need to choose. We place your child by reading ability and needs after the
              free assessment.
            </p>
          </SectionHeading>
          <Link to="/one-on-one-classes" className={buttonClass("outline", "mt-7")}>
            Explore One-on-One Classes
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
