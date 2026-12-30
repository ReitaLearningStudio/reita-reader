import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { buttonClass, textLinkClass } from "@/components/brand";
import { PageShell } from "@/components/page-shell";
import type { Area } from "@/lib/explores/areas";

/* Yellow opening shared by every page inside Reita Explores. */
export function ExploresIntro({
  title,
  text,
  area,
  children,
}: {
  title: string;
  text: ReactNode;
  area?: Area;
  children?: ReactNode;
}) {
  return (
    <section className="bg-butter">
      <div className="container-px mx-auto max-w-7xl pt-6 pb-10 sm:pb-14">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-3">
          <Link to="/reita-explores" className={textLinkClass("decoration-navy")}>
            Reita Explores
          </Link>
          {area ? (
            <>
              <span aria-hidden>/</span>
              <Link
                to="/reita-explores/$slug"
                params={{ slug: area.slug }}
                className={textLinkClass("decoration-navy")}
              >
                {area.title}
              </Link>
            </>
          ) : null}
        </nav>
        <h1 className="mt-4 text-4xl text-balance text-navy sm:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-navy">{text}</p>
        {children}
      </div>
    </section>
  );
}

export function ExploresMissing({ title }: { title: string }) {
  return (
    <PageShell>
      <section className="container-px mx-auto max-w-7xl py-20">
        <h1 className="text-4xl text-navy">{title}</h1>
        <Link to="/reita-explores" className={buttonClass("navy", "mt-8")}>
          Go to Reita Explores
        </Link>
      </section>
    </PageShell>
  );
}
