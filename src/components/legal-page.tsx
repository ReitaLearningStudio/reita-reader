import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

type LegalPageProps = {
  title: string;
  summary: string;
  children: ReactNode;
};

/* Shared layout for the owner's draft legal documents. */
export function LegalPage({ title, summary, children }: LegalPageProps) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div role="region" aria-label="Draft notice" className="border-b border-border bg-gold-soft">
        <p className="container-px mx-auto max-w-4xl py-3 text-center text-sm font-semibold text-forest-deep">
          Draft for owner review — not approved or published as final.
        </p>
      </div>

      <header className="border-b border-border bg-background">
        <div className="container-px mx-auto flex max-w-4xl items-center justify-between gap-4 py-6">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center font-display text-xl font-bold text-forest-deep"
          >
            Reita <span className="text-forest">Learning Studio</span>
          </Link>
          <Link
            to="/"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest hover:text-forest-deep"
          >
            <ArrowLeft className="h-4 w-4" /> Back to homepage
          </Link>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="container-px mx-auto max-w-4xl py-14 sm:py-20"
      >
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold-deep">
            Reita Learning Studio
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold text-forest-deep sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-foreground/75">{summary}</p>
        </div>
        <div className="mt-12 space-y-10">{children}</div>
      </main>

      <footer className="border-t border-border bg-forest-soft/30">
        <div className="container-px mx-auto flex max-w-4xl flex-col gap-4 py-8 text-sm text-foreground/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Reita Learning Studio. Draft document for review.</p>
          <div className="flex flex-wrap gap-x-5 font-semibold text-forest">
            <Link
              to="/privacy"
              className="inline-flex min-h-11 items-center hover:text-forest-deep"
            >
              Privacy Policy
            </Link>
            <Link to="/terms" className="inline-flex min-h-11 items-center hover:text-forest-deep">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </footer>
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
      <h2 className="font-display text-2xl font-bold text-forest-deep">{title}</h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-foreground/75">{children}</div>
    </section>
  );
}
