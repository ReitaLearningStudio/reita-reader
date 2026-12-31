import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { buttonClass, textLinkClass } from "@/components/brand";
import { PageShell } from "@/components/page-shell";
import { cn } from "@/lib/utils";

const TABS = [
  { to: "/learning-hub", label: "Learning Hub", exact: true },
  { to: "/learning-hub/stories", label: "Stories Library", exact: false },
  { to: "/learning-hub/games", label: "Reading Games", exact: false },
] as const;

/* The bar on every Learning Hub page: the two sections, and the way back to the main site. */
export function HubBar() {
  return (
    <div className="border-b border-rule bg-card">
      <div className="container-px mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6">
        <nav aria-label="Learning Hub" className="flex gap-x-5 sm:gap-x-8">
          {TABS.map((tab) => (
            <Link
              key={tab.to}
              to={tab.to}
              activeOptions={{ exact: tab.exact }}
              className="inline-flex min-h-12 items-center border-b-3 border-transparent pt-0.5 text-sm font-semibold whitespace-nowrap text-navy hover:border-sky data-[status=active]:border-butter sm:text-base"
            >
              {tab.label}
            </Link>
          ))}
        </nav>
        <Link to="/" className={textLinkClass("hidden gap-2 text-sm sm:inline-flex")}>
          <ArrowLeft className="size-4" aria-hidden />
          Main website
        </Link>
      </div>
    </div>
  );
}

/* Opening of the Learning Hub landing pages. */
export function HubIntro({
  title,
  text,
  children,
  className,
}: {
  title: string;
  text: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("bg-sky-soft", className)}>
      <div className="container-px mx-auto max-w-7xl py-10 sm:py-16">
        <h1 className="max-w-3xl text-4xl text-balance text-navy sm:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-navy sm:text-xl">{text}</p>
        {children}
      </div>
    </section>
  );
}

export function HubMissing({ title, back }: { title: string; back: "stories" | "games" }) {
  return (
    <PageShell closing={false}>
      <HubBar />
      <section className="container-px mx-auto max-w-7xl py-20">
        <h1 className="text-4xl text-navy">{title}</h1>
        <Link to={`/learning-hub/${back}`} className={buttonClass("navy", "mt-8")}>
          {back === "stories" ? "Go to the Stories Library" : "Go to Reading Games"}
        </Link>
      </section>
    </PageShell>
  );
}
