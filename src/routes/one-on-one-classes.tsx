import { createFileRoute, Link } from "@tanstack/react-router";
import { BookButton, SectionHeading, buttonClass, textLinkClass } from "@/components/brand";
import { PageHero, PageShell } from "@/components/page-shell";
import { Photo } from "@/components/photo";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/one-on-one-classes")({
  head: () =>
    pageHead(
      "/one-on-one-classes",
      "One-on-One Online Reading Classes | Reita Learning Studio",
      "Personalised one-on-one online reading classes for children aged 3–14: phonics, decoding, fluency and comprehension at your child's own pace.",
    ),
  component: OneOnOnePage,
});

const HIGHLIGHTS = [
  { title: "Individual attention", text: "One child, one teacher, no distractions." },
  { title: "Personalised instruction", text: "Lessons that start at your child's reading level." },
  { title: "Phonics and decoding", text: "Step-by-step help with sounds and new words." },
  { title: "Fluency and comprehension", text: "Reading smoothly, and understanding it." },
  { title: "Progress monitoring", text: "A clear report for you every month." },
  { title: "Tailored to your child", text: "Their needs, their pace, their goals." },
];

const FOCUS = ["Phonics", "Decoding", "Fluency", "Vocabulary", "Comprehension", "Spelling"];

function OneOnOnePage() {
  return (
    <PageShell>
      <PageHero
        title="Reading lessons made just for your child"
        text="Live, one-on-one online classes for ages 3–14, shaped around your child's reading level, learning needs, pace and goals."
        photo="online-lesson"
        alt="A girl with braids in a live online lesson, her teacher giving two thumbs up on screen"
      >
        <BookButton className="w-full sm:w-auto" />
        <Link to="/classes" className={textLinkClass()}>
          Compare all classes
        </Link>
      </PageHero>

      <section className="container-px mx-auto max-w-7xl py-16 sm:py-24">
        <SectionHeading title="What your child gets" />
        <ul className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((item) => (
            <li key={item.title} className="border-t border-rule pt-5">
              <h3 className="text-xl text-navy">{item.title}</h3>
              <p className="mt-1.5 leading-relaxed text-body">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-neutral py-16 sm:py-24">
        <div className="container-px mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 lg:gap-20">
          <Photo
            name="older-reader"
            alt="An older boy sitting on the floor with an open book"
            sizes="(min-width: 768px) 45vw, 90vw"
            className="aspect-[4/3] rounded-md"
          />
          <div>
            <SectionHeading title="We work on what they need most" />
            <ul className="mt-7 grid grid-cols-2 gap-x-8">
              {FOCUS.map((item) => (
                <li
                  key={item}
                  className="border-t border-rule py-3.5 font-display text-lg text-navy sm:text-xl"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-16 sm:py-24">
        <SectionHeading title="Prefer learning with others?">
          <p>Our Reading Clubs bring together 3–4 children at a similar reading level.</p>
        </SectionHeading>
        <Link to="/reading-clubs" className={buttonClass("outline", "mt-7")}>
          Explore Reading Clubs
        </Link>
      </section>
    </PageShell>
  );
}
