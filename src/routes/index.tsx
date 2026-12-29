import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Mail } from "lucide-react";
import heroSmallArt from "@/assets/art-hero-760.webp";
import heroArt from "@/assets/art-hero-1400.webp";
import stackArt from "@/assets/art-stack-900.webp";
import onlineArt from "@/assets/art-online-1000.webp";
import storiesArt from "@/assets/art-stories-720.webp";
import ctaSmallArt from "@/assets/art-cta-640.webp";
import ctaArt from "@/assets/art-cta-1100.webp";
import bookStepArt from "@/assets/art-step1-520.webp";
import assessStepArt from "@/assets/art-step2-520.webp";
import groupStepArt from "@/assets/art-step3-520.webp";
import growStepArt from "@/assets/art-step4-520.webp";
import club1Small from "@/assets/art-club1-560.webp";
import club1Art from "@/assets/art-club1-1000.webp";
import club2Small from "@/assets/art-club2-560.webp";
import club2Art from "@/assets/art-club2-1000.webp";
import club3Small from "@/assets/art-club3-560.webp";
import club3Art from "@/assets/art-club3-1000.webp";
import club4Small from "@/assets/art-club4-560.webp";
import club4Art from "@/assets/art-club4-1000.webp";
import club5Small from "@/assets/art-club5-560.webp";
import club5Art from "@/assets/art-club5-1000.webp";
import founderSmall from "@/assets/founder-portrait-560.webp";
import founderPortrait from "@/assets/founder-portrait-900.webp";
import {
  BookButton,
  SectionEdge,
  SectionHeading,
  StarShape,
  buttonClass,
} from "@/components/brand";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { EMAIL, EMAIL_URL, SITE_URL, WHATSAPP_NUMBER, WHATSAPP_URL } from "@/lib/site";

const SOCIAL_IMAGE_URL = `${SITE_URL}/reita-social-sharing.jpg`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Children's Reading & Literacy | Reita Learning Studio" },
      {
        name: "description",
        content:
          "Online reading and literacy education for children aged 3–14: phonics, fluency, comprehension and spelling. Book a free 30-minute reading assessment.",
      },
      {
        property: "og:title",
        content: "Children's Reading & Literacy | Reita Learning Studio",
      },
      {
        property: "og:description",
        content:
          "Children's reading development and literacy education. We help children aged 3–14 build strong reading foundations, fluency, comprehension, spelling and confidence.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: SOCIAL_IMAGE_URL },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Illustration of three children reading on a giant open storybook",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SOCIAL_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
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
  {
    value: "1,000+",
    label: "Lessons Delivered",
    shape: "bg-pink rounded-[58%_42%_48%_52%/52%_56%_44%_48%] sm:-rotate-3",
  },
  {
    value: "95%",
    label: "Parent Satisfaction",
    shape: "bg-lavender rounded-[46%_54%_57%_43%/56%_44%_56%_44%] sm:translate-y-5",
  },
  {
    value: "10",
    label: "Countries Reached",
    shape: "bg-sky rounded-[52%_48%_42%_58%/46%_58%_42%_54%] sm:rotate-3",
  },
];

const QUALIFICATIONS = [
  "Bachelor's Degree in Early Childhood Education",
  "TEFL Certified English Teacher",
  "TRCN Licensed Teacher",
  "Reading and Literacy Educator",
];

/* Drawn as a stack of books: the last item sits at the bottom and holds up the rest. */
const READING_STACK = [
  {
    title: "Reading comprehension",
    text: "From recognising words to truly understanding stories, ideas and information.",
    spine: "bg-pink sm:ml-6 sm:mr-14",
  },
  {
    title: "Vocabulary",
    text: "Knowing what words mean, so sentences and stories make sense.",
    spine: "bg-card sm:ml-14 sm:mr-4",
  },
  {
    title: "Fluency",
    text: "Reading smoothly and accurately, with expression.",
    spine: "bg-sky sm:ml-3 sm:mr-10",
  },
  {
    title: "Decoding",
    text: "Blending sounds together to read unfamiliar words.",
    spine: "bg-coral sm:ml-10 sm:mr-2",
  },
  {
    title: "Phonics",
    text: "Linking letters to the sounds they make.",
    spine: "bg-cream sm:ml-4 sm:mr-8",
  },
  {
    title: "Strong reading foundations",
    text: "Enjoying books, noticing sounds and getting to know letters.",
    spine: "bg-lavender/70",
  },
];

