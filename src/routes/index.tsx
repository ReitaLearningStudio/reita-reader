import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  GraduationCap,
  Sparkles,
  Globe2,
  Heart,
  Users,
  Calendar,
  FileText,
  ShieldCheck,
  Compass,
  ArrowRight,
  Star,
  CheckCircle2,
  Mail,
  MessageCircle,
  Instagram,
  Linkedin,
  Menu,
  X,
  Quote,
} from "lucide-react";
import heroSmallAsset from "@/assets/hero-readers-768.webp";
import heroAsset from "@/assets/hero-readers-1536.webp";
import founderSmallAsset from "@/assets/founder-640.webp";
import founderAsset from "@/assets/founder-1122.webp";
import logoAsset from "@/assets/logo-256.webp";
import littleLiteracyClubImage from "@/assets/club-little-literacy.webp";
import soundWordClubImage from "@/assets/club-sound-word.webp";
import independentReadersClubImage from "@/assets/club-independent-readers.webp";
import readingExplorersClubImage from "@/assets/club-reading-explorers.webp";
import fluentReadersClubImage from "@/assets/club-fluent-readers.webp";

const SITE_URL = "https://reitalearningstudio.com";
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
      { property: "og:image:alt", content: "Two children reading books together" },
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

/* ─────────── Contact details ─────────── */
const EMAIL = "ReitaLearningStudio@gmail.com";
const WHATSAPP_NUMBER = "+234 704 5928 232";
const WHATSAPP_DIGITS = "2347045928232";
const WHATSAPP_MSG = encodeURIComponent(
  [
    "Hello, Reita Learning Studio!",
    "",
    "I am interested in booking a free 30-minute reading assessment for my child.",
    "",
    "Please find my details below:",
    "",
    "1. Parent's Name:",
    "2. Child's Age:",
    "3. Areas where my child needs help:",
    "4. Preferred date and time for the assessment:",
    "",
    "I look forward to hearing from you. Thank you!",
  ].join("\n"),
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_DIGITS}?text=${WHATSAPP_MSG}`;
const EMAIL_URL = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Free Reading Assessment Request",
)}&body=${encodeURIComponent(
  "Hello Reita Learning Studio,\n\nI'd like to request a free 30-minute reading assessment for my child.\n\nChild's age:\nPreferred days/times:\nAny notes:\n\nThank you!",
)}`;

const READING_CLUBS = [
  {
    name: "Little Literacy Club",
    level: "Early Literacy",
    image: littleLiteracyClubImage,
    alt: "Three young children exploring letters and a picture book together",
  },
  {
    name: "Sound & Word Club",
    level: "Emerging Readers",
    image: soundWordClubImage,
    alt: "Three children using letter cards and tiles to build simple words",
  },
  {
    name: "Independent Readers Club",
    level: "Early Readers",
    image: independentReadersClubImage,
    alt: "Four early readers sitting together and each reading their own book",
  },
  {
    name: "Reading Explorers Club",
    level: "Developing Readers",
    image: readingExplorersClubImage,
    alt: "A developing reader thinking about a chapter book",
  },
  {
    name: "Fluent Readers Club",
    level: "Fluent and Comprehending Readers",
    image: fluentReadersClubImage,
    alt: "A fluent reader making notes while reading a chapter book",
  },
];

