import { createFileRoute, Link } from "@tanstack/react-router";
import founderSmall from "@/assets/founder-portrait-560.webp";
import founderPortrait from "@/assets/founder-portrait-900.webp";
import { AccordionItem } from "@/components/accordion-item";
import { BookButton, SectionHeading, buttonClass, textLinkClass } from "@/components/brand";
import { ClassOptions } from "@/components/class-options";
import { EnrolmentSteps } from "@/components/enrolment-steps";
import { ExploresCard } from "@/components/explores-video";
import { PageShell } from "@/components/page-shell";
import { ParentReviews } from "@/components/parent-reviews";
import { Photo } from "@/components/photo";
import { LITERACY_SKILLS } from "@/lib/classes";
import { EXPLORES_VIDEOS } from "@/lib/explores";
import { pageHead } from "@/lib/page-head";
import { FAQS } from "@/lib/parents-corner";
import { PROGRAMMES } from "@/lib/programmes";
import { RESOURCE_CATEGORIES } from "@/lib/resources";

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead(
      "",
      "Children's Reading & Literacy | Reita Learning Studio",
      "Online reading and literacy education for children aged 3–14: one-on-one classes, small groups and reading clubs. Book a free 30-minute reading assessment.",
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

const STATS = [
  { value: "1,000+", label: "Lessons Delivered" },
  { value: "95%", label: "Parent Satisfaction" },
  { value: "10", label: "Countries Reached" },
];

const WORLD_OF_READING = [
  { title: "The joy of a story", text: "Books children look forward to, and want to finish." },
  { title: "The skills to read it", text: "Strong literacy, built one careful step at a time." },
  { title: "The doors it opens", text: "Knowledge, imagination and a lifetime of learning." },
];

const HOME_FAQS = FAQS.slice(0, 4);

function Home() {
  return (
    <PageShell>
      <Hero />
      <DiscoverReita />
      <section id="classes" className="bg-neutral py-16 sm:py-24">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading title="Three ways to learn with us">
            <p>All live online, for ages 3–14. Every child starts with a free assessment.</p>
          </SectionHeading>
          <ClassOptions />
          <Link to="/classes" className={textLinkClass("mt-8")}>
            Compare all classes
          </Link>
        </div>
      </section>
      <WhyReita />
      <ParentReviews>
        <Link to="/parent-stories" className={textLinkClass("mt-6")}>
          Read more parent and student stories
        </Link>
      </ParentReviews>
      <WorldOfReading />
      <Resources />
      <Explores />
      <Programmes />
      <EnrolmentSteps />
      <MeetRita />
      <ParentsCorner />
    </PageShell>
  );
}

function Hero() {
  return (
    <>
      <section className="grid bg-sky md:grid-cols-2">
        <div className="bleed-start self-center py-12 md:py-16 md:pr-10 lg:py-24 lg:pr-16">
          <h1 className="text-[2.75rem] leading-[1.08] text-balance text-navy sm:text-6xl md:text-5xl lg:text-6xl xl:text-7xl">
            Helping Children Become Confident Readers.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy lg:text-xl lg:leading-relaxed">
            We help children aged 3–14 build strong reading foundations through structured, engaging
            and evidence-informed literacy instruction.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <BookButton />
            <Link to="/programmes" className={buttonClass("outline")}>
              Explore Our Programmes
            </Link>
          </div>
        </div>
        <div className="relative min-h-80 sm:min-h-[28rem] md:min-h-0">
          <Photo
            name="friends-reading"
            alt="Three children, one Black African, one Asian and one European, smiling over a picture book in a library"
            sizes="(min-width: 768px) 50vw, 100vw"
            priority
            className="absolute inset-0 h-full object-[50%_40%]"
          />
        </div>
      </section>
      <section aria-label="Reita in numbers" className="bg-navy text-white">
        <dl className="container-px mx-auto grid max-w-7xl grid-cols-3 gap-x-4 py-8 sm:py-10">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse justify-end lg:flex-row-reverse lg:items-center lg:justify-end lg:gap-5"
            >
              <dt className="mt-1 text-sm leading-snug text-white/85 sm:text-lg lg:mt-0">
                {stat.label}
              </dt>
              <dd className="font-display text-3xl leading-none font-medium sm:text-5xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}

function DiscoverReita() {
  return (
    <section
      id="discover"
      className="container-px mx-auto grid max-w-7xl items-center gap-12 py-16 sm:py-24 md:grid-cols-[2fr_3fr] lg:gap-20"
    >
      <Photo
        name="bedtime-story"
        alt="A mother and her young daughter reading a picture book together"
        sizes="(min-width: 768px) 38vw, 90vw"
        className="aspect-[4/5] rounded-md max-md:aspect-[4/3]"
      />
      <div>
        <h2 className="text-3xl leading-tight text-balance text-navy sm:text-4xl lg:text-5xl">
          Every child can become a confident reader. We help them get there.
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-body">
          Reita Learning Studio is an online literacy education brand for children aged 3–14. We
          find out where your child is, teach the skills they need next, and give them a safe place
          to try, struggle and succeed.
        </p>
        <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          <div className="border-t border-rule pt-4">
            <dt className="font-display text-xl font-medium text-navy">Our vision</dt>
            <dd className="mt-1 leading-relaxed text-body">
              Children with the skills, confidence and love of reading they need to thrive.
            </dd>
          </div>
          <div className="border-t border-rule pt-4">
            <dt className="font-display text-xl font-medium text-navy">Our approach</dt>
            <dd className="mt-1 leading-relaxed text-body">
              Structured, evidence-informed teaching, shaped around each child.
            </dd>
          </div>
        </dl>
        <Link to="/discover" className={textLinkClass("mt-7")}>
          Discover Reita
        </Link>
      </div>
    </section>
  );
}

function WhyReita() {
  return (
    <section
      id="why"
      className="container-px mx-auto grid max-w-7xl gap-10 py-16 sm:py-24 lg:grid-cols-[2fr_3fr] lg:gap-20"
    >
      <div className="lg:sticky lg:top-40 lg:self-start">
        <SectionHeading title="Why Reita?">
          <p>
            Reading is many skills working together. We teach each one clearly and in order, so
            nothing important is left to chance.
          </p>
        </SectionHeading>
        <Link to="/discover" hash="approach" className={textLinkClass("mt-5")}>
          See how we teach
        </Link>
      </div>
      <dl className="grid sm:grid-cols-2 sm:gap-x-10">
        {LITERACY_SKILLS.map((skill) => (
          <div key={skill.title} className="border-t border-rule py-5">
            <dt className="font-display text-xl font-medium text-navy">{skill.title}</dt>
            <dd className="mt-1 leading-relaxed text-body">{skill.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function WorldOfReading() {
  return (
    <section id="world-of-reading" className="surface-navy bg-navy text-white">
      <div className="grid md:grid-cols-[2fr_3fr]">
        <div className="relative min-h-80 max-md:order-last">
          <Photo
            name="park-reader"
            alt="A boy sitting under a tree reading a book"
            sizes="(min-width: 768px) 40vw, 100vw"
            className="absolute inset-0 h-full object-[50%_30%]"
          />
        </div>
        <div className="container-px py-16 sm:py-24 md:pl-12 lg:py-32 lg:pl-20">
          <h2 className="text-5xl leading-[1.05] text-balance uppercase sm:text-6xl md:text-5xl lg:text-6xl xl:text-7xl">
            <span className="text-butter">Reita –</span> The World of Reading
          </h2>
          <p className="mt-6 font-display text-xl italic sm:text-2xl">
            Where every child discovers the joy of reading.
          </p>
          <ul className="mt-10 grid max-w-4xl gap-x-10 gap-y-6 lg:grid-cols-3">
            {WORLD_OF_READING.map((item) => (
              <li key={item.title} className="border-t border-white/35 pt-4">
                <h3 className="text-xl">{item.title}</h3>
                <p className="mt-1.5 leading-relaxed text-white/85">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Resources() {
  return (
    <section
      id="resources"
      className="container-px mx-auto grid max-w-7xl items-center gap-12 py-16 sm:py-24 md:grid-cols-2 lg:gap-20"
    >
      <div>
        <SectionHeading title="Literacy Resources">
          <p>
            Our parent guides are free to read now. Worksheets, packs and printables are on the way.
          </p>
        </SectionHeading>
        <ul className="mt-7 border-t border-rule">
          {RESOURCE_CATEGORIES.map((category) => (
            <li key={category.slug} className="border-b border-rule">
              <Link
                to="/literacy-resources"
                search={{ category: category.slug }}
                className="flex min-h-13 items-center text-lg font-medium text-navy underline-offset-4 hover:underline"
              >
                {category.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/literacy-resources" className={buttonClass("outline", "mt-8")}>
          Browse the Resource Library
        </Link>
      </div>
      <Photo
        name="letter-tray"
        alt="A child's hand choosing a wooden letter from a tray"
        sizes="(min-width: 768px) 45vw, 90vw"
        className="aspect-[4/5] rounded-md max-md:aspect-[4/3]"
      />
    </section>
  );
}

function Explores() {
  return (
    <section id="explores" className="bg-butter py-16 sm:py-24">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid items-end gap-6 md:grid-cols-[3fr_2fr]">
          <h2 className="text-5xl text-navy sm:text-6xl lg:text-7xl">Reita Explores</h2>
          <p className="text-lg leading-relaxed text-navy">
            Our video series for curious children: sounds, words, stories and challenges to enjoy
            together. The first videos are being prepared.
          </p>
        </div>
        <ul className="mt-10 grid gap-x-7 gap-y-9 sm:grid-cols-3">
          {EXPLORES_VIDEOS.filter((_, index) => index % 2 === 0)
            .slice(0, 3)
            .map((video) => (
              <li key={video.slug}>
                <ExploresCard video={video} />
              </li>
            ))}
        </ul>
        <Link to="/reita-explores" className={buttonClass("navy", "mt-10")}>
          Explore the Series
        </Link>
      </div>
    </section>
  );
}

function Programmes() {
  return (
    <section id="programmes" className="container-px mx-auto max-w-7xl py-16 sm:py-24">
      <SectionHeading title="Our Programmes">
        <p>Structured programmes, taught at the level that is right for your child.</p>
      </SectionHeading>
      <ul className="mt-10 border-t border-rule">
        {PROGRAMMES.map((programme) => (
          <li
            key={programme.slug}
            className="grid gap-x-8 gap-y-1 border-b border-rule py-6 md:grid-cols-[4fr_5fr_auto] md:items-baseline"
          >
            <h3 className="text-2xl text-navy">
              <Link
                to="/programmes"
                hash={programme.slug}
                className="underline-offset-4 hover:underline"
              >
                {programme.title}
              </Link>
            </h3>
            <p className="text-lg text-body">{programme.text}</p>
            <p className="font-medium text-navy">{programme.ages}</p>
          </li>
        ))}
      </ul>
      <Link to="/programmes" className={buttonClass("outline", "mt-8")}>
        Explore Our Programmes
      </Link>
    </section>
  );
}

function MeetRita() {
  return (
    <section id="founder" className="container-px mx-auto max-w-7xl py-16 sm:py-24">
      <div className="grid items-center gap-x-16 gap-y-10 md:grid-cols-[20rem_1fr] lg:grid-cols-[26rem_1fr] lg:gap-x-24">
        <div className="mx-auto w-full max-w-sm rounded-md bg-sky px-8 pt-10 md:max-w-none">
          <img
            src={founderPortrait}
            srcSet={`${founderSmall} 560w, ${founderPortrait} 900w`}
            sizes="(min-width: 1024px) 352px, 300px"
            alt="Rita Onyia, founder of Reita Learning Studio"
            width={900}
            height={1561}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover object-top"
          />
        </div>
        <div>
          <SectionHeading title="Meet Rita">
            <p>
              I'm Rita Onyia, a TRCN-licensed teacher, reading specialist and the founder of Reita
              Learning Studio, an International Online Literacy Academy for children aged 3–14.
            </p>
          </SectionHeading>
          <p className="mt-6 max-w-xl font-display text-2xl leading-snug text-navy italic">
            I want children to feel safe to try, struggle and succeed.
          </p>
          <Link to="/meet-rita" className={buttonClass("outline", "mt-8")}>
            Read Rita's Story
          </Link>
        </div>
      </div>
    </section>
  );
}

function ParentsCorner() {
  return (
    <section id="parents" className="bg-neutral py-16 sm:py-24">
      <div className="container-px mx-auto grid max-w-7xl gap-12 md:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading title="Parents' Corner">
            <p>Reading guidance, tips for home and answers to the questions parents ask us most.</p>
          </SectionHeading>
          <Photo
            name="reading-at-home"
            alt="A mother and son sharing a book on the sofa"
            sizes="(min-width: 768px) 45vw, 90vw"
            className="mt-8 aspect-[3/2] rounded-md"
          />
        </div>
        <div>
          <div className="border-t border-rule">
            {HOME_FAQS.map((faq) => (
              <AccordionItem key={faq.question} title={faq.question}>
                <p>{faq.answer}</p>
              </AccordionItem>
            ))}
          </div>
          <Link to="/parents-corner" className={buttonClass("outline", "mt-8")}>
            Visit Parents' Corner
          </Link>
        </div>
      </div>
    </section>
  );
}
