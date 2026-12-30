/* Short parent guides. Add a guide to a category, or a new category, and the page lays it out. */
type Guide = { title: string; points: string[] };
type GuideCategory = {
  id: string;
  label: string;
  intro: string;
  note?: string;
  guides: Guide[];
};

export const GUIDE_CATEGORIES: GuideCategory[] = [
  {
    id: "reading-development",
    label: "How reading develops",
    intro: "Children move through these stages at their own pace.",
    guides: [
      {
        title: "First sounds and letters",
        points: [
          "Hearing rhymes and the separate sounds in words.",
          "Matching letters to the sounds they make.",
          "Enjoying stories long before reading them alone.",
        ],
      },
      {
        title: "From sounds to words",
        points: [
          "Blending sounds together: c-a-t becomes cat.",
          "Recognising common words on sight.",
          "Reading short, simple sentences.",
        ],
      },
      {
        title: "From words to meaning",
        points: [
          "Reading more smoothly, with expression.",
          "Learning new words from books.",
          "Talking about what happened, and why.",
        ],
      },
    ],
  },
  {
    id: "reading-at-home",
    label: "Reading at home",
    intro: "Little and often works well.",
    guides: [
      {
        title: "Make a ten-minute reading habit",
        points: [
          "Pick a calm time that suits your family.",
          "Let your child choose the book.",
          "Stop while it is still fun.",
        ],
      },
      {
        title: "What to do when they get stuck",
        points: [
          "Wait a few seconds before helping.",
          "Ask, “What sound does it start with?”",
          "Say the word together, then carry on.",
        ],
      },
      {
        title: "Questions to ask about a story",
        points: [
          "What just happened?",
          "Why do you think they did that?",
          "What might happen next?",
        ],
      },
    ],
  },
  {
    id: "reading-difficulties",
    label: "Common difficulties",
    intro: "What you may notice, and what it may mean.",
    note: "These are general pointers, not a diagnosis. If you are worried, speak to your child's school or a qualified professional.",
    guides: [
      {
        title: "Guessing words from the first letter",
        points: [
          "They may need more practice blending every sound.",
          "Cover the picture and read the word through, sound by sound.",
        ],
      },
      {
        title: "Reading slowly, word by word",
        points: [
          "Words may not feel automatic yet.",
          "Re-reading a short, familiar book can build fluency.",
        ],
      },
      {
        title: "Reading well but not understanding",
        points: [
          "They may be using all their effort on the words.",
          "Pause often to talk about the story and any new words.",
        ],
      },
    ],
  },
  {
    id: "reading-confidence",
    label: "Building confidence",
    intro: "Small wins help children want to try again.",
    guides: [
      {
        title: "Praise the effort",
        points: [
          "Be specific: “You sounded that out yourself.”",
          "Notice when they correct their own mistake.",
        ],
      },
      {
        title: "Choose books that feel possible",
        points: [
          "Easy books are good practice.",
          "Take turns with harder ones: you read a page, they read a page.",
        ],
      },
      {
        title: "Take the pressure off reading aloud",
        points: [
          "Read to a toy, a pet or a younger sibling.",
          "Try reading together at the same time.",
        ],
      },
    ],
  },
  {
    id: "choosing-resources",
    label: "Choosing reading resources",
    intro: "The right book or activity is one your child can almost do alone.",
    guides: [
      {
        title: "Check whether a book is the right level",
        points: [
          "Ask your child to read one page aloud.",
          "If they stop at several words, read that book together instead.",
          "If it is easy, enjoy it. Easy reading builds fluency.",
        ],
      },
      {
        title: "Choose phonics materials",
        points: [
          "Start with the sounds your child already knows.",
          "Add one or two new sounds at a time.",
          "Pick words they can sound out from start to finish.",
        ],
      },
      {
        title: "Mix what they read",
        points: [
          "Stories, facts, poems and comics all count.",
          "Follow their interests, whatever they are.",
        ],
      },
    ],
  },
];

export const FAQS = [
  {
    question: "What ages do you teach?",
    answer: "One-on-One Reading Classes and Small Group Reading Classes are for ages 3–14. Upper Reading Classes are for learners aged 15–20.",
  },
  {
    question: "What happens in the free assessment?",
    answer:
      "It lasts 30 minutes and is tailored to your child's age and level. We look at phonics and letter sounds, reading comprehension and, where suitable, writing. Then we recommend the right support.",
  },
  {
    question: "Which small group will my child join?",
    answer: "We place children by reading ability and needs, following the assessment.",
  },
  {
    question: "How do Small Group Reading Classes run?",
    answer:
      "Online, in groups of 3–4 children. Sessions are 60 minutes, in four-week learning cycles.",
  },
  {
    question: "Can we join from outside Nigeria?",
    answer:
      "Yes. Every class is live online, so your child can join from any country. We agree lesson times with you.",
  },
  {
    question: "Does sending a WhatsApp message confirm my booking?",
    answer:
      "No. We review your request and contact you to agree a date and time. Your booking is confirmed once we have both agreed.",
  },
  {
    question: "How will I know my child is progressing?",
    answer: "Every family receives a clear, parent-friendly progress report each month.",
  },
  {
    question: "How much do classes cost?",
    answer:
      "The monthly group fee is on our Small Group Reading Classes page. For one-on-one classes, send us a message on WhatsApp and we will talk you through the options.",
  },
];