/* ─────────── Page ─────────── */
function Home() {
  const [navOpen, setNavOpen] = useState(false);

  const nav = [
    { href: "#programmes", label: "Programmes" },
    { href: "#why", label: "Why Reita" },
    { href: "#process", label: "How it Works" },
    { href: "#founder", label: "Founder" },
    { href: "#stories", label: "Stories" },
  ];

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      {/* Announcement */}
      <div
        role="region"
        aria-label="Announcement"
        className="bg-forest-deep text-cream text-center text-sm py-2.5 container-px"
      >
        <span className="opacity-90">Now enrolling — </span>
        <strong className="text-gold">Book a free 30-minute reading assessment today.</strong>
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
        <div className="container-px max-w-7xl mx-auto flex h-18 items-center justify-between gap-4 py-3">
          <a
            href="#top"
            aria-label="Reita Learning Studio — back to top"
            className="flex min-h-11 shrink-0 items-center gap-2.5 rounded-lg"
          >
            <img
              src={logoAsset}
              alt=""
              className="h-14 w-14"
              width={256}
              height={256}
              decoding="async"
            />
            <span className="hidden font-display text-base font-bold leading-tight text-forest-deep sm:block">
              Reita Learning
              <br />
              Studio
            </span>
          </a>
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium"
          >
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="inline-flex min-h-11 items-center rounded-md px-1 text-foreground/75 hover:text-forest transition-colors"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex min-h-11 items-center gap-2 bg-forest text-cream px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-forest/90 transition"
          >
            Book Free Assessment <ArrowRight className="w-4 h-4" />
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border lg:hidden"
            aria-label={navOpen ? "Close menu" : "Open menu"}
            aria-expanded={navOpen}
            aria-controls="mobile-navigation"
            onClick={() => setNavOpen((v) => !v)}
          >
            {navOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {navOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-border bg-background container-px py-4 flex flex-col gap-1"
          >
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setNavOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 py-2.5 text-foreground/80"
              >
                {n.label}
              </a>
            ))}

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setNavOpen(false)}
              className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream"
            >
              Book Free Assessment <ArrowRight className="w-4 h-4" />
            </a>
          </nav>
        )}
      </header>

      <main id="main-content" tabIndex={-1}>
        {/* Hero */}
        <section id="top" className="relative overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-linear-to-br from-forest-soft via-background to-gold-soft"
          />
          <div
            aria-hidden
            className="absolute -top-32 -right-32 w-[40rem] h-[40rem] rounded-full bg-gold/20 blur-3xl -z-10"
          />
          <div className="container-px max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center py-12 sm:py-16 lg:py-24">
            <div className="animate-fade-up">
              <span className="inline-flex items-center gap-2 bg-background border border-border px-4 py-1.5 rounded-full text-xs font-semibold text-forest-deep shadow-soft">
                <Sparkles className="w-3.5 h-3.5 text-gold-deep" /> Children's Reading Development
                &amp; Literacy Education
              </span>
              <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-[4rem] font-bold text-forest-deep leading-[1.02]">
                Helping Children Become{" "}
                <span className="italic text-forest">Confident Readers</span> for Life.
              </h1>
              <p className="mt-6 text-lg text-foreground/75 max-w-xl leading-relaxed">
                Specialist online reading and literacy education for children aged 3–14. Through
                personalised instruction, we help children develop strong reading foundations,
                fluency, comprehension, spelling and confidence.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-forest text-cream px-7 py-4 rounded-full text-center font-semibold shadow-elegant hover:bg-forest/90 transition sm:w-auto"
                >
                  <MessageCircle className="w-4 h-4" /> Book a Free Reading Assessment
                </a>
                <a
                  href={EMAIL_URL}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-background border-2 border-forest/15 text-forest-deep px-7 py-4 rounded-full text-center font-semibold hover:border-forest transition sm:w-auto"
                >
                  <Mail className="w-4 h-4" /> Email Us
                </a>
              </div>
              <p className="mt-6 font-display italic text-forest text-lg">
                Let's build confident readers together.
              </p>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-linear-to-br from-gold/30 to-forest/20 rounded-[2.5rem] blur-2xl -z-10" />
              <div className="relative rounded-[2rem] overflow-hidden shadow-elegant border-8 border-background">
                <img
                  src={heroAsset}
                  srcSet={`${heroSmallAsset} 768w, ${heroAsset} 1536w`}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  alt="Two smiling children reading books together in a warm classroom"
                  className="aspect-[3/2] w-full object-cover"
                  width={1536}
                  height={1024}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
              <div className="absolute -bottom-6 -left-4 sm:-left-8 bg-background rounded-2xl shadow-elegant px-5 py-4 flex items-center gap-3 border border-border max-w-[260px] animate-float">
                <div className="grid place-items-center w-11 h-11 rounded-xl bg-gold-soft text-forest-deep">
                  <Star className="w-5 h-5 fill-gold-deep text-gold-deep" />
                </div>
                <div>
                  <div className="text-sm font-bold text-forest-deep">95% Parent Satisfaction</div>
                  <div className="text-xs text-muted-foreground">10 Countries Reached</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust bar */}
        <section className="border-y border-border bg-forest-soft/40">
          <div className="container-px max-w-7xl mx-auto py-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {[
              { Icon: GraduationCap, label: "Qualified Educators" },
              { Icon: Sparkles, label: "1,000+ Lessons Delivered" },
              { Icon: Heart, label: "95% Parent Satisfaction" },
              { Icon: Globe2, label: "10 Countries Reached" },
            ].map(({ Icon, label }) => (
              <div key={label} className="flex min-w-0 items-center gap-3">
                <span className="grid place-items-center w-10 h-10 rounded-xl bg-background text-forest shrink-0 shadow-soft">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="min-w-0 text-sm font-semibold leading-snug text-forest-deep">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Impact */}
        <section className="container-px max-w-7xl mx-auto py-16 sm:py-20 lg:py-24">
          <div className="max-w-2xl mb-10 sm:mb-14">
            <p className="text-sm font-semibold tracking-widest uppercase text-gold-deep">
              Our Impact
            </p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-forest-deep">
              Supporting confident young readers.
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              { n: 95, suf: "%", label: "Parent Satisfaction" },
              { n: 1000, suf: "+", label: "Lessons Delivered" },
              { n: 10, suf: "", label: "Countries Reached" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-3xl bg-card border border-border p-6 sm:p-8 hover:shadow-elegant transition group"
              >
                <div className="font-display text-6xl font-bold text-forest-deep group-hover:text-forest transition">
                  {s.n.toLocaleString("en-US")}
                  {s.suf}
                </div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why */}
        <section id="why" className="bg-forest-soft/30 py-16 sm:py-20 lg:py-24">
          <div className="container-px max-w-7xl mx-auto">
            <div className="max-w-2xl mb-10 sm:mb-14">
              <p className="text-sm font-semibold tracking-widest uppercase text-gold-deep">
                Why Reita
              </p>
              <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-forest-deep">
                Why families choose Reita Learning Studio.
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  Icon: Users,
                  t: "Personalised Learning",
                  d: "Every lesson is tailored to your child's age, level and learning style — no generic worksheets.",
                },
                {
                  Icon: GraduationCap,
                  t: "Qualified Literacy Specialists",
                  d: "Lessons led by trained educators with deep expertise in early literacy and reading development.",
                },
                {
                  Icon: Calendar,
                  t: "Flexible Online Lessons",
                  d: "Choose lesson times that fit family life, from anywhere in the world.",
                },
                {
                  Icon: FileText,
                  t: "Monthly Progress Reports",
                  d: "Clear, parent-friendly reports so you always know how your child is growing.",
                },
                {
                  Icon: ShieldCheck,
                  t: "Evidence-Based Teaching",
                  d: "Methods grounded in research — phonics, fluency, comprehension and writing pedagogy.",
                },
                {
                  Icon: Heart,
                  t: "Child-Centred Learning",
                  d: "A warm, encouraging environment where children feel safe to try, struggle and succeed.",
                },
              ].map(({ Icon, t, d }) => (
                <div
                  key={t}
                  className="bg-card rounded-3xl p-6 sm:p-8 border border-border hover:shadow-elegant hover:-translate-y-1 transition duration-300"
                >
                  <span className="grid place-items-center w-12 h-12 rounded-2xl bg-gold-soft text-forest-deep mb-5">
                    <Icon className="w-6 h-6" />
                  </span>
                  <h3 className="text-xl font-bold text-forest-deep">{t}</h3>
                  <p className="mt-2 text-foreground/70 leading-relaxed">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Programmes */}
        <section id="programmes" className="container-px max-w-7xl mx-auto py-16 sm:py-20 lg:py-24">
          <div className="max-w-2xl mb-10 sm:mb-14">
            <p className="text-sm font-semibold tracking-widest uppercase text-gold-deep">
              Our Programmes
            </p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-forest-deep">
              Programmes designed around the child you know.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                t: "Reading Confidence",
                d: "Encouraging support to help children who avoid reading feel more willing to pick up books on their own.",
              },
              {
                t: "Phonics Foundations",
                d: "Strong, systematic phonics that unlock decoding and set children up for fluent independent reading.",
              },
              {
                t: "Reading Comprehension",
                d: "From recognising words to truly understanding stories, ideas and information.",
              },
              {
                t: "Spelling",
                d: "Practical support to help children spell accurately and write with less fear of the page.",
              },
              {
                t: "Writing",
                d: "Children learn to organise their thoughts and express ideas clearly, in their own voice.",
              },
              {
                t: "One-to-One Online Support",
                d: "Focused, distraction-free sessions with a specialist who knows your child by name.",
              },
            ].map((p, i) => (
              <div
                key={p.t}
                className="group relative rounded-3xl border border-border bg-card p-6 sm:p-8 overflow-hidden hover:border-forest/30 transition"
              >
                <div
                  aria-hidden
                  className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-gold/10 group-hover:bg-gold/25 transition"
                />
                <div className="relative">
                  <div className="text-xs font-semibold text-gold-deep tracking-widest">
                    PROGRAMME 0{i + 1}
                  </div>
                  <h3 className="mt-3 text-2xl font-bold text-forest-deep">{p.t}</h3>
                  <p className="mt-3 text-foreground/70 leading-relaxed">{p.d}</p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-11 items-center gap-1.5 py-2 text-sm font-semibold text-forest hover:text-forest-deep"
                  >
                    Book a free assessment <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Reita Reading Clubs */}
        <section
          id="reading-clubs"
          aria-labelledby="reading-clubs-title"
          className="bg-forest-soft/30 py-16 sm:py-20 lg:py-24"
        >
          <div className="container-px mx-auto max-w-7xl">
            <div className="mb-10 max-w-2xl sm:mb-12">
              <p className="text-sm font-semibold uppercase tracking-widest text-gold-deep">
                Reita Reading Clubs
              </p>
              <h2
                id="reading-clubs-title"
                className="mt-3 text-4xl font-bold text-forest-deep sm:text-5xl"
              >
                A reading club for every stage.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-foreground/75">
                Small-group online reading pathways, alongside our existing one-to-one lessons.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
              {READING_CLUBS.map((club, index) => (
                <article
                  key={club.name}
                  className={`overflow-hidden rounded-3xl border border-border bg-card shadow-soft lg:col-span-2 ${
                    index === 3 ? "lg:col-start-2" : ""
                  } ${
                    index === 4
                      ? "sm:col-span-2 sm:mx-auto sm:max-w-[26rem] lg:col-start-4 lg:max-w-none"
                      : ""
                  }`}
                >
                  <img
                    src={club.image}
                    alt={club.alt}
                    width={960}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="p-5 sm:p-6">
                    <h3 className="text-xl font-bold text-forest-deep">{club.name}</h3>
                    <p className="mt-2 text-sm font-semibold text-gold-deep">{club.level}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 rounded-3xl border border-border bg-background p-6 sm:p-8">
              <h3 className="text-2xl font-bold text-forest-deep">How the clubs work</h3>
              <dl className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[
                  ["Format", "Online classes"],
                  ["Group size", "3–4 children"],
                  ["Session length", "60 minutes"],
                  ["Learning cycle", "Four weeks"],
                ].map(([term, detail]) => (
                  <div key={term} className="rounded-2xl bg-gold-soft/45 p-4">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {term}
                    </dt>
                    <dd className="mt-1.5 font-display text-lg font-bold text-forest-deep">
                      {detail}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 flex items-start gap-3 border-t border-border pt-6 text-sm leading-relaxed text-foreground/70">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                <span>
                  <strong className="text-forest-deep">Reading placement:</strong> children are
                  placed according to their reading assessment and current reading ability.
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* Stories */}
        <section
          id="stories"
          className="bg-forest-deep text-cream py-16 sm:py-20 lg:py-24 relative overflow-hidden"
        >
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,oklch(0.78_0.13_78/.18),transparent_60%)]"
          />
          <div className="container-px max-w-7xl mx-auto relative">
            <div className="max-w-2xl mb-10 sm:mb-14">
              <p className="text-sm font-semibold tracking-widest uppercase text-gold">
                Student Success Stories
              </p>
              <h2 className="mt-3 text-4xl sm:text-5xl font-bold">
                Small wins. Big confidence. Lifelong readers.
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                {
                  h: "From hesitant reader to confident learner",
                  d: "A young learner who once dreaded reading aloud now volunteers first in class — and asks for harder books.",
                },
                {
                  h: "Building strong reading foundations",
                  d: "Through systematic phonics, an early reader moved from sounding out single letters to reading full storybooks independently.",
                },
                {
                  h: "Growing confidence through personalised support",
                  d: "Weekly one-to-one sessions helped a shy reader rediscover her voice, her curiosity and her love of stories.",
                },
              ].map((s) => (
                <div
                  key={s.h}
                  className="rounded-3xl bg-cream/5 border border-cream/10 p-6 sm:p-8 backdrop-blur-sm"
                >
                  <Quote className="w-8 h-8 text-gold mb-4" />
                  <h3 className="text-xl font-bold">{s.h}</h3>
                  <p className="mt-3 text-cream/80 leading-relaxed text-sm">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Founder */}
        <section id="founder" className="container-px max-w-7xl mx-auto py-16 sm:py-20 lg:py-24">
          <div className="grid lg:grid-cols-[5fr_7fr] gap-12 lg:gap-16 items-center">
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-4 bg-linear-to-br from-gold/30 to-forest/15 rounded-[2.5rem] blur-2xl -z-10"
              />
              <div className="relative rounded-[2rem] overflow-hidden shadow-elegant border-8 border-background">
                <img
                  src={founderAsset}
                  srcSet={`${founderSmallAsset} 640w, ${founderAsset} 1122w`}
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  alt="Rita Onyia, founder of Reita Learning Studio"
                  className="aspect-[4/5] w-full object-cover"
                  width={1122}
                  height={1402}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold tracking-widest uppercase text-gold-deep">
                Meet the Founder
              </p>
              <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-forest-deep">
                Hello, I'm <span className="italic">Rita Onyia</span>.
              </h2>
              <div className="mt-6 space-y-4 text-foreground/75 leading-relaxed text-lg">
                <p>
                  Onyia Ogochukwu Rita, professionally known as Rita Onyia, is a TRCN-licensed
                  teacher, reading specialist, and the founder of Reita Learning Studio, an
                  international online literacy academy helping children aged 3–14 build strong
                  reading skills and confidence.
                </p>

                <p>
                  She holds a Bachelor’s Degree in Early Childhood Education from the University of
                  Nigeria, Nsukka, and has experience teaching children and adult learners through
                  online education.
                </p>

                <p>
                  Her work focuses on foundational literacy, phonics, reading fluency, vocabulary,
                  spelling, and reading comprehension, using evidence-based and child-centred
                  teaching approaches.
                </p>
              </div>
              <div className="mt-8 grid sm:grid-cols-2 gap-3">
                {[
                  "Bachelor's Degree in Early Childhood Education",
                  "TEFL Certified English Teacher",
                  "TRCN Licensed Teacher",
                  "Reading and Literacy Educator",
                ].map((q) => (
                  <div
                    key={q}
                    className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4"
                  >
                    <CheckCircle2 className="w-5 h-5 text-gold-deep shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-forest-deep">{q}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 bg-forest text-cream px-6 py-3 rounded-full text-center text-sm font-semibold hover:bg-forest/90 transition sm:w-auto"
                >
                  <MessageCircle className="w-4 h-4" /> Book a Free Assessment with Rita
                </a>
                <a
                  href={EMAIL_URL}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 border-2 border-forest/15 text-forest-deep px-6 py-3 rounded-full text-center text-sm font-semibold hover:border-forest transition sm:w-auto"
                >
                  <Mail className="w-4 h-4" /> Email Rita
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="bg-gold-soft/40 py-16 sm:py-20 lg:py-24">
          <div className="container-px max-w-7xl mx-auto">
            <div className="max-w-2xl mb-10 sm:mb-14">
              <p className="text-sm font-semibold tracking-widest uppercase text-gold-deep">
                How It Works
              </p>
              <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-forest-deep">
                A simple path from first hello to lifelong reader.
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  Icon: Calendar,
                  t: "Book a Free Reading Assessment",
                  d: "A free 30-minute assessment tailored to your child's age, learning level and current reading ability.",
                },
                {
                  Icon: Compass,
                  t: "Receive a Personalised Learning Plan",
                  d: "A clear plan tailored to your child's age, level and learning style.",
                },
                {
                  Icon: Sparkles,
                  t: "Attend Engaging Online Lessons",
                  d: "Warm, focused one-to-one sessions at times that fit your family.",
                },
                {
                  Icon: Sparkles,
                  t: "Celebrate Your Child's Progress",
                  d: "Regular reports to help you follow your child's confidence, fluency and enjoyment of reading.",
                },
              ].map((s, i) => (
                <div
                  key={s.t}
                  className="relative rounded-3xl bg-background border border-border p-6 sm:p-7 hover:shadow-elegant transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid place-items-center w-12 h-12 rounded-2xl bg-forest text-cream">
                      <s.Icon className="w-5 h-5" />
                    </span>
                    <span className="font-display text-5xl font-bold text-gold-deep">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-forest-deep">{s.t}</h3>
                  <p className="mt-2 text-sm text-foreground/70 leading-relaxed">{s.d}</p>
                </div>
              ))}
            </div>

            {/* Assessment details */}
            <div className="mt-8 rounded-3xl border border-border bg-background p-7 sm:p-8">
              <div className="grid gap-8 lg:grid-cols-2">
                <div>
                  <h3 className="font-display text-2xl font-bold text-forest-deep">
                    What the free 30-minute assessment covers
                  </h3>
                  <p className="mt-4 leading-relaxed text-foreground/70">
                    Each assessment is tailored to your child's age, learning level and current
                    reading ability. It identifies your child's strengths, areas of difficulty and
                    learning needs so we can recommend the most appropriate learning support.
                  </p>
                </div>
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                    <p className="text-sm leading-relaxed text-foreground/70">
                      <strong className="text-forest-deep">Phonics and letter sounds:</strong>{" "}
                      recognition of letters, sounds and sound patterns.
                    </p>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                    <p className="text-sm leading-relaxed text-foreground/70">
                      <strong className="text-forest-deep">Reading comprehension:</strong> reading
                      ability, understanding of texts, answering questions and comprehension skills.
                    </p>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                    <p className="text-sm leading-relaxed text-foreground/70">
                      <strong className="text-forest-deep">Writing:</strong> spelling, sentence
                      construction and general writing ability, depending on your child's level.
                    </p>
                  </li>
                </ul>
              </div>
              <p className="mt-7 border-t border-border pt-6 text-sm leading-relaxed text-foreground/70">
                <strong className="text-forest-deep">How booking works:</strong> complete the
                WhatsApp message and send it to us. An admin will review your request and contact
                you to agree on a suitable date and time. Your booking is confirmed only once we
                have both agreed. Sending an enquiry does not automatically confirm an appointment.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="cta" className="container-px max-w-7xl mx-auto py-16 sm:py-20 lg:py-24">
          <div className="relative rounded-[2.5rem] overflow-hidden bg-forest-deep text-cream p-6 sm:p-12 lg:p-24 text-center shadow-elegant">
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,oklch(0.78_0.13_78/.25),transparent_55%)]"
            />
            <div className="relative max-w-3xl mx-auto">
              <Sparkles className="w-10 h-10 text-gold mx-auto" />
              <h2 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05]">
                Every child deserves the confidence to read.
              </h2>
              <p className="mt-6 text-cream/80 text-lg leading-relaxed">
                Give your child the opportunity to build strong reading skills, greater confidence
                and a lifelong love of reading. Start with a free 30-minute reading assessment
                today.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:justify-center">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-gold text-forest-deep px-8 py-4 rounded-full text-center font-bold shadow-elegant hover:bg-gold/90 transition sm:w-auto"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp to Book
                </a>
                <a
                  href={EMAIL_URL}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-transparent border-2 border-cream/40 text-cream px-8 py-4 rounded-full text-center font-bold hover:bg-cream hover:text-forest-deep transition sm:w-auto"
                >
                  <Mail className="w-4 h-4" /> Email to Book
                </a>
              </div>
              <p className="mt-6 text-sm text-cream/80">
                Sending an enquiry does not automatically confirm an appointment. We will contact
                you to agree on a date and time.
              </p>
              <p className="mt-3 text-sm text-cream/70">
                {WHATSAPP_NUMBER} &nbsp;•&nbsp; {EMAIL}
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-forest-deep text-cream/85 pt-14 pb-10 sm:pt-20">
        <div className="container-px max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2 max-w-sm">
            <div className="flex items-center gap-2.5">
              <img
                src={logoAsset}
                alt="Reita Learning Studio"
                className="h-14 w-14"
                width={256}
                height={256}
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="mt-5 font-display italic text-gold text-lg">
              Let's build confident readers together.
            </p>
            <p className="mt-3 text-sm text-cream/70 leading-relaxed">
              Children's reading development and literacy education, taught online for ages 3–14 to
              help children become confident, capable lifelong readers.
            </p>
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-cream mb-4">Explore</h2>
            <ul className="space-y-2.5 text-sm">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="inline-flex min-h-11 items-center hover:text-gold transition"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-cream mb-4">Contact</h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={EMAIL_URL}
                  className="flex min-h-11 items-center gap-2 hover:text-gold transition break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" /> {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-2 hover:text-gold transition"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp {WHATSAPP_NUMBER}
                </a>
              </li>
            </ul>
            <div className="mt-5 flex gap-3">
              <a
                href="https://www.instagram.com/reitalearningstudio"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid h-11 w-11 place-items-center rounded-xl border border-cream/15 hover:bg-gold hover:text-forest-deep hover:border-gold transition"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/onyia-rita-305927278"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid h-11 w-11 place-items-center rounded-xl border border-cream/15 hover:bg-gold hover:text-forest-deep hover:border-gold transition"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://www.tiktok.com/@reitalearningstudi"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="grid h-11 w-11 place-items-center rounded-xl border border-cream/15 hover:bg-gold hover:text-forest-deep hover:border-gold transition"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-5 h-5">
                  <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.68c.27 0 .53.04.77.12V9.66a5.7 5.7 0 0 0-.77-.05 5.73 5.73 0 1 0 5.73 5.73V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.28 4.28 0 0 1-3.29-1.48Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="container-px max-w-7xl mx-auto mt-16 pt-8 border-t border-cream/10 flex flex-col sm:flex-row gap-4 justify-between text-xs text-cream/60">
          <p>© 2026 Reita Learning Studio. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6">
            <Link
              to="/privacy"
              className="inline-flex min-h-11 items-center hover:text-gold transition"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="inline-flex min-h-11 items-center hover:text-gold transition"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
