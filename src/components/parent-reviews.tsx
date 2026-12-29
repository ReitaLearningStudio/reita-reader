import { SectionHeading, StarShape } from "@/components/brand";
import { BookBuddy } from "@/components/doodles";
import { GOOGLE_REVIEWS } from "@/lib/reviews";
import { cn } from "@/lib/utils";

const TINTS = [
  "bg-pink-soft",
  "bg-sky-soft",
  "bg-lavender-soft",
  "bg-sunshine-soft",
  "bg-mint-soft",
];

export function ParentReviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="container-px mx-auto max-w-7xl py-16 sm:py-24"
    >
      <div className="flex items-end justify-between gap-6">
        <SectionHeading id="reviews-title" title="What Parents Are Saying About Reita">
          <p>Reviews from our Google Business Profile.</p>
        </SectionHeading>
        <BookBuddy className="hidden size-32 shrink-0 sm:block" />
      </div>
      <ul className="mt-10 gap-6 sm:columns-2 lg:columns-3">
        {GOOGLE_REVIEWS.map((review, index) => (
          <li
            key={review.name}
            className={cn(
              "mb-6 break-inside-avoid rounded-[2rem] p-6 sm:p-7",
              TINTS[index % TINTS.length],
            )}
          >
            <p
              role="img"
              aria-label={`${review.rating} out of 5 stars`}
              className="inline-flex gap-1 rounded-full bg-navy px-3.5 py-2"
            >
              {Array.from({ length: review.rating }, (_, star) => (
                <StarShape key={star} className="size-5 text-sunshine" />
              ))}
            </p>
            <blockquote className="mt-4 leading-relaxed whitespace-pre-line text-body">
              {review.text}
            </blockquote>
            <p className="mt-4 font-display text-lg font-bold text-navy">{review.name}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
