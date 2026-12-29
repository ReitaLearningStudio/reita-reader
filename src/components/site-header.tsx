import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logoMark from "@/assets/logo-mark.webp";
import { BookButton } from "@/components/brand";
import { MAIN_NAV } from "@/lib/site";

export function SiteHeader() {
  const [navOpen, setNavOpen] = useState(false);
  const close = () => setNavOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-border bg-background">
      <div className="container-px mx-auto flex max-w-7xl items-center justify-between gap-4 py-2.5">
        <Link
          to="/"
          hash="top"
          onClick={close}
          aria-label="Reita Learning Studio — home"
          className="flex min-h-11 shrink-0 items-center gap-2 rounded-2xl"
        >
          <img src={logoMark} alt="" className="size-13" width={256} height={256} />
          <span className="font-display text-lg font-bold leading-[1.05] text-navy">
            Reita Learning
            <br />
            Studio
          </span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center xl:flex">
          {MAIN_NAV.map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              activeOptions={{ includeHash: true }}
              className="inline-flex min-h-11 items-center rounded-full px-2.5 text-[0.95rem] font-medium whitespace-nowrap 2xl:px-4 text-navy transition-colors hover:bg-lavender-soft"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <BookButton className="hidden min-h-12 px-5 py-2.5 text-[0.95rem] whitespace-nowrap md:inline-flex xl:max-2xl:[&>svg]:hidden md:max-xl:ml-auto" />
        <button
          type="button"
          className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-lavender-soft text-navy xl:hidden"
          aria-label={navOpen ? "Close menu" : "Open menu"}
          aria-expanded={navOpen}
          aria-controls="mobile-navigation"
          onClick={() => setNavOpen((open) => !open)}
        >
          {navOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      {navOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="container-px absolute inset-x-0 top-full flex max-h-[calc(100dvh-5rem)] flex-col overflow-y-auto rounded-b-[2rem] border-b-2 border-border bg-background pt-3 pb-7 shadow-soft xl:hidden"
        >
          {MAIN_NAV.map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              activeOptions={{ includeHash: true }}
              onClick={close}
              className="flex min-h-12 items-center rounded-2xl px-4 font-display text-xl font-bold text-navy hover:bg-lavender-soft"
            >
              {item.label}
            </Link>
          ))}
          <BookButton onClick={close} className="mt-4 md:hidden" />
        </nav>
      )}
    </header>
  );
}
