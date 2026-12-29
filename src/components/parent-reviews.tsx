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

/* Genuine learner stories: keep the owner's wording exactly. */
const STORIES = [
  {
    title: "From hesitant reader to confident learner",
    text: "A young learner who once dreaded reading aloud now volunteers first in class — and asks for harder books.",
  },
  {
    title: "Building strong reading foundations",
    text: "Through systematic phonics, an early reader moved from sounding out single letters to reading full storybooks independently.",
  },
  {
    title: "Growing confidence through personalised support",
    text: "Weekly one-to-one sessions helped a shy reader rediscover her voice, her curiosity and her love of stories.",
  },
];

export function ParentReviews() {
  const hasReviews = GOOGLE_REVIEWS.length > 0;
  return (
    <section
      id="stories"
      aria-labelledby="stories-title"
      className="container-px mx-auto max-w-7xl py-16 sm:py-24"
    >
      <div className="flex items-end justify-between gap-6">
        {hasReviews ? (
          <SectionHeading id="stories-title" title="What Parents Are Saying About Reita">
            <p>Reviews from our Google Business Profile.</p>
          </SectionHeading>
        ) : (
          <SectionHeading id="stories-title" title="Small wins. Big confidence. Lifelong readers.">
            <p>Student success stories from Reita learners.</p>
          </SectionHeading>
        )}
        <BookBuddy className="hidden size-32 shrink-0 sm:block" />
      </div>
      {hasReviews ? (
        <ul className="mt-10 gap-6 sm:columns-2 lg:columns-3">
          {GOOGLE_REVIEWS.map((review, index) => (
            <li
              key={review.name}
              className={cn(
                "mb-6 break-inside-avoid rounded-[2rem] p-6 sm:p-7",
                TINTS[index % TINTS.length],
              )}
            >
              <p role="img" aria-label={`${review.rating} out of 5 stars`} className="flex gap-1">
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
      ) : (
        <ul className="mt-10 grid gap-5 md:grid-cols-3 lg:gap-7">
          {STORIES.map((story, index) => (
            <li key={story.title} className={cn("rounded-[2rem] p-6 sm:p-8", TINTS[index])}>
              <h3 className="text-2xl font-bold text-balance text-navy">{story.title}</h3>
              <p className="mt-3 leading-relaxed text-body">{story.text}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
