import { createFileRoute, Link } from "@tanstack/react-router";
import { AccordionItem } from "@/components/accordion-item";
import { buttonClass, SectionHeading, textLinkClass } from "@/components/brand";
import { Picture } from "@/components/explores/cards";
import { PageShell } from "@/components/page-shell";
import content from "@/lib/explores/how-reading-develops.json";
import { pageHead } from "@/lib/page-head";

const PDF = "/downloads/reita-explores-how-reading-develops.pdf";

export const Route = createFileRoute("/how-reading-develops")({
  head: () =>
    pageHead(
      "/how-reading-develops",
      "How Reading Develops: A Guide for Parents | Reita Explores",
      "Phonological awareness, phonics, decoding and reading comprehension explained simply, with an example and an activity for each. Free PDF.",
    ),
  component: HowReadingDevelopsPage,
});

function HowReadingDevelopsPage() {
  return (
    <PageShell>
      <section className="bg-sky-soft">
        <div className="container-px mx-auto max-w-7xl pt-6 pb-12 sm:pb-16">
          <nav aria-label="Breadcrumb">
            <Link to="/literacy-resources" className={textLinkClass("decoration-navy")}>
              Literacy Resources
            </Link>
          </nav>
          <h1 className="mt-4 text-4xl text-balance text-navy sm:text-6xl">How Reading Develops</h1>
          <p className="mt-2 font-semibold text-navy">
            A Reita Explores guide for parents and educators
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-body">{content.intro}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={PDF} download className={buttonClass("navy")}>
              Download the PDF
            </a>
            <a href={PDF} target="_blank" rel="noopener noreferrer" className={textLinkClass()}>
              Preview<span className="sr-only"> the PDF (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>

      <section aria-label="Overview" className="container-px mx-auto max-w-7xl py-12 sm:py-16">
        <ol className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {content.topics.map((topic) => (
            <li key={topic.id}>
              <a
                href={`#${topic.id}`}
                className="group block h-full rounded-md border border-navy p-4 text-navy hover:bg-sky-soft sm:p-6"
              >
                <Picture name={topic.picture} className="size-20 sm:size-28" />
                <span className="mt-4 block font-display text-2xl">{topic.short}</span>
                <span className="mt-1 block underline-offset-4 group-hover:underline">
                  {topic.title}
                </span>
              </a>
            </li>
          ))}
        </ol>
        <p className="mt-9 max-w-3xl text-lg leading-relaxed text-body">{content.link}</p>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed font-medium text-navy">
          {content.note}
        </p>
      </section>

      {content.topics.map((topic, index) => (
        <section
          key={topic.id}
          id={topic.id}
          className={`scroll-mt-20 py-12 sm:py-16 ${index % 2 ? "" : "bg-neutral"}`}
        >
          <div className="container-px mx-auto grid max-w-7xl gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <div>
              <SectionHeading title={topic.title} />
              <p className="mt-4 text-lg leading-relaxed text-body">{topic.explain}</p>
            </div>
            <div className="grid gap-7 sm:grid-cols-2">
              <Point title="Why it matters">{topic.why}</Point>
              <Point title="An example">{topic.example}</Point>
              <div className="rounded-md bg-butter p-6 sm:col-span-2">
                <h3 className="text-xl text-navy">Try this together</h3>
                <p className="mt-2 text-lg leading-relaxed text-navy">{topic.activity}</p>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="container-px mx-auto max-w-7xl py-12 sm:py-16">
        <div className="flex flex-wrap gap-4">
          <Link to="/reita-explores" className={buttonClass("navy")}>
            Try Reita Explores Activities
          </Link>
          <Link to="/parents-corner" className={buttonClass("outline")}>
            Visit Parents' Corner
          </Link>
        </div>
        <AccordionItem title="Where this guidance comes from" className="mt-8">
          <ul className="grid gap-2">
            {content.sources.map((source) => (
              <li key={source}>{source}</li>
            ))}
          </ul>
        </AccordionItem>
      </section>
    </PageShell>
  );
}

function Point({ title, children }: { title: string; children: string }) {
  return (
    <div className="border-t-2 border-navy pt-4">
      <h3 className="text-xl text-navy">{title}</h3>
      <p className="mt-2 text-lg leading-relaxed text-body">{children}</p>
    </div>
  );
}
