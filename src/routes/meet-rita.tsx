import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import founderSmall from "@/assets/founder-portrait-560.webp";
import founderPortrait from "@/assets/founder-portrait-900.webp";
import { BookButton, SectionHeading } from "@/components/brand";
import { BookBuddy, StarBuddy } from "@/components/doodles";
import { PageShell } from "@/components/page-shell";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/meet-rita")({
  head: () =>
    pageHead(
      "/meet-rita",
      "Meet Rita Onyia, Founder | Reita Learning Studio",
      "Rita Onyia is a TRCN-licensed teacher, reading specialist and the founder of Reita Learning Studio, an International Online Literacy Academy.",
    ),
  component: MeetRitaPage,
});

const QUALIFICATIONS = [
  "Bachelor's Degree in Early Childhood Education",
  "TEFL Certified English Teacher",
  "TRCN Licensed Teacher",
  "Reading and Literacy Educator",
  "Member, Literacy Promotion Association of Nigeria (LiPAN)",
];

function MeetRitaPage() {
  return (
    <PageShell>
      <section className="bg-lavender-soft">
        <div className="container-px mx-auto grid max-w-7xl items-end gap-x-16 pt-12 md:grid-cols-[1fr_20rem] lg:grid-cols-[1fr_26rem]">
          <div className="self-center pb-12 md:pb-20">
            <h1 className="text-5xl font-extrabold text-navy sm:text-6xl lg:text-7xl">
              Hello, I'm Rita
            </h1>
            <p className="mt-5 max-w-lg text-xl leading-relaxed text-body">
              Welcome to Reita, a warm and encouraging place where children feel safe to try,
              struggle and succeed.
            </p>
            <BookButton className="mt-7 w-full sm:w-auto" />
          </div>
          <div className="relative mx-auto w-full max-w-80 md:max-w-none">
            <div className="rounded-t-full bg-lavender px-7 pt-10">
              <img
                src={founderPortrait}
                srcSet={`${founderSmall} 560w, ${founderPortrait} 900w`}
                sizes="(min-width: 1024px) 360px, 270px"
                alt="Rita Onyia, founder of Reita Learning Studio"
                width={900}
                height={1561}
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <StarBuddy className="absolute top-2 -left-3 size-20 -rotate-12 sm:size-24" />
          </div>
        </div>
      </section>

      <section className="bg-card py-16 sm:py-24">
        <div className="container-px mx-auto grid max-w-7xl gap-12 md:grid-cols-[3fr_2fr] lg:gap-20">
          <div>
            <SectionHeading title="The teacher behind Reita" />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-body">
              <p>
                Onyia Ogochukwu Rita, professionally known as Rita Onyia, is a TRCN-licensed
                teacher, reading specialist, and the founder of Reita Learning Studio, an
                International Online Literacy Academy helping children aged 3–14 build strong
                reading skills and confidence.
              </p>
              <p>
                She holds a Bachelor’s Degree in Early Childhood Education from the University of
                Nigeria, Nsukka, and has experience teaching children and adult learners through
                online education.
              </p>
              <p>
                Her work focuses on foundational literacy, phonics, reading fluency, vocabulary,
                spelling, and reading comprehension, using evidence-based and child-centred teaching
                approaches.
              </p>
            </div>
          </div>
          <div className="relative self-start rounded-[2.5rem] bg-pink-soft p-6 sm:p-8">
            <BookBuddy className="absolute -top-14 right-6 size-24" />
            <h2 className="text-2xl font-bold text-navy">Qualifications</h2>
            <ul className="mt-5 space-y-4">
              {QUALIFICATIONS.map((qualification) => (
                <li key={qualification} className="flex gap-3 font-semibold text-navy">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-pink">
                    <Check className="size-4" strokeWidth={3.5} aria-hidden />
                  </span>
                  {qualification}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
