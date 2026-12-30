import { createFileRoute } from "@tanstack/react-router";
import { DownloadCard } from "@/components/explores/cards";
import { ExploresIntro } from "@/components/explores/page-parts";
import { PageShell } from "@/components/page-shell";
import { library, loadStudio } from "@/lib/explores/content";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/reita-explores/worksheets")({
  loader: () => loadStudio(),
  head: () =>
    pageHead(
      "/reita-explores/worksheets",
      "Free Printable Reading Worksheets | Reita Explores",
      "Download free Reita Explores PDFs: letter sounds, phonics, blending and segmenting, CVC words, vocabulary and reading comprehension.",
    ),
  component: WorksheetsPage,
});

function WorksheetsPage() {
  const { downloads } = library(Route.useLoaderData());
  return (
    <PageShell>
      <ExploresIntro
        title="Worksheets and Learning Packs"
        text="Free to download and print on A4 paper. Answers are at the back where you need them."
      />
      <section aria-label="Downloads" className="container-px mx-auto max-w-7xl py-12 sm:py-16">
        <h2 className="sr-only">All downloads</h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {downloads.map((item) => (
            <li key={item.slug}>
              <DownloadCard item={item} />
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
