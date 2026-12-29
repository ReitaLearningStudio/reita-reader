import type { ReactNode } from "react";
import { Mail } from "lucide-react";
import { BookButton, SectionEdge, buttonClass } from "@/components/brand";
import { PencilBuddy, StarBuddy } from "@/components/doodles";
import { Photo, type PhotoName } from "@/components/photo";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { EMAIL_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

/* Header, footer and closing invitation shared by every main page. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div id="top" className="min-h-dvh bg-background text-foreground">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="overflow-x-clip outline-hidden">
        {children}
        <FinalInvitation />
      </main>
      <SiteFooter />
    </div>
  );
}

const HERO_TINTS = {
  pink: ["bg-pink-soft", "bg-pink"],
  sky: ["bg-sky-soft", "bg-sky"],
  lavender: ["bg-lavender-soft", "bg-lavender"],
  mint: ["bg-mint-soft", "bg-mint"],
  sunshine: ["bg-sunshine-soft", "bg-sunshine"],
} as const;

export function PageHero({
  title,
  text,
  photo,
  alt,
  tint,
  buddy,
  children,
}: {
  title: ReactNode;
  text: string;
  photo: PhotoName;
  alt: string;
  tint: keyof typeof HERO_TINTS;
  buddy: ReactNode;
  children?: ReactNode;
}) {
  const [soft, strong] = HERO_TINTS[tint];
  return (
    <section className={cn("relative", soft)}>
      <div className="container-px mx-auto grid max-w-7xl items-center gap-10 pt-10 pb-20 sm:pb-24 md:grid-cols-2 md:gap-12 lg:gap-20 lg:pt-14 lg:pb-32">
        <div>
          <h1 className="text-[2.5rem] font-extrabold text-balance text-navy sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-body">{text}</p>
          <div className="mt-7 flex flex-col items-start gap-4">
            {children ?? <BookButton className="w-full sm:w-auto" />}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-lg pr-3 pb-3">
          <div
            aria-hidden
            className={cn("absolute inset-0 top-3 left-3 rounded-[3rem] rounded-tl-[7rem]", strong)}
          />
          <Photo
            name={photo}
            alt={alt}
            sizes="(min-width: 1024px) 512px, (min-width: 768px) 45vw, 90vw"
            priority
            className="relative aspect-[4/3] rounded-[3rem] rounded-tl-[7rem]"
          />
          <div className="absolute -bottom-7 left-4 *:size-24 sm:*:size-28">{buddy}</div>
        </div>
      </div>
      <SectionEdge className="text-background" />
    </section>
  );
}

function FinalInvitation() {
  return (
    <section id="cta" className="relative bg-pink">
      <div className="container-px mx-auto grid max-w-7xl items-end gap-x-14 md:grid-cols-[1fr_20rem] lg:grid-cols-[1fr_24rem]">
        <div className="relative self-center pt-16 pb-10 md:pb-28 lg:pt-20">
          <h2 className="text-4xl font-extrabold text-balance text-navy sm:text-5xl">
            Let's find out where your child is, and what comes next.
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-navy">
            Start with a free 30-minute reading assessment. Send us a WhatsApp message and we will
            agree a time with you.
          </p>
          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <BookButton tone="navy" />
            <a href={EMAIL_URL} className={buttonClass("outline")}>
              <Mail className="size-5 shrink-0" aria-hidden /> Contact Reita
            </a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-80 md:max-w-none">
          <Photo
            name="happy-reader"
            alt="A smiling girl in an armchair with an open picture book"
            sizes="(min-width: 1024px) 384px, 320px"
            className="aspect-[5/6] rounded-t-full"
          />
          <StarBuddy className="absolute top-2 -left-5 size-20 -rotate-12" />
          <PencilBuddy className="absolute -right-3 bottom-16 size-24 rotate-6" />
        </div>
      </div>
      <SectionEdge className="text-navy" />
    </section>
  );
}