const PROGRAMMES = [
  {
    tile: "R",
    color: "bg-pink -rotate-6",
    title: "Reading Confidence",
    text: "Encouraging support to help children who avoid reading feel more willing to pick up books on their own.",
  },
  {
    tile: "P",
    color: "bg-sky rotate-3",
    title: "Phonics Foundations",
    text: "Strong, systematic phonics that unlock decoding and set children up for fluent independent reading.",
  },
  {
    tile: "C",
    color: "bg-lavender -rotate-3",
    title: "Reading Comprehension",
    text: "From recognising words to truly understanding stories, ideas and information.",
  },
  {
    tile: "S",
    color: "bg-coral rotate-6",
    title: "Spelling",
    text: "Practical support to help children spell accurately and write with less fear of the page.",
  },
  {
    tile: "W",
    color: "bg-lavender rotate-3",
    title: "Writing",
    text: "Children learn to organise their thoughts and express ideas clearly, in their own voice.",
  },
  {
    tile: "1:1",
    color: "bg-pink -rotate-3",
    title: "One-to-One Online Support",
    text: "Focused, distraction-free sessions with a specialist who knows your child by name.",
  },
];

const READING_CLUBS = [
  {
    name: "Little Literacy Club",
    level: "Early Literacy",
    text: "First letters, sounds and picture books for our youngest learners.",
    image: club1Art,
    imageSmall: club1Small,
    alt: "Three young children exploring big letters and a picture book together",
    pill: "bg-pink",
  },
  {
    name: "Sound & Word Club",
    level: "Emerging Readers",
    text: "Blending sounds together to read and build simple words.",
    image: club2Art,
    imageSmall: club2Small,
    alt: "Three children building the word cat with letter blocks",
    pill: "bg-lavender-soft",
  },
  {
    name: "Independent Readers Club",
    level: "Early Readers",
    text: "Taking the step towards reading simple books on their own.",
    image: club3Art,
    imageSmall: club3Small,
    alt: "Four children side by side on cushions, each reading their own book",
    pill: "bg-sky",
  },
  {
    name: "Reading Explorers Club",
    level: "Developing Readers",
    text: "Reading longer stories with growing fluency and new vocabulary.",
    image: club4Art,
    imageSmall: club4Small,
    alt: "Three children sailing a paper boat across waves made of book pages",
    pill: "bg-coral",
  },
  {
    name: "Fluent Readers Club",
    level: "Fluent and Comprehending Readers",
    text: "Exploring richer books and ideas with deeper understanding.",
    image: club5Art,
    imageSmall: club5Small,
    alt: "Three older children talking about the books they are reading",
    pill: "bg-sky-soft",
  },
];

const CLUB_FACTS = [
  ["Format", "Online classes"],
  ["Group size", "3–4 children"],
  ["Session length", "60 minutes"],
  ["Learning cycle", "Four weeks"],
];

const STEPS = [
  {
    title: "Book a free reading assessment",
    text: "Send us a WhatsApp message with a few details about your child.",
    image: bookStepArt,
    width: 520,
    height: 640,
    halo: "bg-pink-soft",
  },
  {
    title: "We assess your child's current reading ability",
    text: "A free 30-minute assessment tailored to your child's age and learning level.",
    image: assessStepArt,
    width: 520,
    height: 467,
    halo: "bg-sky-soft",
  },
  {
    title: "We recommend the appropriate reading group",
    text: "You receive a clear, personalised learning plan. One-to-one lessons are available too.",
    image: groupStepArt,
    width: 520,
    height: 587,
    halo: "bg-lavender-soft",
  },
  {
    title: "Your child begins learning and developing reading confidence",
    text: "Engaging online lessons, with regular reports to help you follow their progress.",
    image: growStepArt,
    width: 520,
    height: 837,
    halo: "bg-coral-soft",
  },
];

