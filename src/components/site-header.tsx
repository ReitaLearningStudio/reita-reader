import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/logo-360.webp";
import { BookButton } from "@/components/brand";
import { MAIN_NAV } from "@/lib/site";

export function SiteHeader() {
  const [navOpen, setNavOpen] = useState(false);
  const close = () => setNavOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-card shadow-soft">
      <div className="container-px mx-auto flex max-w-[88rem] items-center gap-4 py-2 xl:gap-7">
        <Link
          to="/"
          onClick={close}
          aria-label="Reita Learning Studio — home"
          className="flex shrink-0 items-center gap-3 rounded-full"
        >
          <img src={logo} alt="" className="size-16 xl:size-24" width={360} height={360} />
          <span className="font-display text-lg leading-[1.05] font-bold text-navy sm:text-xl xl:hidden">
            Reita Learning
            <br />
            Studio
          </span>
        </Link>
        <div className="ml-auto flex items-center gap-3 xl:ml-0 xl:flex-1 xl:flex-col xl:items-stretch xl:gap-1">
          <div className="flex items-center justify-between gap-4">
            <span className="hidden font-display text-2xl font-bold text-navy xl:block">
              Reita Learning Studio
            </span>
            <BookButton className="hidden min-h-11 py-2 text-[0.95rem] whitespace-nowrap md:inline-flex" />
          </div>
          <nav
            aria-label="Main navigation"
            className="-ml-3 hidden items-center justify-between xl:flex"
          >
            {MAIN_NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="inline-flex min-h-11 items-center rounded-full px-3 text-[0.95rem] font-medium whitespace-nowrap text-navy transition-colors hover:bg-lavender-soft data-[status=active]:bg-pink-soft data-[status=active]:font-semibold"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-pink-soft text-navy xl:hidden"
            aria-label={navOpen ? "Close menu" : "Open menu"}
            aria-expanded={navOpen}
            aria-controls="mobile-navigation"
            onClick={() => setNavOpen((open) => !open)}
          >
            {navOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      {navOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="container-px absolute inset-x-0 top-full grid max-h-[calc(100dvh-5rem)] overflow-y-auto rounded-b-[2rem] bg-card pt-2 pb-7 shadow-soft sm:grid-cols-2 xl:hidden"
        >
          {MAIN_NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={close}
              className="flex min-h-12 items-center rounded-2xl px-4 font-display text-xl font-bold text-navy hover:bg-lavender-soft data-[status=active]:bg-pink-soft"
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
