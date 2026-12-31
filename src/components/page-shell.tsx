import type { ReactNode } from "react";
import { BookButton, buttonClass } from "@/components/brand";
import { Photo, type PhotoName } from "@/components/photo";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { EMAIL_URL, TAGLINE } from "@/lib/site";
import { cn } from "@/lib/utils";

type ClosingPhoto = { name: PhotoName; alt: string };

const CLOSING_PHOTO: ClosingPhoto = {
  name: "happy-reader",
  alt: "A smiling girl in an armchair with an open picture book",
};

/* Header, footer and closing invitation shared by every main page. */
export function PageShell({
  children,
  closing = true,
  closingPhoto,
}: {
  children: ReactNode;
  /* The booking invitation; left out where a child is reading or playing. */
  closing?: boolean;
  closingPhoto?: ClosingPhoto;
}) {
  return (
    <div id="top" className="min-h-dvh bg-background text-foreground">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="overflow-x-clip outline-hidden">
        {children}
        {closing ? <FinalInvitation photo={closingPhoto} /> : null}
      </main>
      <SiteFooter />
    </div>
  );
}

/* Opening of every inner page: words on the left, photograph running to the screen edge. */
export function PageHero({
  title,
  text,
  photo,
  alt,
  position,
  children,
}: {
  title: ReactNode;
  text: string;
  photo: PhotoName;
  alt: string;
  position?: string;
  children?: ReactNode;
}) {
  return (
    <section className="grid bg-sky-soft md:grid-cols-2 lg:grid-cols-[11fr_10fr]">
      <div className="bleed-start self-center py-12 md:pr-10 lg:py-20 lg:pr-16">
        <h1 className="text-[2.5rem] text-balance text-navy sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-body">{text}</p>
        <div className="mt-8 flex flex-col items-start gap-4">
          {children ?? <BookButton className="w-full sm:w-auto" />}
        </div>
      </div>
      <div className="relative min-h-72 sm:min-h-96">
        <Photo
          name={photo}
          alt={alt}
          sizes="(min-width: 768px) 50vw, 100vw"
          priority
          className={cn("absolute inset-0 h-full", position)}
        />
      </div>
    </section>
  );
}

function FinalInvitation({ photo = CLOSING_PHOTO }: { photo?: ClosingPhoto }) {
  return (
    <section id="cta" className="grid bg-sky md:grid-cols-[3fr_2fr]">
      <div className="bleed-start self-center py-16 md:py-24 md:pr-12 lg:py-28">
        <h2 className="max-w-2xl text-4xl text-balance text-navy sm:text-5xl lg:text-6xl">
          {TAGLINE}
        </h2>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-navy">
          Start with a free 30-minute reading assessment. Enquire on WhatsApp; our team will agree a
          time with you.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
          <BookButton />
          <a href={EMAIL_URL} className={buttonClass("outline")}>
            Contact Reita
          </a>
        </div>
      </div>
      <div className="relative min-h-80">
        <Photo
          name={photo.name}
          alt={photo.alt}
          sizes="(min-width: 768px) 40vw, 100vw"
          className="absolute inset-0 h-full object-[50%_20%]"
        />
      </div>
    </section>
  );
}
