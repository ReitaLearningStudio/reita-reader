import { Link } from "@tanstack/react-router";
import type { Book } from "@/lib/learning/books";
import { cn } from "@/lib/utils";

/* Original illustrations made with AI for Reita (GPT Image 2.5); one cover for each story. */
const COVERS = import.meta.glob<string>("/src/assets/covers/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

export function BookCover({
  book,
  sizes,
  alt = book.cover,
  priority = false,
  className,
}: {
  book: Book;
  sizes: string;
  alt?: string;
  priority?: boolean;
  className?: string;
}) {
  const small = COVERS[`/src/assets/covers/${book.slug}-400.webp`];
  const large = COVERS[`/src/assets/covers/${book.slug}-800.webp`];
  return (
    <img
      src={large}
      srcSet={`${small} 400w, ${large} 800w`}
      sizes={sizes}
      alt={alt}
      width={800}
      height={1200}
      {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      className={cn("aspect-2/3 w-full rounded-md border border-rule object-cover", className)}
    />
  );
}

export function BookCard({ book, heading: Heading = "h3" }: { book: Book; heading?: "h2" | "h3" }) {
  return (
    <Link
      to="/learning-hub/stories/$slug"
      params={{ slug: book.slug }}
      className="group block rounded-md"
    >
      <BookCover
        book={book}
        alt=""
        sizes="(min-width: 1024px) 230px, (min-width: 640px) 30vw, 45vw"
        className="shadow-soft transition-transform duration-200 group-hover:-translate-y-1.5"
      />
      <Heading className="mt-4 text-lg text-balance text-navy underline-offset-4 group-hover:underline sm:text-xl">
        {book.title}
      </Heading>
      <p className="mt-1 text-[0.95rem] leading-relaxed text-body">{book.text}</p>
    </Link>
  );
}
