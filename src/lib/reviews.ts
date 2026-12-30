/*
 * Reviews from the Reita Learning Studio Google Business Profile, in the order Google shows them.
 * Copied exactly, including spelling: never write, correct or shorten one.
 */
export type GoogleReview = { name: string; rating: 1 | 2 | 3 | 4 | 5; text: string };

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    name: "Gbemisola Saka",
    rating: 5,
    text: "Reita learning studio has really helped my son academically. He started in May 2026 and there had been huge positive changes. He is always so proud of himself and all he has accomplished so far. I am pleased with their ways of teaching methods. They are also very attentive and encouraging towards my son. I would definitely recommend them.",
  },
  {
    name: "precious sawyerr",
    rating: 5,
    text: "Great Teachers. Rita is very considerate. Happy with their teaching",
  },
  {
    name: "Opeoluwa Bankole",
    rating: 5,
    text: "I wish I had met you earlier! I’m truly grateful for everything you have done for my daughter. She has improved so much in both Maths and English, and most importantly, she genuinely enjoys learning now.\nYou make learning so easy and enjoyable for her, and she is always looking forward to her classes. Seeing her progress and excitement for learning means so much to me.\nThank you so much, Reita Learning Studio. You are truly a lifesaver! ❤️",
  },
  {
    name: "Nurturing Young Minds",
    rating: 5,
    text: "I really love what Reita Learning Studio is doing. They are patient with the children, and you can see that they genuinely care about their progress. I’m happy to recommend them.",
  },
  {
    name: "Charity Nmecha",
    rating: 5,
    text: "The teaching made brought a significant improvement and teachers are well mannered and response to quries are always swift and helpful. I highly recommend",
  },
  {
    name: "Precious Enyiomachi Udeh",
    rating: 5,
    text: "I highly recommend Reita Teaching Studio! They do a wonderful job teaching children how to read and helping them build a strong foundation in learning. They also offer online classes, making it easy for children to learn from home. If you're looking for someone who can help your child read better and enjoy learning, Reita Teaching Studio is a great place to start. They are the best",
  },
];

/* Video testimonials. Empty until a family sends one and agrees to it being shown. */
export const FAMILY_VIDEOS: { title: string; src: string; poster: string }[] = [];
