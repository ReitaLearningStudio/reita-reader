import { createFileRoute, Link } from "@tanstack/react-router";
import { BookButton, buttonClass } from "@/components/brand";
import { EnrolmentSteps } from "@/components/enrolment-steps";
import { PageHero, PageShell } from "@/components/page-shell";
import { pageHead } from "@/lib/page-head";
import { PROGRAMMES } from "@/lib/programmes";

export const Route = createFileRoute("/programmes")({
  head: () =>
    pageHead(
      "/programmes",
      "Our Reading Programmes | Reita Learning Studio",
      "Structured online literacy programmes for ages 3–14: phonics foundations, reading confidence, comprehension, spelling and writing, with clear learning goals.",
    ),
  component: ProgrammesPage,
});

function ProgrammesPage() {
  return (
    <PageShell>
      <PageHero
        title="Our Programmes"
        text="Structured literacy programmes with clear goals, for children aged 3–14. We match your child to the right one after a free assessment."
        photo="letter-cards-floor"
        alt="A child on a rug drawing, surrounded by alphabet cards"
      />

      <section className="container-px mx-auto max-w-7xl py-12 sm:py-20">
        <ul>
          {PROGRAMMES.map((programme) => (
            <li
              key={programme.slug}
              id={programme.slug}
              className="grid gap-x-12 gap-y-6 border-b border-rule py-10 last:border-0 md:grid-cols-[2fr_3fr] lg:gap-x-20"
            >
              <div>
                <h2 className="text-3xl text-navy lg:text-4xl">{programme.title}</h2>
                <p className="mt-3 text-lg leading-relaxed text-body">{programme.text}</p>
                <p className="mt-3 font-medium text-navy">
                  {programme.ages} · Taught at your child's reading level
                </p>
              </div>
              <div>
                <h3 className="font-sans text-base font-semibold tracking-normal text-navy">
                  What your child will work towards
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-lg text-body marker:text-navy">
                  {programme.objectives.map((objective) => (
                    <li key={objective}>{objective}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-col gap-4 sm:flex-row">
          <BookButton />
          <Link to="/classes" className={buttonClass("outline")}>
            See Class Options
          </Link>
        </div>
      </section>

      <EnrolmentSteps />
    </PageShell>
  );
}
