import type { PhotoName } from "@/components/photo";

type Club = {
  name: string;
  level: string;
  text: string;
  photo: PhotoName;
  alt: string;
};

/* The five approved small-group reading pathways. */
export const READING_CLUBS: Club[] = [
  {
    name: "Little Literacy",
    level: "Early Literacy",
    text: "First letters, sounds and picture books.",
    photo: "letter-card",
    alt: "A young girl sitting on the floor holding up a letter R card",
  },
  {
    name: "Sound & Word",
    level: "Emerging Readers",
    text: "Blending sounds to read and build simple words.",
    photo: "letter-tray",
    alt: "A child's hand choosing a wooden letter from a tray",
  },
  {
    name: "Independent Readers",
    level: "Early Readers",
    text: "Stepping up to reading simple books alone.",
    photo: "picture-book",
    alt: "A girl absorbed in a colourful picture book",
  },
  {
    name: "Reading Explorers",
    level: "Developing Readers",
    text: "Longer stories, smoother reading, new vocabulary.",
    photo: "outdoor-reader",
    alt: "A child with a backpack reading a book on a park path",
  },
  {
    name: "Fluent Readers",
    level: "Fluent and Comprehending Readers",
    text: "Richer books and ideas, understood in depth.",
    photo: "older-reader",
    alt: "An older boy sitting on the floor with an open book",
  },
];
