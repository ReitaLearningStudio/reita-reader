import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import founderSmall from "@/assets/founder-portrait-560.webp";
import founderPortrait from "@/assets/founder-portrait-900.webp";
import { BookButton, SectionEdge, SectionHeading, buttonClass } from "@/components/brand";
import { CloudBuddy, LetterTile, PencilBuddy, StarBuddy } from "@/components/doodles";
import type { TileColor } from "@/components/doodles";
import { PageShell } from "@/components/page-shell";
import { ParentReviews } from "@/components/parent-reviews";
import { Photo, type PhotoName } from "@/components/photo";
import { pageHead } from "@/lib/page-head";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead(
      "",
      "Children's Reading & Literacy | Reita Learning Studio",
      "Online reading and literacy education for children aged 3–14: one-on-one classes and small-group reading clubs. Book a free 30-minute reading assessment.",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: "Reita Learning Studio",
          description:
            "Children's reading development and literacy education, taught online for children aged 3–14.",
          founder: { "@type": "Person", name: "Rita Onyia" },
          areaServed: "Worldwide",
        }),
      },
    ],
  }),
  component: Home,
});

const HERO_FACTS = [
  "Ages 3–14",
  "One-on-one or small groups",
  "Free 30-minute assessment",
  "Live online",
];

type Service = {
  id: string;
  title: string;
  text: string;
  points: string[];
  photo: PhotoName;
  alt: string;
  to: "/one-on-one-classes" | "/reading-clubs";
  action: string;
  card: string;
  tick: string;
};

const SERVICES: Service[] = [
  {
    id: "one-on-one",
    title: "One-on-One Reading Classes",
    text: "Personal lessons built around your child's reading level, needs, pace and goals.",
    points: [
      "Individual attention",
      "Personalised instruction",
      "Phonics and decoding",
      "Fluency and comprehension",
      "Progress monitoring",
      "Tailored to your child",
    ],
    photo: "online-lesson",
    alt: "A girl with braids in a live online lesson, her teacher giving two thumbs up on screen",
    to: "/one-on-one-classes",
    action: "Explore One-on-One Classes",
    card: "bg-pink-soft",
    tick: "bg-pink",
  },
  {
    id: "reading-clubs",
    title: "Small-Group Reading Clubs",
    text: "Interactive online classes where children read, take part and grow in confidence together.",
    points: [
      "Groups of 3–4 children",
      "Placed by reading ability",
      "Interactive lessons",
      "Chances to take part",
      "Structured development",
      "Five club levels",
    ],
    photo: "small-group",
    alt: "Three children leaning over a book together",
    to: "/reading-clubs",
    action: "Explore Reading Clubs",
    card: "bg-sky-soft",
    tick: "bg-sky",
  },
];

const STATS = [
  { value: "1,000+", label: "Lessons Delivered", marker: "[--marker:var(--pink)]" },
  { value: "95%", label: "Parent Satisfaction", marker: "[--marker:var(--sunshine)]" },
  { value: "10", label: "Countries Reached", marker: "[--marker:var(--sky)]" },
];

const STEPS: { title: string; text: string; color: TileColor }[] = [
  { title: "Book", text: "Message us on WhatsApp.", color: "pink" },
  { title: "Assess", text: "A free 30-minute look at your child's reading.", color: "sunshine" },
  { title: "Match", text: "We recommend one-on-one classes or the right club.", color: "sky" },
  { title: "Read", text: "Lessons begin and confidence grows.", color: "mint" },
];

function Home() {
  return (
    <PageShell>
      <Hero />
      <Classes />
      <Impact />
      <ParentReviews />
      <HowItWorks />
      <Explore />
      <MeetRita />
    </PageShell>
  );
}