const ASSESSMENT_AREAS = [
  ["Phonics and letter sounds:", "recognition of letters, sounds and sound patterns."],
  [
    "Reading comprehension:",
    "reading ability, understanding of texts, answering questions and comprehension skills.",
  ],
  [
    "Writing:",
    "spelling, sentence construction and general writing ability, depending on your child's level.",
  ],
];

const REASONS = [
  {
    title: "Personalised Learning",
    text: "Every lesson is tailored to your child's age, level and learning style — no generic worksheets.",
    star: "text-pink",
  },
  {
    title: "Qualified Literacy Specialists",
    text: "Lessons led by trained educators with deep expertise in early literacy and reading development.",
    star: "text-lavender",
  },
  {
    title: "Flexible Online Lessons",
    text: "Choose lesson times that fit family life, from anywhere in the world.",
    star: "text-coral",
  },
  {
    title: "Monthly Progress Reports",
    text: "Clear, parent-friendly reports so you always know how your child is growing.",
    star: "text-lavender",
  },
  {
    title: "Evidence-Based Teaching",
    text: "Methods grounded in research — phonics, fluency, comprehension and writing pedagogy.",
    star: "text-coral",
  },
  {
    title: "Child-Centred Learning",
    text: "A warm, encouraging environment where children feel safe to try, struggle and succeed.",
    star: "text-pink",
  },
];

/* Genuine learner stories: keep the owner's wording exactly. */
const STORIES = [
  {
    title: "From hesitant reader to confident learner",
    text: "A young learner who once dreaded reading aloud now volunteers first in class — and asks for harder books.",
    bubble: "bg-pink-soft rounded-bl-md lg:mr-16",
  },
  {
    title: "Building strong reading foundations",
    text: "Through systematic phonics, an early reader moved from sounding out single letters to reading full storybooks independently.",
    bubble: "bg-sky-soft rounded-bl-md lg:ml-10 lg:mr-6",
  },
  {
    title: "Growing confidence through personalised support",
    text: "Weekly one-to-one sessions helped a shy reader rediscover her voice, her curiosity and her love of stories.",
    bubble: "bg-lavender-soft rounded-bl-md lg:ml-20",
  },
];

/* ─────────── Page ─────────── */
function Home() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div
        role="region"
        aria-label="Announcement"
        className="container-px bg-navy py-2.5 text-center text-sm text-cream"
      >
        Now enrolling —{" "}
        <strong className="text-pink">Book a free 30-minute reading assessment today.</strong>
      </div>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="overflow-x-clip">
        <Hero />
        <Impact />
        <About />
        <Approach />
        <Programmes />
        <ReadingClubs />
        <HowItWorks />
        <WhyReita />
        <Stories />
        <FinalInvitation />
      </main>
      <SiteFooter />
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative bg-sky-soft">
      <div className="container-px mx-auto grid max-w-[88rem] items-center gap-8 pt-10 pb-14 sm:pt-14 sm:pb-24 lg:grid-cols-[5fr_6fr] lg:gap-8 lg:pt-12 lg:pb-32">
        <div className="animate-fade-up">
          <p className="font-semibold text-navy">
            Children's Reading Development &amp; Literacy Education
          </p>
          <h1 className="mt-4 text-[2.6rem] leading-[1.08] font-extrabold text-navy sm:text-6xl lg:text-5xl xl:text-[3.35rem] 2xl:text-6xl">
            Helping Children Become{" "}
            <span className="rounded-2xl bg-pink box-decoration-clone px-2.5">
              Confident Readers
            </span>{" "}
            for Life.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-body">
            Specialist online reading and literacy education for children aged 3–14, personalised to
            build strong reading foundations, fluency, comprehension, spelling and confidence.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <BookButton />
            <Link to="/" hash="reading-clubs" className={buttonClass("outline")}>
              Explore Our Reading Clubs
            </Link>
          </div>
        </div>
        <img
          src={heroArt}
          srcSet={`${heroSmallArt} 760w, ${heroArt} 1400w`}
          sizes="(min-width: 1024px) 52vw, 92vw"
          alt="Three children reading on a giant open storybook, with letter blocks, stars and clouds rising from its pages"
          width={1400}
          height={943}
          fetchPriority="high"
          className="h-auto w-full max-w-none lg:w-[calc(100%+3rem)]"
        />
      </div>
      <SectionEdge className="text-background" />
    </section>
  );
}

