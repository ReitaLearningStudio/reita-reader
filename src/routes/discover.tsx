import { createFileRoute, Link } from "@tanstack/react-router";
import { BookButton, SectionHeading, buttonClass, textLinkClass } from "@/components/brand";
import { PageHero, PageShell } from "@/components/page-shell";
import { LITERACY_SKILLS } from "@/lib/classes";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/discover")({
  head: () =>
    pageHead(
      "/discover",
      "Discover Reita | Reita Learning Studio",
      "How Reita Learning Studio helps children aged 3–14 build reading skills online, why families choose us and what the free 30-minute assessment covers.",
    ),
  component: DiscoverPage,
});

const BELIEFS = [
  {
    title: "Our vision",
    text: "Children who have the skills, confidence and love of reading they need to thrive, wherever they live.",
  },
  {
    title: "Our philosophy",
    text: "Children learn best where they feel safe to try, struggle and succeed. We teach the child first, then the lesson.",
  },
  {
    title: "Our commitment",
    text: "We begin where your child needs support, build from there, and keep you informed every month.",
  },
];

const REASONS = [
  {
    title: "Personalised learning",
    text: "Matched to your child's age, level and learning style.",
  },
  { title: "Qualified literacy specialists", text: "Lessons led by trained educators." },
  { title: "Flexible online lessons", text: "Times that fit family life, wherever you are." },
  { title: "Monthly progress reports", text: "Clear updates on how your child is growing." },
  { title: "Evidence-based teaching", text: "Methods grounded in reading research." },
  { title: "Child-centred", text: "A safe place to try, struggle and succeed." },
];

const ASSESSMENT_AREAS = [
  { title: "Phonics and letter sounds", text: "Letters, sounds and sound patterns." },
  { title: "Reading comprehension", text: "Reading ability and understanding of a text." },
  { title: "Writing", text: "Spelling and sentences, depending on your child's level." },
];

function DiscoverPage() {
  return (
    <PageShell>
      <PageHero
        title="Strong readers start with strong foundations"
        text="Reita Learning Studio is an online literacy education brand for children aged 3–14. We find out where your child is, then help them take the next step."
        photo="picture-book"
        alt="A girl absorbed in a colourful picture book"
      >
        <BookButton className="w-full sm:w-auto" />
        <Link to="/classes" className={textLinkClass()}>
          Explore our classes
        </Link>
      </PageHero>

      <section className="container-px mx-auto max-w-7xl py-16 sm:py-24">
        <ul className="grid gap-10 md:grid-cols-3 lg:gap-14">
          {BELIEFS.map((belief) => (
            <li key={belief.title} className="border-t-2 border-navy pt-5">
              <h2 className="text-2xl text-navy">{belief.title}</h2>
              <p className="mt-3 text-lg leading-relaxed text-body">{belief.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="approach" className="bg-neutral py-16 sm:py-24">
        <div className="container-px mx-auto grid max-w-7xl gap-10 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <SectionHeading
            title="How we teach reading"
            className="lg:sticky lg:top-40 lg:self-start"
          >
            <p>
              Each skill rests on the one before it. We begin where your child needs support, then
              build up from there.
            </p>
          </SectionHeading>
          <ol>
            {LITERACY_SKILLS.map((skill, index) => (
              <li
                key={skill.title}
                className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-t border-rule py-5 sm:grid-cols-[2.5rem_2fr_3fr] sm:items-baseline"
              >
                <span aria-hidden className="font-display text-xl text-navy">
                  {index + 1}
                </span>
                <h3 className="text-xl text-navy">{skill.title}</h3>
                <p className="leading-relaxed text-body max-sm:col-start-2">{skill.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="why" className="container-px mx-auto max-w-7xl py-16 sm:py-24">
        <SectionHeading title="Why families choose Reita" />
        <ul className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason) => (
            <li key={reason.title} className="border-t border-rule pt-5">
              <h3 className="text-xl text-navy">{reason.title}</h3>
              <p className="mt-1.5 leading-relaxed text-body">{reason.text}</p>
            </li>
          ))}
        </ul>
        <Link to="/parent-stories" className={buttonClass("outline", "mt-10")}>
          Read Parent Stories
        </Link>
      </section>

      <section id="assessment" className="bg-sky-soft py-16 sm:py-24">
        <div className="container-px mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading title="Your free 30-minute assessment">
              <p>
                It shows us your child's strengths and where they need help, so we can recommend the
                right class.
              </p>
            </SectionHeading>
            <BookButton className="mt-7 w-full sm:w-auto" />
            <p className="mt-6 leading-relaxed text-body">
              Send us a message on WhatsApp. An admin will contact you to agree a date and time.
              Your booking is confirmed only once we have both agreed.
            </p>
          </div>
          <ul>
            {ASSESSMENT_AREAS.map((area) => (
              <li key={area.title} className="border-t border-navy/25 py-5">
                <h3 className="text-xl text-navy">{area.title}</h3>
                <p className="mt-1 leading-relaxed text-body">{area.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