function Hero() {
  return (
    <section className="relative">
      <div className="container-px mx-auto max-w-[88rem] pt-6">
        <div className="flex flex-col gap-x-10 gap-y-2 rounded-[2rem] bg-pink px-6 py-5 text-navy sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="font-display text-3xl leading-tight font-extrabold text-balance sm:text-4xl xl:text-5xl">
            REITA – THE WORLD OF READING
          </p>
          <p className="text-lg leading-snug font-semibold text-balance lg:max-w-64">
            Where every child discovers the joy of reading.
          </p>
        </div>
      </div>
      <div className="container-px mx-auto grid max-w-[88rem] items-center gap-10 pt-8 pb-20 sm:pb-24 md:grid-cols-[11fr_10fr] md:gap-10 lg:gap-12 lg:pt-12 lg:pb-32">
        <div>
          <p className="font-semibold text-navy">
            Children's Reading Development &amp; Literacy Education
          </p>
          <h1 className="mt-5 text-[2.55rem] leading-[1.06] font-extrabold text-navy sm:text-6xl md:text-[2.9rem] lg:text-6xl xl:text-7xl">
            Helping Children Become <span className="marker">Confident, Independent Readers.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-body">
            At Reita Learning Studio, we help children build strong reading foundations, develop
            comprehension skills and discover the joy of reading through engaging, structured online
            lessons.
          </p>
          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <BookButton className="sm:px-6" />
            <Link to="/" hash="classes" className={buttonClass("outline", "sm:px-6")}>
              Explore Our Classes
            </Link>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-navy">
            {HERO_FACTS.map((fact) => (
              <li key={fact} className="flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-full bg-mint">
                  <Check className="size-4" strokeWidth={3.5} aria-hidden />
                </span>
                {fact}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto w-full max-w-xl md:max-w-none">
          <div
            aria-hidden
            className="absolute -inset-x-3 top-6 -bottom-4 rounded-[44%_56%_48%_52%/52%_46%_54%_48%] bg-sky sm:-inset-x-5"
          />
          <Photo
            name="friends-reading"
            alt="Three children, one Black African, one Asian and one European, smiling over a picture book in a library"
            sizes="(min-width: 1408px) 620px, (min-width: 768px) 46vw, 90vw"
            priority
            className="relative aspect-square rounded-[56%_44%_46%_54%/48%_54%_46%_52%]"
          />
          <StarBuddy className="absolute -top-3 right-2 size-20 rotate-12 sm:size-28" />
          <div className="absolute -bottom-6 left-2 flex sm:left-6" aria-hidden>
            <LetterTile color="pink" className="-rotate-6 sm:size-18 sm:text-4xl">
              R
            </LetterTile>
            <LetterTile color="sunshine" className="translate-y-2 rotate-3 sm:size-18 sm:text-4xl">
              e
            </LetterTile>
            <LetterTile color="lavender" className="-rotate-3 sm:size-18 sm:text-4xl">
              a
            </LetterTile>
            <LetterTile color="mint" className="translate-y-1 rotate-6 sm:size-18 sm:text-4xl">
              d
            </LetterTile>
          </div>
        </div>
      </div>
      <SectionEdge className="text-card" />
    </section>
  );
}

function Classes() {
  return (
    <section id="classes" className="bg-card pt-10 pb-16 sm:pt-14 sm:pb-20">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading title="Two ways to learn with us" className="mx-auto text-center">
          <p>Both begin with a free assessment, so your child starts in the right place.</p>
        </SectionHeading>
        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:gap-10">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className={cn("flex flex-col rounded-[2.5rem] p-3 sm:p-4", service.card)}
            >
              <Photo
                name={service.photo}
                alt={service.alt}
                sizes="(min-width: 1280px) 560px, (min-width: 768px) 45vw, 90vw"
                className="aspect-[3/2] rounded-[2rem]"
              />
              <div className="flex flex-1 flex-col px-3 pt-6 pb-4 sm:px-5 sm:pb-5">
                <h3 className="text-3xl font-bold text-balance text-navy lg:text-4xl">
                  {service.title}
                </h3>
                <p className="mt-3 text-lg leading-relaxed text-body">{service.text}</p>
                <ul className="mt-5 mb-7 grid gap-x-4 gap-y-2.5 lg:grid-cols-2">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-center gap-2.5 font-medium text-navy">
                      <span
                        className={cn(
                          "grid size-6 shrink-0 place-items-center rounded-full",
                          service.tick,
                        )}
                      >
                        <Check className="size-4" strokeWidth={3.5} aria-hidden />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
                <Link to={service.to} className={buttonClass("navy", "mt-auto")}>
                  {service.action} <ArrowRight className="size-5 shrink-0" aria-hidden />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Impact() {
  return (
    <section aria-label="Reita in numbers" className="bg-card pb-16 sm:pb-20">
      <dl className="container-px mx-auto grid max-w-5xl gap-8 text-center sm:grid-cols-3">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse">
            <dt className="mt-2 text-lg font-semibold text-navy">{stat.label}</dt>
            <dd className="font-display text-6xl leading-none font-extrabold text-navy lg:text-7xl">
              <span className={cn("marker px-1", stat.marker)}>{stat.value}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="process" className="relative bg-lavender-soft pt-16 pb-24 sm:pt-20 sm:pb-32">
      <div className="container-px mx-auto max-w-7xl">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading title="Getting started is easy" />
          <CloudBuddy className="-mb-2 size-24 shrink-0 sm:size-32" />
        </div>
        <ol className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li key={step.title} className="flex gap-4 lg:flex-col">
              <LetterTile
                color={step.color}
                className={cn("size-16 text-4xl", index % 2 ? "rotate-3" : "-rotate-3")}
              >
                {index + 1}
              </LetterTile>
              <div>
                <h3 className="text-2xl font-bold text-navy">{step.title}</h3>
                <p className="mt-1 leading-relaxed text-body">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-2xl leading-relaxed text-body">
          Sending a message does not confirm an appointment. We contact you to agree a date and time
          that suits you.
        </p>
      </div>
      <SectionEdge shape="hill" className="text-background" />
    </section>
  );
}

function Explore() {
  return (
    <section
      aria-label="Resources and support for parents"
      className="container-px mx-auto grid max-w-7xl gap-7 pt-10 pb-20 sm:pb-28 md:grid-cols-[7fr_6fr] lg:gap-10"
    >
      <article className="grid content-start overflow-hidden rounded-[2.5rem] bg-sunshine-soft">
        <Photo
          name="reading-at-home"
          alt="A mother and son sharing a book on the sofa"
          sizes="(min-width: 1280px) 640px, (min-width: 768px) 52vw, 90vw"
          className="aspect-[16/9]"
        />
        <div className="p-6 sm:p-8">
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">Parents' Corner</h2>
          <p className="mt-3 mb-6 text-lg leading-relaxed text-body">
            Quick reading tips, answers to common questions and help choosing a class.
          </p>
          <Link to="/parents-corner" className={buttonClass("outline")}>
            Visit Parents' Corner
          </Link>
        </div>
      </article>
      <article className="relative flex flex-col rounded-[2.5rem] bg-mint-soft p-6 sm:p-8">
        <div className="flex flex-1 flex-wrap content-center items-center justify-center gap-3 py-6 max-md:pb-10">
          <LetterTile color="pink" className="size-20 -rotate-6 text-5xl">
            c
          </LetterTile>
          <LetterTile color="sunshine" className="size-20 translate-y-3 rotate-3 text-5xl">
            a
          </LetterTile>
          <LetterTile color="sky" className="size-20 -rotate-3 text-5xl">
            t
          </LetterTile>
          <PencilBuddy className="hidden size-28 sm:block md:max-lg:hidden" />
        </div>
        <h2 className="text-3xl font-bold text-navy sm:text-4xl">Literacy Resources</h2>
        <p className="mt-3 mb-6 text-lg leading-relaxed text-body">
          Phonics, flashcards and reading activities. We are preparing them now.
        </p>
        <Link to="/literacy-resources" className={buttonClass("outline", "self-start")}>
          Explore Literacy Resources
        </Link>
      </article>
    </section>
  );
}

function MeetRita() {
  return (
    <section id="founder" className="bg-card">
      <div className="container-px mx-auto grid max-w-7xl items-end gap-x-16 pt-14 md:grid-cols-[20rem_1fr] lg:grid-cols-[24rem_1fr]">
        <div className="order-last mx-auto w-full max-w-80 md:order-first md:max-w-none">
          <div className="rounded-t-full bg-lavender px-7 pt-10">
            <img
              src={founderPortrait}
              srcSet={`${founderSmall} 560w, ${founderPortrait} 900w`}
              sizes="(min-width: 1024px) 330px, 270px"
              alt="Rita Onyia, founder of Reita Learning Studio"
              width={900}
              height={1561}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
        </div>
        <div className="self-center pb-12 md:pb-16">
          <SectionHeading title="Hello, I'm Rita">
            <p>
              I'm a TRCN-licensed teacher, reading specialist and the founder of Reita Learning
              Studio, an International Online Literacy Academy for children aged 3–14.
            </p>
          </SectionHeading>
          <Link to="/meet-rita" className={buttonClass("outline", "mt-7")}>
            Meet Rita
          </Link>
        </div>
      </div>
    </section>
  );
}
