import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { WHATSAPP_URL } from "@/lib/site";

const BUTTON_BASE =
  "inline-flex min-h-13 items-center justify-center rounded-md px-6 py-3.5 text-center text-base font-semibold leading-tight transition-colors duration-200";

const BUTTON_TONES = {
  butter: "bg-butter text-navy hover:bg-navy hover:text-white",
  "butter-on-navy": "bg-butter text-navy hover:bg-white",
  navy: "bg-navy text-white hover:bg-navy-deep",
  outline: "border border-navy text-navy hover:bg-navy hover:text-white",
  "outline-on-navy": "border border-white/70 text-white hover:bg-white hover:text-navy",
};

export type ButtonTone = keyof typeof BUTTON_TONES;

export function buttonClass(tone: ButtonTone, className?: string) {
  return cn(BUTTON_BASE, BUTTON_TONES[tone], className);
}

/* Quiet link for secondary destinations. */
export function textLinkClass(className?: string) {
  return cn(
    "inline-flex min-h-11 items-center font-semibold text-navy underline decoration-sky decoration-2 underline-offset-[6px] transition-colors hover:decoration-navy",
    className,
  );
}

/* Primary action used across the site: opens the approved WhatsApp message. */
export function BookButton({
  tone = "butter",
  className,
  onClick,
}: {
  tone?: ButtonTone;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={buttonClass(tone, className)}
    >
      Book a Free Reading Assessment
    </a>
  );
}

export function SectionHeading({
  title,
  children,
  id,
  className,
}: {
  title: ReactNode;
  children?: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <h2 id={id} className="text-[2rem] text-balance text-navy sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {children ? <div className="mt-4 text-lg leading-relaxed text-body">{children}</div> : null}
    </div>
  );
}
