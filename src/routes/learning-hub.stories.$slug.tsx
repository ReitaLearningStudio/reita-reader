import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { buttonClass, textLinkClass } from "@/components/brand";
import { QuestionPlayer } from "@/components/explores/question-player";
import { BookCard, BookCover } from "@/components/learning/book-cover";
import { HubBar, HubMissing } from "@/components/learning/hub-parts";
import { StoryText } from "@/components/learning/story-text";
import { PageShell } from "@/components/page-shell";
import { BOOKS, STORY_LEVELS, openBook } from "@/lib/learning/books";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/learning-hub/stories/$slug")({
  loader: async ({ params }) => {
    const book = await openBook(params.slug);
    if (!book) throw notFound();
    return book;
  },
  head: ({ loaderData, params }) =>
    pageHead(
      `/learning-hub/stories/${params.slug}`,
      `${loaderData?.title ?? "Story not found"} | Reita Stories Library`,
      loaderData
        ? `${loaderData.text} A free Level ${loaderData.level} story to read online, with questions.`
        : "This story could not be found in the Reita Stories Library.",
    ),
  component: StoryPage,
  notFoundComponent: () => <HubMissing back="stories" title="We couldn't find that story" />,
  errorComponent: () => <HubMissing back="stories" title="This story didn't load" />,
});

function StoryPage() {
  const book = Route.useLoaderData();
  const level = STORY_LEVELS.find((item) => item.level === book.level)!;
  const place = BOOKS.findIndex((item) => item.slug === book.slug);
  const next = BOOKS[place + 1];
  const others = BOOKS.filter((item) => item.level === book.level && item.slug !== book.slug);
  const words = book.body.text.split(/\s+/).length;

  return (
    <PageShell closing={false}>
      <HubBar />
      <article className="container-px mx-auto max-w-6xl py-6 sm:py-10">
        <Link to="/learning-hub/stories" className={buttonClass("outline", "min-h-11 gap-2 py-2")}>
          <ArrowLeft className="size-5" aria-hidden />
          Back to the Library
        </Link>
        <div className="mt-6 grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
          <div className="lg:sticky lg:top-40 lg:self-start">
            <BookCover
              book={book}
              priority
              sizes="(min-width: 1024px) 272px, 240px"
              className="mx-auto max-w-60 shadow-soft lg:max-w-none"
            />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-navy">
              Level {book.level} · {level.name} · {words} words
            </p>
            <h1 className="mt-2 mb-7 text-4xl text-balance text-navy sm:text-6xl">{book.title}</h1>
            <StoryText
              key={book.slug}
              title={book.title}
              text={book.body.text}
              level={book.level}
            />
          </div>
        </div>
      </article>

      <section className="bg-sky-soft py-12 sm:py-16">
        <div className="container-px mx-auto max-w-5xl">
          <h2 className="text-3xl text-navy">Words from the story</h2>
          <dl className="mt-6 grid gap-x-12 sm:grid-cols-2">
            {book.body.words.map((item) => (
              <div key={item.word} className="border-t border-navy py-4">
                <dt className="text-xl font-semibold text-navy">{item.word}</dt>
                <dd className="mt-1 text-lg text-body">{item.meaning}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section
        id="questions"
        className="container-px mx-auto max-w-5xl scroll-mt-20 py-12 sm:py-16"
      >
        <h2 className="text-3xl text-navy sm:text-4xl">What did you find out?</h2>
        <p className="mt-2 mb-7 text-lg text-body">
          Five questions about the story. You can look back at any time.
        </p>
        <QuestionPlayer
          key={book.slug}
          id={book.slug}
          questions={book.body.questions}
          series={`Level ${book.level}`}
          submit
        >
          {next ? (
            <Link
              to="/learning-hub/stories/$slug"
              params={{ slug: next.slug }}
              className={textLinkClass("decoration-navy")}
            >
              Next story: {next.title}
            </Link>
          ) : null}
          <Link to="/learning-hub/stories" className={textLinkClass("decoration-navy")}>
            Back to the Library
          </Link>
        </QuestionPlayer>
      </section>

      <section className="bg-neutral py-12 sm:py-16">
        <div className="container-px mx-auto max-w-6xl">
          <h2 className="text-3xl text-navy">More Level {book.level} stories</h2>
          <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-7 lg:grid-cols-4">
            {others.map((item) => (
              <li key={item.slug}>
                <BookCard book={item} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
