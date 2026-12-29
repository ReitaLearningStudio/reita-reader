import { createFileRoute, Link } from "@tanstack/react-router";
import { AccordionItem } from "@/components/accordion-item";
import { SectionHeading, buttonClass } from "@/components/brand";
import { BookBuddy, CloudBuddy } from "@/components/doodles";
import { PageHero, PageShell } from "@/components/page-shell";
import { pageHead } from "@/lib/page-head";
import { FAQS, GUIDE_CATEGORIES } from "@/lib/parents-corner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/parents-corner")({
  head: () => ({
    ...pageHead(
      "/parents-corner",
      "Parents' Corner: Reading Tips and FAQs | Reita Learning Studio",
      "Short, practical guides to help your child read at home, understand common reading difficulties and build confidence, plus answers to parents' questions.",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }),
      },
    ],
  }),
  component: ParentsCornerPage,
});

const JUMP_LINKS = [
  ...GUIDE_CATEGORIES.map(({ id, label }) => ({ id, label })),
  { id: "choosing", label: "Choosing a class" },
  { id: "questions", label: "FAQs" },
];

function ParentsCornerPage() {
  return (
    <PageShell>
      <PageHero
        title="Parents' Corner"
        text="Short, practical help for reading with your child. Tap a topic to begin."
        photo="reading-at-home"
        alt="A mother and son sharing a book on the sofa"
        tint="pink"
        buddy={<CloudBuddy />}
      >
        <nav aria-label="Parents' Corner topics">
          <ul className="flex flex-wrap gap-2.5">
            {JUMP_LINKS.map((link) => (
              <li key={link.id}>
                <Link
                  to="/parents-corner"
                  hash={link.id}
                  className="inline-flex min-h-11 items-center rounded-full bg-card px-4 font-semibold text-navy transition-colors hover:bg-navy hover:text-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div className="container-px mx-auto grid max-w-7xl gap-6 pt-8 pb-20 md:grid-cols-2 lg:gap-8">
        {GUIDE_CATEGORIES.map((category) => (
          <section
            key={category.id}
            id={category.id}
            className={cn("rounded-[2.5rem] p-5 sm:p-8", category.tint)}
          >
            <h2 className="text-3xl font-bold text-navy">{category.label}</h2>
            <p className="mt-2 text-lg text-body">{category.intro}</p>
            <div className="mt-6 space-y-3">
              {category.guides.map((guide) => (
                <AccordionItem key={guide.title} title={guide.title}>
                  <ul className="list-disc space-y-1.5 pl-5">
                    {guide.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </AccordionItem>
              ))}
            </div>
            {category.note ? (
              <p className="mt-5 text-sm leading-relaxed text-body">{category.note}</p>
            ) : null}
          </section>
        ))}
      </div>

      <section id="choosing" className="bg-card py-16 sm:py-24">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading title="Which class suits your child?" />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:gap-8">
            <div className="flex flex-col items-start rounded-[2.5rem] bg-pink-soft p-6 sm:p-8">
              <h3 className="text-2xl font-bold text-navy">One-on-one may suit a child who</h3>
              <ul className="mt-4 mb-6 list-disc space-y-1.5 pl-5 text-lg text-body">
                <li>needs help with specific reading skills</li>
                <li>learns best at their own pace</li>
                <li>feels shy about reading in front of others</li>
              </ul>
              <Link to="/one-on-one-classes" className={buttonClass("outline", "mt-auto")}>
                Explore One-on-One Classes
              </Link>
            </div>
            <div className="flex flex-col items-start rounded-[2.5rem] bg-sky-soft p-6 sm:p-8">
              <h3 className="text-2xl font-bold text-navy">A Reading Club may suit a child who</h3>
              <ul className="mt-4 mb-6 list-disc space-y-1.5 pl-5 text-lg text-body">
                <li>enjoys learning with other children</li>
                <li>likes taking turns and joining in</li>
                <li>is ready for regular group practice</li>
              </ul>
              <Link to="/reading-clubs" className={buttonClass("outline", "mt-auto")}>
                Explore Reading Clubs
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="questions"
        className="container-px mx-auto grid max-w-7xl gap-10 py-16 sm:py-24 md:grid-cols-[2fr_3fr] lg:gap-16"
      >
        <div>
          <SectionHeading title="Questions parents ask" />
          <BookBuddy className="mt-8 hidden size-44 md:block" />
        </div>
        <div className="space-y-3">
          {FAQS.map((faq) => (
            <AccordionItem key={faq.question} title={faq.question}>
              <p>{faq.answer}</p>
            </AccordionItem>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
