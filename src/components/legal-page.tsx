import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

type LegalPageProps = {
  title: string;
  summary: string;
  children: ReactNode;
};

/* Shared layout for the approved legal documents. */
export function LegalPage({ title, summary, children }: LegalPageProps) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <SiteHeader />

      <main
        id="main-content"
        tabIndex={-1}
        className="container-px mx-auto max-w-4xl py-14 sm:py-20"
      >
        <Link
          to="/"
          className="mb-8 inline-flex min-h-11 items-center gap-2 font-semibold text-navy underline-offset-4 hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden /> Back to homepage
        </Link>
        <div className="rounded-[2.5rem] bg-lavender-soft p-7 sm:p-10">
          <p className="font-semibold text-navy">Reita Learning Studio</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-navy sm:text-5xl">{title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-body">{summary}</p>
          <p className="mt-4 text-sm font-semibold text-body">Last updated: 29 December 2026</p>
        </div>
        <div className="mt-12 space-y-10">{children}</div>
      </main>

      <SiteFooter />
    </div>
  );
}

type LegalSectionProps = {
  title: string;
  children: ReactNode;
};

export function LegalSection({ title, children }: LegalSectionProps) {
  return (
    <section>
      <h2 className="font-display text-2xl font-bold text-navy">{title}</h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-body">{children}</div>
    </section>
  );
}
