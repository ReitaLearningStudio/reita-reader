import { createFileRoute, Link } from "@tanstack/react-router";
import { AccordionItem } from "@/components/accordion-item";
import { SectionHeading, buttonClass, textLinkClass } from "@/components/brand";
import { PageHero, PageShell } from "@/components/page-shell";
import { pageHead } from "@/lib/page-head";
import { FAQS, GUIDE_CATEGORIES } from "@/lib/parents-corner";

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
        text="Short, practical help for reading with your child. Choose a topic to begin."
        photo="bedtime-story"
        alt="A mother and her young daughter reading a picture book together"
        position="object-[50%_25%]"
      >
        <nav aria-label="Parents' Corner topics">
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {JUMP_LINKS.map((link) => (
              <li key={link.id}>
                <Link to="/parents-corner" hash={link.id} className={textLinkClass()}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div className="container-px mx-auto max-w-7xl py-6 sm:py-12">
        {GUIDE_CATEGORIES.map((category) => (
          <section
            key={category.id}
            id={category.id}
            className="grid gap-x-12 gap-y-6 border-b border-rule py-12 last:border-0 md:grid-cols-[2fr_3fr] lg:gap-x-20"
          >
            <div>
              <h2 className="text-3xl text-navy">{category.label}</h2>
              <p className="mt-3 text-lg leading-relaxed text-body">{category.intro}</p>
              {category.note ? (
                <p className="mt-4 text-sm leading-relaxed text-body">{category.note}</p>
              ) : null}
            </div>
            <div className="border-t border-rule">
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
          </section>
        ))}
      </div>

      <section id="choosing" className="bg-sky-soft py-16 sm:py-24">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading title="Which class suits your child?" />
          <div className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-20">
            <div className="flex flex-col items-start border-t-2 border-navy pt-6">
              <h3 className="text-2xl text-navy">One-on-one may suit a child who</h3>
              <ul className="mt-4 mb-7 list-disc space-y-1.5 pl-5 text-lg text-body">
                <li>needs help with specific reading skills</li>
                <li>learns best at their own pace</li>
                <li>feels shy about reading in front of others</li>
              </ul>
              <Link to="/one-on-one-classes" className={buttonClass("outline", "mt-auto")}>
                Explore One-on-One Classes
              </Link>
            </div>
            <div className="flex flex-col items-start border-t-2 border-navy pt-6">
              <h3 className="text-2xl text-navy">Small Group Reading Classes may suit a child who</h3>
              <ul className="mt-4 mb-7 list-disc space-y-1.5 pl-5 text-lg text-body">
                <li>enjoys learning with other children</li>
                <li>likes taking turns and joining in</li>
                <li>is ready for regular group practice</li>
              </ul>
              <Link to="/reading-clubs" className={buttonClass("outline", "mt-auto")}>
                Explore Small Group Reading Classes
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="questions"
        className="container-px mx-auto grid max-w-7xl gap-10 py-16 sm:py-24 md:grid-cols-[2fr_3fr] lg:gap-20"
      >
        <SectionHeading title="Questions parents ask" />
        <div className="border-t border-rule">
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
