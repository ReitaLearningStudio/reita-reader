import { Star } from "lucide-react";
import type { ReactNode } from "react";
import { SectionHeading } from "@/components/brand";
import { GOOGLE_REVIEWS } from "@/lib/reviews";
import { cn } from "@/lib/utils";

/* On phones the reviews sit side by side and swipe, so six full reviews stay one screen tall. */
export function ParentReviews({
  tone = "sky",
  children,
}: {
  tone?: "sky" | "neutral";
  children?: ReactNode;
}) {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className={cn("py-16 sm:py-24", tone === "sky" ? "bg-sky-soft" : "bg-neutral")}
    >
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading id="reviews-title" title="What Parents Are Saying About Reita">
          <p>Reviews from our Google Business Profile, in parents' own words.</p>
        </SectionHeading>
        <ul
          tabIndex={0}
          aria-label="Parent reviews"
          className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 items-start gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:block sm:columns-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:columns-3"
        >
          {GOOGLE_REVIEWS.map((review) => (
            <li
              key={review.name}
              className="w-[84%] shrink-0 snap-start break-inside-avoid rounded-md bg-card p-6 sm:mb-6 sm:w-auto sm:p-7"
            >
              <p
                role="img"
                aria-label={`${review.rating} out of 5 stars`}
                className="flex gap-1 text-navy"
              >
                {Array.from({ length: review.rating }, (_, star) => (
                  <Star key={star} className="size-5 fill-butter" strokeWidth={1.25} />
                ))}
              </p>
              <blockquote className="mt-4 leading-relaxed whitespace-pre-line text-body">
                {review.text}
              </blockquote>
              <p className="mt-5 font-semibold text-navy">{review.name}</p>
            </li>
          ))}
        </ul>
        {children}
      </div>
    </section>
  );
}
