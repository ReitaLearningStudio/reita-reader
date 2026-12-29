import { SectionHeading } from "@/components/brand";
import { cn } from "@/lib/utils";

const TINTS = ["bg-pink-soft", "bg-sky-soft", "bg-lavender-soft"];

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

export function SuccessStories() {
  return (
    <section
      id="stories"
      aria-labelledby="stories-title"
      className="container-px mx-auto max-w-7xl pt-16 sm:pt-24"
    >
      <SectionHeading id="stories-title" title="Small wins. Big confidence. Lifelong readers.">
        <p>Student success stories from Reita learners.</p>
      </SectionHeading>
      <ul className="mt-10 grid gap-5 md:grid-cols-3 lg:gap-7">
        {STORIES.map((story, index) => (
          <li key={story.title} className={cn("rounded-[2rem] p-6 sm:p-8", TINTS[index])}>
            <h3 className="text-2xl font-bold text-balance text-navy">{story.title}</h3>
            <p className="mt-3 leading-relaxed text-body">{story.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