function Impact() {
  return (
    <section
      aria-labelledby="impact-title"
      className="container-px relative pt-12 pb-24 sm:pt-16 sm:pb-44"
    >
      <h2
        id="impact-title"
        className="text-center text-3xl font-bold text-balance text-navy sm:text-4xl"
      >
        Supporting confident young readers.
      </h2>
      <dl className="mt-10 flex flex-col items-center gap-5 sm:mt-14 sm:flex-row sm:justify-center sm:gap-4 lg:gap-10">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className={`flex w-full max-w-72 flex-col-reverse items-center justify-center px-5 py-9 text-center text-navy sm:aspect-[7/6] sm:py-0 ${stat.shape}`}
          >
            <dt className="mt-1 text-xl leading-tight font-bold">{stat.label}</dt>
            <dd className="font-display text-6xl leading-none font-extrabold md:text-7xl">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
      <SectionEdge shape="hill" className="text-card" />
    </section>
  );
}

function About() {
  return (
    <section id="founder" className="relative bg-card pt-12 pb-24 sm:pt-16 sm:pb-36">
      <div className="container-px mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="relative mx-auto w-full max-w-[26rem]">
          <div className="flex justify-center overflow-hidden rounded-t-full rounded-b-[3rem] bg-lavender px-8 pt-14">
            <img
              src={founderPortrait}
              srcSet={`${founderSmall} 560w, ${founderPortrait} 900w`}
              sizes="(min-width: 640px) 350px, 75vw"
              alt="Rita Onyia, founder of Reita Learning Studio"
              width={900}
              height={1561}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <StarShape className="absolute top-6 left-2 size-14 -rotate-12 text-pink" />
          <StarShape className="absolute top-24 right-0 size-9 rotate-12 text-sky" />
        </div>
        <div>
          <h2 className="text-4xl font-bold text-navy sm:text-5xl">Hello, I'm Rita Onyia.</h2>
          <p className="mt-5 font-display text-2xl leading-snug font-bold text-balance text-navy">
            Welcome to Reita, a warm and encouraging place where children feel safe to try, struggle
            and succeed.
          </p>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-body">
            <p>
              Onyia Ogochukwu Rita, professionally known as Rita Onyia, is a TRCN-licensed teacher,
              reading specialist, and the founder of Reita Learning Studio, an international online
              literacy academy helping children aged 3–14 build strong reading skills and
              confidence.
            </p>
            <p>
              She holds a Bachelor’s Degree in Early Childhood Education from the University of
              Nigeria, Nsukka, and has experience teaching children and adult learners through
              online education.
            </p>
            <p>
              Her work focuses on foundational literacy, phonics, reading fluency, vocabulary,
              spelling, and reading comprehension, using evidence-based and child-centred teaching
              approaches.
            </p>
          </div>
          <ul className="mt-8 flex flex-wrap gap-3">
            {QUALIFICATIONS.map((qualification) => (
              <li
                key={qualification}
                className="flex items-center gap-2 rounded-3xl bg-lavender-soft px-4 py-2.5 text-sm font-semibold text-navy"
              >
                <Check className="size-4 shrink-0" strokeWidth={3} aria-hidden /> {qualification}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <SectionEdge shape="hill" className="text-lavender-soft" />
    </section>
  );
}

function Approach() {
  return (
    <section id="approach" className="relative bg-lavender-soft pt-14 pb-28 sm:pt-16 sm:pb-36">
      <div className="container-px mx-auto grid max-w-7xl gap-6 lg:grid-cols-[5fr_7fr] lg:gap-14">
        <div className="lg:pt-24">
          <SectionHeading title="Confident reading is built from the bottom up.">
            <p>
              Reading is a stack of skills, and each one rests on the skill beneath it. When the
              foundations are strong, everything above them has something to stand on.
            </p>
            <p className="mt-4">
              That is why we start by finding out where your child is now, then build from there.
            </p>
          </SectionHeading>
        </div>
        <div>
          <img
            src={stackArt}
            alt="Two children sharing a book on top of a tall stack of books"
            width={900}
            height={773}
            loading="lazy"
            className="relative z-10 mx-auto -mb-24 h-auto w-72 sm:-mb-32 sm:w-96"
          />
          <div
            aria-hidden
            className="mx-6 h-24 rounded-l-3xl rounded-r-lg border-r-[14px] border-cream bg-navy sm:mr-12 sm:ml-16 sm:h-32"
          />
          <ul>
            {READING_STACK.map((book) => (
              <li
                key={book.title}
                className={`mt-1.5 rounded-l-3xl rounded-r-lg px-6 py-4 text-navy sm:grid sm:grid-cols-[2fr_3fr] sm:items-center sm:gap-5 ${book.spine}`}
              >
                <h3 className="text-xl font-bold">{book.title}</h3>
                <p className="mt-1 leading-snug font-medium sm:mt-0">{book.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <SectionEdge className="text-background" />
    </section>
  );
}

function Programmes() {
  return (
    <section id="programmes" className="relative pt-14 pb-28 sm:pt-20 sm:pb-36">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading title="Programmes designed around the child you know." />
        <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-14">
          {PROGRAMMES.map((programme) => (
            <div key={programme.title}>
              <span
                aria-hidden
                className={`grid size-18 place-items-center rounded-3xl font-display text-4xl leading-none font-extrabold text-navy ${programme.color} ${programme.tile.length > 1 ? "text-3xl" : ""}`}
              >
                {programme.tile}
              </span>
              <h3 className="mt-5 text-2xl font-bold text-navy">{programme.title}</h3>
              <p className="mt-2.5 leading-relaxed text-body">{programme.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-12">
          <BookButton className="w-full sm:w-auto" />
        </div>
      </div>
      <SectionEdge shape="cloud" className="text-pink-soft" />
    </section>
  );
}

function ReadingClubs() {
  return (
    <section
      id="reading-clubs"
      aria-labelledby="reading-clubs-title"
      className="relative bg-pink-soft pt-16 pb-28 sm:pt-24 sm:pb-36"
    >
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
          <SectionHeading id="reading-clubs-title" title="Reita Reading Clubs">
            <p className="font-display text-2xl font-bold text-navy">
              A reading club for every stage.
            </p>
          </SectionHeading>
          <p className="max-w-xl text-lg leading-relaxed text-body">
            Small-group online reading pathways, alongside our existing one-to-one lessons. Children
            are placed according to their reading ability and needs, following an assessment.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-8">
          {READING_CLUBS.map((club, index) => (
            <article
              key={club.name}
              className={`flex flex-col overflow-hidden rounded-[2.25rem] bg-card ${
                index < 2 ? "lg:col-span-3" : "lg:col-span-2"
              } ${index === 4 ? "sm:col-span-2" : ""}`}
            >
              <img
                src={club.image}
                srcSet={`${club.imageSmall} 560w, ${club.image} 1000w`}
                sizes={
                  index < 2
                    ? "(min-width: 1024px) 45vw, (min-width: 640px) 45vw, 90vw"
                    : "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                }
                alt={club.alt}
                width={1000}
                height={750}
                loading="lazy"
                className={`w-full object-cover ${
                  index < 2 ? "aspect-[4/3] lg:aspect-[3/2]" : "aspect-[4/3]"
                } ${index === 4 ? "sm:aspect-[16/9] lg:aspect-[4/3]" : ""}`}
              />
              <div className="flex flex-1 flex-col items-start p-6 sm:p-7">
                <p
                  className={`rounded-full px-3.5 py-1.5 text-sm font-semibold text-navy ${club.pill}`}
                >
                  {club.level}
                </p>
                <h3 className="mt-4 text-2xl font-bold text-navy sm:text-[1.7rem]">{club.name}</h3>
                <p className="mt-2 mb-4 leading-relaxed text-body">{club.text}</p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-auto inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-navy px-5 py-2 font-semibold text-navy transition-colors hover:bg-navy hover:text-cream"
                >
                  Book a free assessment
                  <ArrowRight
                    className="size-5 transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 lg:flex lg:items-center lg:gap-12">
          <h3 className="shrink-0 text-3xl font-bold text-navy">How the clubs work</h3>
          <dl className="mt-6 grid flex-1 grid-cols-2 gap-x-6 gap-y-6 lg:mt-0 lg:grid-cols-4">
            {CLUB_FACTS.map(([term, detail]) => (
              <div key={term} className="border-l-4 border-pink pl-4">
                <dt className="text-sm text-body">{term}</dt>
                <dd className="mt-0.5 font-display text-xl font-bold text-navy">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <SectionEdge shape="cloud" className="text-card" />
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="process" className="relative bg-card pt-16 pb-24 sm:pt-20 sm:pb-36">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          title="A simple path from first hello to lifelong reader."
          className="mx-auto text-center"
        />
        <ol className="relative mt-14 grid gap-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className={`relative flex flex-col items-center text-center ${index % 2 ? "lg:pt-12" : ""}`}
            >
              <span
                className={`relative grid size-52 place-items-center rounded-full ${step.halo}`}
              >
                <img
                  src={step.image}
                  alt=""
                  width={step.width}
                  height={step.height}
                  loading="lazy"
                  className={
                    index === 0
                      ? "size-52 rounded-full object-contain pt-4"
                      : "size-44 object-contain"
                  }
                />
                <span className="absolute -top-1 left-2 grid size-13 place-items-center rounded-full bg-navy font-display text-2xl leading-none font-bold text-cream">
                  {index + 1}
                </span>
              </span>
              {index < STEPS.length - 1 && (
                <svg
                  aria-hidden
                  viewBox="0 0 80 70"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="0.1 13"
                  className={`absolute left-[calc(50%+6.75rem)] hidden w-[calc(100%-11.5rem)] text-lavender lg:block ${
                    index % 2 ? "top-28 -scale-y-100" : "top-20"
                  }`}
                >
                  <path d="M5 8C35 2 50 25 73 58" />
                </svg>
              )}
              <h3 className="mt-6 max-w-72 text-xl font-bold text-balance text-navy">
                {step.title}
              </h3>
              <p className="mt-2 max-w-72 leading-relaxed text-body">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-8 rounded-[2.5rem] bg-coral-soft p-5 sm:p-10 lg:mt-24 lg:grid-cols-2 lg:gap-14 lg:p-14">
          <div>
            <h3 className="text-3xl font-bold text-balance text-navy">
              What the free 30-minute assessment covers
            </h3>
            <p className="mt-4 leading-relaxed text-body">
              Each assessment is tailored to your child's age, learning level and current reading
              ability. It identifies your child's strengths, areas of difficulty and learning needs
              so we can recommend the most appropriate learning support.
            </p>
            <ul className="mt-6 space-y-3.5">
              {ASSESSMENT_AREAS.map(([area, detail]) => (
                <li key={area} className="flex gap-3">
                  <StarShape className="mt-0.5 size-5 shrink-0 text-lavender" />
                  <p className="leading-relaxed text-body">
                    <strong className="text-navy">{area}</strong> {detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="self-center rounded-[2rem] rounded-bl-md bg-card p-5 sm:p-9">
            <h3 className="text-2xl font-bold text-navy">How booking works</h3>
            <p className="mt-3 mb-7 leading-relaxed text-body">
              Complete the WhatsApp message and send it to us. An admin will review your request and
              contact you to agree on a suitable date and time. Your booking is confirmed only once
              we have both agreed. Sending an enquiry does not automatically confirm an appointment.
            </p>
            <BookButton className="w-full sm:w-auto" />
          </div>
        </div>
      </div>
      <SectionEdge className="text-sky-soft" />
    </section>
  );
}

function WhyReita() {
  return (
    <section id="why" className="relative bg-sky-soft pt-14 pb-28 sm:pt-16 sm:pb-36">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <SectionHeading title="Why families choose Reita Learning Studio." />
          <img
            src={onlineArt}
            alt="A girl waving to her teacher during an online reading lesson"
            width={1000}
            height={746}
            loading="lazy"
            className="mx-auto h-auto w-full max-w-lg"
          />
        </div>
        <ul className="mt-12 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason) => (
            <li key={reason.title} className="flex gap-4">
              <StarShape className={`size-8 shrink-0 ${reason.star}`} />
              <div>
                <h3 className="text-xl font-bold text-navy">{reason.title}</h3>
                <p className="mt-1.5 leading-relaxed text-body">{reason.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <SectionEdge shape="hill" className="text-background" />
    </section>
  );
}

function Stories() {
  return (
    <section
      id="stories"
      aria-labelledby="stories-title"
      className="relative pt-14 pb-28 sm:pt-16 sm:pb-40"
    >
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div>
            <SectionHeading
              id="stories-title"
              title="Small wins. Big confidence. Lifelong readers."
            >
              <p>Student success stories from Reita learners.</p>
            </SectionHeading>
            <img
              src={storiesArt}
              alt="A girl proudly reading aloud to her soft toys"
              width={720}
              height={708}
              loading="lazy"
              className="mx-auto mt-8 h-auto w-full max-w-sm"
            />
          </div>
          <div className="space-y-6">
            {STORIES.map((story) => (
              <article key={story.title} className={`rounded-[2.25rem] p-7 sm:p-9 ${story.bubble}`}>
                <h3 className="text-2xl font-bold text-navy">{story.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-body">{story.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
      <SectionEdge shape="hill" className="text-pink" />
    </section>
  );
}

function FinalInvitation() {
  return (
    <section id="cta" className="relative bg-pink pt-16 pb-24 sm:pt-20 sm:pb-36">
      <div className="container-px mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[7fr_6fr] lg:gap-14">
        <div>
          <h2 className="text-4xl font-extrabold text-balance text-navy sm:text-5xl lg:text-6xl">
            Every child deserves the confidence to read.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy">
            Give your child the opportunity to build strong reading skills, greater confidence and a
            lifelong love of reading. Start with a free 30-minute reading assessment today.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <BookButton tone="navy" />
            <a href={EMAIL_URL} className={buttonClass("outline")}>
              <Mail className="size-5 shrink-0" aria-hidden /> Contact Reita
            </a>
          </div>
          <p className="mt-7 max-w-xl leading-relaxed text-navy">
            Sending an enquiry does not automatically confirm an appointment. We will contact you to
            agree on a date and time.
          </p>
          <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1 font-semibold text-navy">
            <span>{WHATSAPP_NUMBER}</span>
            <span>{EMAIL}</span>
          </p>
        </div>
        <img
          src={ctaArt}
          srcSet={`${ctaSmallArt} 640w, ${ctaArt} 1100w`}
          sizes="(min-width: 1024px) 42vw, 85vw"
          alt="A mother and her two children laughing over a storybook in a big armchair"
          width={1100}
          height={999}
          loading="lazy"
          className="mx-auto h-auto w-full max-w-xl"
        />
      </div>
      <SectionEdge className="text-navy" />
    </section>
  );
}
