import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin } from "lucide-react";
import logo from "@/assets/logo-360.webp";
import {
  EMAIL,
  EMAIL_URL,
  LEARNING_NAV,
  MAIN_NAV,
  SOCIAL_LINKS,
  TAGLINE,
  WHATSAPP_NUMBER,
  WHATSAPP_URL,
} from "@/lib/site";

const SOCIAL_CLASS =
  "grid size-11 place-items-center rounded-md border border-white/40 text-white transition-colors hover:bg-white hover:text-navy";
const LINK_CLASS = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";

export function SiteFooter() {
  return (
    <footer className="surface-navy bg-navy pt-14 pb-8 text-white sm:pt-20">
      <div className="container-px mx-auto grid max-w-7xl gap-12 md:grid-cols-2 lg:grid-cols-[5fr_5fr_4fr] lg:gap-16">
        <div className="max-w-sm">
          <img
            src={logo}
            alt="Reita Learning Studio"
            className="size-24"
            width={360}
            height={360}
            loading="lazy"
          />
          <p className="mt-6 font-display text-2xl leading-snug font-medium">{TAGLINE}</p>
          <p className="mt-3 leading-relaxed text-white/85">
            Children's reading development and literacy education, taught online for ages 3–14.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <h2 className="mb-3 text-lg">Explore</h2>
          <ul className="grid grid-cols-2 gap-x-6 text-white/90">
            {MAIN_NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={LINK_CLASS}>
                  {item.label}
                </Link>
              </li>
            ))}
            {LEARNING_NAV.slice(0, 1).map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={LINK_CLASS}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="col-span-2">
              <Link to="/" hash="world-of-reading" className={LINK_CLASS}>
                Reita – The World of Reading
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 text-lg">Contact</h2>
          <ul className="text-white/90">
            <li>
              <a href={EMAIL_URL} className={`${LINK_CLASS} break-all`}>
                {EMAIL}
              </a>
            </li>
            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASS}
              >
                WhatsApp {WHATSAPP_NUMBER}
              </a>
            </li>
          </ul>
          <div className="mt-5 flex gap-3">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={SOCIAL_CLASS}
            >
              <Instagram className="size-5" />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={SOCIAL_CLASS}
            >
              <Linkedin className="size-5" />
            </a>
            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className={SOCIAL_CLASS}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5">
                <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.68c.27 0 .53.04.77.12V9.66a5.7 5.7 0 0 0-.77-.05 5.73 5.73 0 1 0 5.73 5.73V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.28 4.28 0 0 1-3.29-1.48Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="container-px mx-auto mt-14 max-w-7xl">
        <div className="flex flex-col justify-between gap-2 border-t border-white/25 pt-5 text-sm text-white/85 sm:flex-row sm:items-center">
          <p>© 2026 Reita Learning Studio. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6">
            <Link to="/privacy" className={LINK_CLASS}>
              Privacy Policy
            </Link>
            <Link to="/terms" className={LINK_CLASS}>
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
        <p className="mt-3 text-sm text-white/85">
          Some photographs on this website are illustrative stock or AI-generated images and may not
          depict actual Reita students or families.
        </p>
      </div>
    </footer>
  );
}
