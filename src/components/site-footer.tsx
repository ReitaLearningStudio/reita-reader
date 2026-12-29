import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import logoMark from "@/assets/logo-mark.webp";
import { EMAIL, EMAIL_URL, FOOTER_NAV, WHATSAPP_NUMBER, WHATSAPP_URL } from "@/lib/site";

const SOCIAL_CLASS =
  "grid size-12 place-items-center rounded-full text-navy transition hover:-translate-y-1";

export function SiteFooter() {
  return (
    <footer className="surface-navy bg-navy pt-14 pb-8 text-cream sm:pt-16">
      <div className="container-px mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr] lg:gap-16">
        <div className="max-w-sm">
          <div className="flex items-center gap-3">
            <span className="grid size-16 shrink-0 place-items-center rounded-full bg-cream">
              <img
                src={logoMark}
                alt=""
                className="size-13"
                width={256}
                height={256}
                loading="lazy"
              />
            </span>
            <span className="font-display text-2xl font-bold leading-none">
              Reita Learning Studio
            </span>
          </div>
          <p className="mt-6 font-display text-xl font-bold text-pink">
            Let's build confident readers together.
          </p>
          <p className="mt-3 leading-relaxed text-cream/85">
            Children's reading development and literacy education, taught online for ages 3–14 to
            help children become confident, capable lifelong readers.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <h2 className="mb-3 text-xl font-bold text-sky">Explore</h2>
          <ul className="grid grid-cols-2 gap-x-6">
            {FOOTER_NAV.map((item) => (
              <li key={item.hash}>
                <Link
                  to="/"
                  hash={item.hash}
                  activeOptions={{ includeHash: true }}
                  className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 text-xl font-bold text-coral">Contact</h2>
          <ul>
            <li>
              <a
                href={EMAIL_URL}
                className="flex min-h-11 items-center gap-2.5 break-all underline-offset-4 hover:underline"
              >
                <Mail className="size-5 shrink-0" aria-hidden /> {EMAIL}
              </a>
            </li>
            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center gap-2.5 underline-offset-4 hover:underline"
              >
                <MessageCircle className="size-5 shrink-0" aria-hidden /> WhatsApp {WHATSAPP_NUMBER}
              </a>
            </li>
          </ul>
          <div className="mt-5 flex gap-3">
            <a
              href="https://www.instagram.com/reitalearningstudio"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={`${SOCIAL_CLASS} bg-pink`}
            >
              <Instagram className="size-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/onyia-rita-305927278"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={`${SOCIAL_CLASS} bg-sky`}
            >
              <Linkedin className="size-5" />
            </a>
            <a
              href="https://www.tiktok.com/@reitalearningstudi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className={`${SOCIAL_CLASS} bg-lavender`}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5">
                <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.68c.27 0 .53.04.77.12V9.66a5.7 5.7 0 0 0-.77-.05 5.73 5.73 0 1 0 5.73 5.73V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.28 4.28 0 0 1-3.29-1.48Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="container-px mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-2 text-sm text-cream/85 sm:flex-row sm:items-center">
        <p>© 2026 Reita Learning Studio. All rights reserved.</p>
        <div className="flex flex-wrap gap-x-6">
          <Link
            to="/privacy"
            className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
          >
            Privacy Policy
          </Link>
          <Link
            to="/terms"
            className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
          >
            Terms &amp; Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}
