import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionHeading, buttonClass } from "@/components/brand";
import { LetterTile, PencilBuddy, type TileColor } from "@/components/doodles";
import { PageHero, PageShell } from "@/components/page-shell";
import { pageHead } from "@/lib/page-head";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/programmes")({
  head: () =>
    pageHead(
      "/programmes",
      "Our Reading Programmes | Reita Learning Studio",
      "Compare one-on-one reading classes and small-group reading clubs, and see the reading, phonics, comprehension, spelling and writing skills we teach.",
    ),
  component: ProgrammesPage,
});

const COMPARISON = [
  { label: "Who is in the class", solo: "Just your child", club: "3–4 children" },
  {
    label: "How lessons are planned",
    solo: "Around your child's level, needs, pace and goals",
    club: "Around the reading level of the group",
  },
  {
    label: "A good fit if your child",
    solo: "Needs focused, individual support",
    club: "Enjoys learning and taking part with others",
  },
  { label: "Where", solo: "Live online", club: "Live online" },
  { label: "First step", solo: "Free assessment", club: "Free assessment" },
];

const SKILLS: { tile: string; color: TileColor; title: string; text: string }[] = [
  {
    tile: "R",
    color: "pink",
    title: "Reading Confidence",
    text: "For children who avoid reading.",
  },
  {
    tile: "P",
    color: "sunshine",
    title: "Phonics Foundations",
    text: "Systematic phonics that unlock decoding.",
  },
  {
    tile: "C",
    color: "sky",
    title: "Reading Comprehension",
    text: "From recognising words to understanding them.",
  },
  { tile: "S", color: "mint", title: "Spelling", text: "Spelling accurately, with less fear." },
  { tile: "W", color: "lavender", title: "Writing", text: "Organising ideas in their own voice." },
];

function ProgrammesPage() {
  return (
    <PageShell>
      <PageHero
        title="Find the right fit for your child"
        text="Choose individual lessons or a small group. Every child begins with a free reading assessment."
        photo="letter-cards-floor"
        alt="A child on a rug drawing, surrounded by alphabet cards"
        tint="mint"
        buddy={<PencilBuddy />}
      />

      <section className="container-px mx-auto max-w-7xl pt-10 pb-20">
        <SectionHeading title="One-on-one or small group?" />
        <table className="mt-10 block w-full text-left text-navy md:table md:table-fixed md:border-separate md:border-spacing-x-4">
          <thead className="max-md:sr-only">
            <tr>
              <td className="w-1/4" />
              <th scope="col" className="rounded-t-[2rem] bg-pink px-6 py-5 font-display text-2xl">
                One-on-One Classes
              </th>
              <th scope="col" className="rounded-t-[2rem] bg-sky px-6 py-5 font-display text-2xl">
                Reading Clubs
              </th>
            </tr>
          </thead>
          <tbody className="max-md:block max-md:space-y-6">
            {COMPARISON.map((row, index) => (
              <tr key={row.label} className="max-md:grid max-md:grid-cols-2 max-md:gap-x-2">
                <th
                  scope="row"
                  className="py-4 font-semibold max-md:col-span-2 max-md:py-2 max-md:font-display max-md:text-xl md:pr-4"
                >
                  {row.label}
                </th>
                {[
                  { name: "One-on-one", value: row.solo, tint: "bg-pink-soft" },
                  { name: "Clubs", value: row.club, tint: "bg-sky-soft" },
                ].map((cell) => (
                  <td
                    key={cell.name}
                    className={cn(
                      "px-4 py-4 leading-snug max-md:rounded-2xl md:px-6",
                      cell.tint,
                      index === COMPARISON.length - 1 && "md:rounded-b-[2rem]",
                    )}
                  >
                    <span aria-hidden className="mb-1 block text-sm font-semibold md:hidden">
                      {cell.name}
                    </span>
                    {cell.value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row md:justify-end">
          <Link to="/one-on-one-classes" className={buttonClass("outline")}>
            Explore One-on-One Classes
          </Link>
          <Link to="/reading-clubs" className={buttonClass("outline")}>
            Explore Reading Clubs
          </Link>
        </div>
      </section>

      <section className="bg-card py-16 sm:py-24">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading title="Skills we help children build" />
          <ul className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-5">
            {SKILLS.map((skill, index) => (
              <li key={skill.title} className="flex gap-4 lg:flex-col">
                <LetterTile
                  color={skill.color}
                  className={cn("size-16 text-4xl", index % 2 ? "rotate-3" : "-rotate-3")}
                >
                  {skill.tile}
                </LetterTile>
                <div>
                  <h3 className="text-xl font-bold text-navy">{skill.title}</h3>
                  <p className="mt-1 leading-relaxed text-body">{skill.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
