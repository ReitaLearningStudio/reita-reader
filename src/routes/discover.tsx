import { createFileRoute, Link } from "@tanstack/react-router";
import { BookButton, SectionHeading, StarShape, buttonClass } from "@/components/brand";
import { BookBuddy, StarBuddy } from "@/components/doodles";
import { PageHero, PageShell } from "@/components/page-shell";
import { SuccessStories } from "@/components/success-stories";
import { pageHead } from "@/lib/page-head";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/discover")({
  head: () =>
    pageHead(
      "/discover",
      "Discover Reita | Reita Learning Studio",
      "How Reita Learning Studio helps children aged 3–14 build reading skills online, why families choose us and what the free 30-minute assessment covers.",
    ),
  component: DiscoverPage,
});

/* Drawn as a stack of books: the last item sits at the bottom and holds up the rest. */
const READING_STACK = [
  { title: "Comprehension", text: "Understanding stories and ideas", spine: "bg-pink ml-6 mr-10" },
  { title: "Vocabulary", text: "Knowing what words mean", spine: "bg-sunshine ml-12 mr-3" },
  { title: "Fluency", text: "Reading smoothly, with expression", spine: "bg-sky ml-3 mr-8" },
  { title: "Decoding", text: "Blending sounds into words", spine: "bg-mint ml-9 mr-2" },
  { title: "Phonics", text: "Linking letters to sounds", spine: "bg-lavender ml-3 mr-7" },
  { title: "Foundations", text: "Books, sounds and first letters", spine: "bg-card" },
];

const REASONS = [
  {
    title: "Personalised learning",
    text: "Matched to your child's age, level and learning style.",
    star: "text-pink",
  },
  {
    title: "Qualified literacy specialists",
    text: "Lessons led by trained educators.",
    star: "text-lavender",
  },
  {
    title: "Flexible online lessons",
    text: "Times that fit family life, wherever you are.",
    star: "text-sky",
  },
  {
    title: "Monthly progress reports",
    text: "Clear updates on how your child is growing.",
    star: "text-mint",
  },
  {
    title: "Evidence-based teaching",
    text: "Methods grounded in reading research.",
    star: "text-sunshine",
  },
  { title: "Child-centred", text: "A safe place to try, struggle and succeed.", star: "text-pink" },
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
        title="A lovely place to learn to read"
        text="Reita is an online reading and literacy academy for children aged 3–14. We find out where your child is, then help them take the next step."
        photo="bedtime-story"
        alt="A mother and her young daughter reading a picture book together"
        tint="lavender"
        buddy={<StarBuddy className="-rotate-6" />}
      >
        <BookButton className="w-full sm:w-auto" />
        <Link to="/programmes" className={buttonClass("outline", "w-full sm:w-auto")}>
          See Our Programmes
        </Link>
      </PageHero>

      <section
        id="approach"
        className="container-px mx-auto grid max-w-7xl items-center gap-12 pt-10 pb-20 md:grid-cols-2 lg:gap-20"
      >
        <SectionHeading title="Reading is built like a stack of books">
          <p>
            Each skill rests on the one beneath it. We begin where your child needs support, then
            build up from there.
          </p>
        </SectionHeading>
        <div>
          <BookBuddy className="mx-auto size-32" />
          <ul className="space-y-1.5">
            {READING_STACK.map((book) => (
              <li
                key={book.title}
                className={cn("rounded-l-2xl rounded-r-md px-5 py-3 text-navy", book.spine)}
              >
                <h3 className="text-xl font-bold">{book.title}</h3>
                <p className="leading-snug">{book.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="why" className="bg-card py-16 sm:py-24">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading title="Why families choose Reita" />
          <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {REASONS.map((reason) => (
              <li key={reason.title} className="flex gap-4">
                <StarShape className={cn("size-9 shrink-0", reason.star)} />
                <div>
                  <h3 className="text-xl font-bold text-navy">{reason.title}</h3>
                  <p className="mt-1 leading-relaxed text-body">{reason.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SuccessStories />

      <section id="assessment" className="container-px mx-auto max-w-7xl py-16 sm:py-24">
        <div className="grid gap-10 rounded-[2.5rem] bg-sky-soft p-6 sm:p-10 md:grid-cols-2 lg:gap-16 lg:p-14">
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
          <ol className="space-y-4">
            {ASSESSMENT_AREAS.map((area) => (
              <li key={area.title} className="rounded-3xl bg-card p-5 sm:p-6">
                <h3 className="text-xl font-bold text-navy">{area.title}</h3>
                <p className="mt-1 leading-relaxed text-body">{area.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </PageShell>
  );
}
