import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/logo-360.webp";
import { BookButton } from "@/components/brand";
import { LEARNING_NAV, MAIN_NAV } from "@/lib/site";
import { cn } from "@/lib/utils";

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
            <li key={item.to} className="relative flex items-center">
              <Link
                to={item.to}
                className="inline-flex min-h-11 items-center border-b-3 border-transparent pt-0.5 text-sm font-medium whitespace-nowrap text-navy transition-colors hover:border-sky data-[status=active]:border-butter data-[status=active]:font-semibold xl:text-[0.95rem]"
              >
                {item.label}
              </Link>
              {item.to === "/literacy-resources" ? <LearningMenu /> : null}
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
                {item.to === "/literacy-resources" ? (
                  <ul className="mb-3 border-l-3 border-sky pl-4">
                    {LEARNING_NAV.map((link) => (
                      <li key={link.to}>
                        <Link
                          to={link.to}
                          activeOptions={{ exact: true }}
                          onClick={close}
                          className="flex min-h-11 items-center text-navy data-[status=active]:font-semibold"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <BookButton onClick={close} className="mt-6 w-full md:hidden" />
        </nav>
      )}
    </header>
  );
}

/* The Learning Hub links beside Literacy Resources: opens on hover, click or key press. */
function LearningMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="static flex"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        aria-label="Learning Hub menu"
        aria-expanded={open}
        aria-controls="learning-menu"
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse") setOpen(!open);
        }}
        onClick={(event) => {
          /* Key presses arrive as clicks with no count; a mouse has opened the menu already. */
          if (event.detail === 0) setOpen(!open);
        }}
        className="grid h-11 w-7 place-items-center rounded-md text-navy hover:bg-sky-soft"
      >
        <ChevronDown
          className={cn("size-4 transition-transform", open && "rotate-180")}
          aria-hidden
        />
      </button>
      {open ? (
        <ul
          id="learning-menu"
          className="absolute top-full left-0 z-10 min-w-56 rounded-b-md border border-rule bg-card py-2 shadow-soft"
        >
          {LEARNING_NAV.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                activeOptions={{ exact: true }}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center px-4 font-medium text-navy hover:bg-sky-soft data-[status=active]:font-semibold"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
