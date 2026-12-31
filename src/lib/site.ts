/* Approved contact details and links, shared by every page. */
export const SITE_URL = "https://reitalearningstudio.com";
export const EMAIL = "ReitaLearningStudio@gmail.com";
export const WHATSAPP_NUMBER = "+234 704 5928 232";
const WHATSAPP_DIGITS = "2347045928232";
const WHATSAPP_MSG = encodeURIComponent(
  [
    "Hello, Reita Learning Studio!",
    "",
    "I am interested in booking a free 30-minute reading assessment for my child.",
    "",
    "Please find my details below:",
    "",
    "1. Parent's Name:",
    "2. Child's Age:",
    "3. Areas where my child needs help:",
    "4. Preferred date and time for the assessment:",
    "",
    "I look forward to hearing from you. Thank you!",
  ].join("\n"),
);
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_DIGITS}?text=${WHATSAPP_MSG}`;
export const EMAIL_URL = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Free Reading Assessment Request",
)}&body=${encodeURIComponent(
  "Hello Reita Learning Studio,\n\nI'd like to request a free 30-minute reading assessment for my child.\n\nChild's age:\nPreferred days/times:\nAny notes:\n\nThank you!",
)}`;

export const STORY_EMAIL_URL = `mailto:${EMAIL}?subject=${encodeURIComponent("Our Reita story")}`;
export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/reitalearningstudio",
  linkedin: "https://www.linkedin.com/in/onyia-rita-305927278",
  tiktok: "https://www.tiktok.com/@reitalearningstudi",
} as const;
export const TAGLINE = "Let's Build Confident Readers Together.";

/* The Learning Hub sits under Literacy Resources in the menu. */
export const LEARNING_NAV = [
  { to: "/learning-hub", label: "Learning Hub" },
  { to: "/learning-hub/stories", label: "Stories Library" },
  { to: "/learning-hub/games", label: "Reading Games" },
] as const;

/* Order set by the owner. */
export const MAIN_NAV = [
  { to: "/discover", label: "Discover Reita" },
  { to: "/classes", label: "Classes" },
  { to: "/parent-stories", label: "Parent Stories" },
  { to: "/literacy-resources", label: "Literacy Resources" },
  { to: "/reita-explores", label: "Reita Explores" },
  { to: "/programmes", label: "Our Programmes" },
  { to: "/meet-rita", label: "Meet Rita" },
  { to: "/parents-corner", label: "Parents' Corner" },
] as const;
