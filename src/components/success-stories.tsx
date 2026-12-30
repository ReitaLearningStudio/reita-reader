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
    <section id="stories" aria-labelledby="stories-title" className="bg-navy text-white">
      <div className="container-px mx-auto max-w-7xl py-16 sm:py-24">
        <h2
          id="stories-title"
          className="max-w-2xl text-[2rem] text-balance sm:text-4xl lg:text-[2.75rem]"
        >
          Small wins. Big confidence. Lifelong readers.
        </h2>
        <p className="mt-4 text-lg text-white/85">Student success stories from Reita learners.</p>
        <ul className="mt-12 grid gap-10 md:grid-cols-3 lg:gap-14">
          {STORIES.map((story) => (
            <li key={story.title} className="border-t-2 border-butter pt-6">
              <h3 className="text-2xl text-balance">{story.title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-white/85">{story.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
