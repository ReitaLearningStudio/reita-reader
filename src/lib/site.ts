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

export const MAIN_NAV = [
  { hash: "top", label: "Home" },
  { hash: "founder", label: "About" },
  { hash: "programmes", label: "Programmes" },
  { hash: "reading-clubs", label: "Reading Clubs" },
  { hash: "process", label: "How it Works" },
  { hash: "cta", label: "Contact" },
];

export const FOOTER_NAV = [
  { hash: "founder", label: "About" },
  { hash: "programmes", label: "Programmes" },
  { hash: "reading-clubs", label: "Reading Clubs" },
  { hash: "process", label: "How it Works" },
  { hash: "why", label: "Why Reita" },
  { hash: "stories", label: "Stories" },
];
