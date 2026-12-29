import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionHeading, buttonClass } from "@/components/brand";
import { BookBuddy, LetterTile, StarBuddy, type TileColor } from "@/components/doodles";
import { PageHero, PageShell } from "@/components/page-shell";
import { Photo } from "@/components/photo";
import { pageHead } from "@/lib/page-head";
import { cn } from "@/lib/utils";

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
  {
    title: "Individual attention",
    text: "One child, one teacher, no distractions.",
    tint: "bg-pink-soft",
  },
  {
    title: "Personalised instruction",
    text: "Lessons that start at your child's reading level.",
    tint: "bg-sunshine-soft",
  },
  {
    title: "Phonics and decoding",
    text: "Step-by-step help with sounds and new words.",
    tint: "bg-sky-soft",
  },
  {
    title: "Fluency and comprehension",
    text: "Reading smoothly, and understanding it.",
    tint: "bg-mint-soft",
  },
  {
    title: "Progress monitoring",
    text: "A clear report for you every month.",
    tint: "bg-lavender-soft",
  },
  {
    title: "Tailored to your child",
    text: "Their needs, their pace, their goals.",
    tint: "bg-pink-soft",
  },
];

const FOCUS: { label: string; tile: string; color: TileColor }[] = [
  { label: "Phonics", tile: "sh", color: "pink" },
  { label: "Decoding", tile: "c-a-t", color: "sunshine" },
  { label: "Fluency", tile: "~", color: "sky" },
  { label: "Vocabulary", tile: "Aa", color: "mint" },
  { label: "Comprehension", tile: "?", color: "lavender" },
  { label: "Spelling", tile: "abc", color: "pink" },
];

function OneOnOnePage() {
  return (
    <PageShell>
      <PageHero
        title="Reading lessons made just for your child"
        text="Live, one-on-one online classes shaped around your child's reading level, learning needs, pace and goals."
        photo="online-teacher"
        alt="A girl with braids listening to her teacher on a laptop during a live lesson"
        tint="pink"
        buddy={<BookBuddy className="-rotate-6" />}
      />

      <section className="container-px mx-auto max-w-7xl pt-10 pb-20">
        <SectionHeading title="What your child gets" />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((item) => (
            <li key={item.title} className={cn("rounded-[2rem] p-6 sm:p-7", item.tint)}>
              <h3 className="text-2xl font-bold text-navy">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-body">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-card py-16 sm:py-24">
        <div className="container-px mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 lg:gap-20">
          <Photo
            name="park-reader"
            alt="A boy sitting under a tree reading a book"
            sizes="(min-width: 768px) 45vw, 90vw"
            className="mx-auto aspect-[4/5] max-w-md rounded-t-full rounded-b-[3rem]"
          />
          <div>
            <SectionHeading title="We work on what they need most" />
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5">
              {FOCUS.map((item, index) => (
                <li
                  key={item.label}
                  className="flex flex-col items-start gap-2 lg:flex-row lg:items-center lg:gap-4"
                >
                  <LetterTile
                    color={item.color}
                    className={cn(
                      "size-16",
                      item.tile.length > 2 && "text-xl",
                      index % 2 ? "rotate-3" : "-rotate-3",
                    )}
                  >
                    {item.tile}
                  </LetterTile>
                  <span className="font-semibold text-navy">{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container-px mx-auto grid max-w-5xl items-center gap-8 py-16 sm:py-24 md:grid-cols-[1fr_auto] md:gap-14">
        <div>
          <SectionHeading title="Prefer learning with others?">
            <p>Our Reading Clubs bring together 3–4 children at a similar reading level.</p>
          </SectionHeading>
          <Link to="/reading-clubs" className={buttonClass("outline", "mt-7")}>
            Explore Reading Clubs
          </Link>
        </div>
        <StarBuddy className="order-first size-32 md:order-last md:size-48" />
      </section>
    </PageShell>
  );
}
