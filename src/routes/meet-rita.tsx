import { createFileRoute, Link } from "@tanstack/react-router";
import founderSmall from "@/assets/founder-portrait-560.webp";
import founderPortrait from "@/assets/founder-portrait-900.webp";
import { BookButton, SectionHeading, buttonClass } from "@/components/brand";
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
      <section className="bg-sky">
        <div className="container-px mx-auto grid max-w-7xl items-end gap-x-16 pt-12 md:grid-cols-[1fr_20rem] lg:grid-cols-[1fr_28rem]">
          <div className="self-center pb-12 md:pb-20">
            <h1 className="text-5xl text-navy sm:text-6xl lg:text-7xl">Hello, I'm Rita</h1>
            <p className="mt-5 max-w-lg text-xl leading-relaxed text-navy">
              Welcome to Reita, a warm and encouraging place where children feel safe to try,
              struggle and succeed.
            </p>
            <BookButton className="mt-8 w-full sm:w-auto" />
          </div>
          <img
            src={founderPortrait}
            srcSet={`${founderSmall} 560w, ${founderPortrait} 900w`}
            sizes="(min-width: 1024px) 448px, 320px"
            alt="Rita Onyia, founder of Reita Learning Studio"
            width={900}
            height={1561}
            fetchPriority="high"
            className="mx-auto aspect-[4/5] w-full max-w-80 object-cover object-top md:max-w-none"
          />
        </div>
      </section>

      <section className="container-px mx-auto grid max-w-7xl gap-12 py-16 sm:py-24 md:grid-cols-[3fr_2fr] lg:gap-24">
        <div>
          <SectionHeading title="The teacher behind Reita" />
          <div className="mt-6 max-w-2xl space-y-5 text-lg leading-relaxed text-body">
            <p>
              Onyia Ogochukwu Rita, professionally known as Rita Onyia, is a TRCN-licensed teacher,
              reading specialist, and the founder of Reita Learning Studio, an International Online
              Literacy Academy helping children aged 3–14 build strong reading skills and
              confidence.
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
        <div>
          <h2 className="text-2xl text-navy">Qualifications</h2>
          <ul className="mt-5 border-t border-rule">
            {QUALIFICATIONS.map((qualification) => (
              <li key={qualification} className="border-b border-rule py-4 font-medium text-navy">
                {qualification}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-neutral py-16 sm:py-24">
        <div className="container-px mx-auto grid max-w-7xl gap-12 md:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading title="My teaching philosophy">
              <p>
                Every child learns at their own pace. I start with what a child can already do,
                teach the next skill clearly, and make room for mistakes along the way.
              </p>
            </SectionHeading>
          </div>
          <div>
            <SectionHeading title="My vision for Reita">
              <p>
                A literacy education brand that gives children everywhere the skills, confidence and
                love of reading they need to thrive.
              </p>
            </SectionHeading>
          </div>
          <Link
            to="/discover"
            hash="approach"
            className={buttonClass("outline", "justify-self-start")}
          >
            See How We Teach Reading
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
