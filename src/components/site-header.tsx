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
    <header className="sticky top-0 z-50 border-b border-rule bg-card">
      <div className="container-px mx-auto flex max-w-7xl items-center justify-between gap-4 py-2">
        <Link
          to="/"
          onClick={close}
          aria-label="Reita Learning Studio — home"
          className="flex min-w-0 items-center gap-3 rounded-md"
        >
          <img src={logo} alt="" className="size-14 shrink-0 lg:size-16" width={360} height={360} />
          <span className="font-display text-lg leading-tight font-semibold text-navy sm:text-xl lg:text-2xl">
            Reita Learning Studio
          </span>
        </Link>
        <div className="flex shrink-0 items-center gap-3">
          <BookButton className="hidden min-h-11 px-5 py-2 text-[0.95rem] md:inline-flex" />
          <button
            type="button"
            className="inline-flex size-12 items-center justify-center rounded-md text-navy hover:bg-sky-soft lg:hidden"
            aria-label={navOpen ? "Close menu" : "Open menu"}
            aria-expanded={navOpen}
            aria-controls="mobile-navigation"
            onClick={() => setNavOpen((open) => !open)}
          >
            {navOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      <nav aria-label="Main navigation" className="hidden border-t border-rule lg:block">
        <ul className="container-px mx-auto flex max-w-7xl justify-between">
          {MAIN_NAV.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="inline-flex min-h-11 items-center border-b-3 border-transparent pt-0.5 text-sm font-medium whitespace-nowrap text-navy transition-colors hover:border-sky data-[status=active]:border-butter data-[status=active]:font-semibold xl:text-[0.95rem]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {navOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="container-px absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-rule bg-card pt-2 pb-7 shadow-soft lg:hidden"
        >
          <ul className="sm:columns-2 sm:gap-10">
            {MAIN_NAV.map((item) => (
              <li key={item.to} className="break-inside-avoid border-b border-rule">
                <Link
                  to={item.to}
                  onClick={close}
                  className="flex min-h-13 items-center font-display text-lg font-medium text-navy data-[status=active]:font-semibold data-[status=active]:underline data-[status=active]:decoration-butter data-[status=active]:decoration-3 data-[status=active]:underline-offset-8"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <BookButton onClick={close} className="mt-6 w-full md:hidden" />
        </nav>
      )}
    </header>
  );
}
