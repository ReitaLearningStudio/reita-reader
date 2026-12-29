import { useId, type ComponentProps, type ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { WHATSAPP_URL } from "@/lib/site";

const BUTTON_BASE =
  "inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-5 py-3.5 sm:px-7 text-center text-base font-semibold leading-tight transition duration-200 active:translate-y-1 active:shadow-none";

const BUTTON_TONES = {
  pink: "bg-pink text-navy shadow-press-pink hover:-translate-y-0.5",
  navy: "bg-navy text-cream shadow-press-navy hover:-translate-y-0.5",
  outline: "border-2 border-navy bg-card text-navy hover:bg-navy hover:text-cream",
};

export type ButtonTone = keyof typeof BUTTON_TONES;

export function buttonClass(tone: ButtonTone, className?: string) {
  return cn(BUTTON_BASE, BUTTON_TONES[tone], className);
}

/* Primary action used across the site: opens the approved WhatsApp message. */
export function BookButton({
  tone = "pink",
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
      <MessageCircle className="size-5 shrink-0" aria-hidden /> Book a Free Reading Assessment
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
      <h2 id={id} className="text-4xl font-bold text-balance text-navy sm:text-5xl">
        {title}
      </h2>
      {children ? <div className="mt-5 text-lg leading-relaxed text-body">{children}</div> : null}
    </div>
  );
}

/* Soft transition into the next section. Colour it with a text-* class matching that section. */
export function SectionEdge({
  shape = "wave",
  className,
}: {
  shape?: "wave" | "hill" | "cloud";
  className?: string;
}) {
  const id = useId();
  if (shape === "cloud") {
    return (
      <svg
        aria-hidden
        className={cn("pointer-events-none absolute inset-x-0 -bottom-px h-9 w-full", className)}
      >
        <defs>
          <pattern id={id} width="104" height="36" patternUnits="userSpaceOnUse">
            <ellipse cx="52" cy="40" rx="54" ry="38" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="36" fill={`url(#${id})`} />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute inset-x-0 -bottom-px h-10 w-full sm:h-16 lg:h-24",
        className,
      )}
    >
      <path
        fill="currentColor"
        d={
          shape === "hill"
            ? "M0 100V60C360-20 1080-20 1440 60v40Z"
            : "M0 100V52c220 46 430 40 700 4s520-60 740 2v42Z"
        }
      />
    </svg>
  );
}

export function StarShape({ className, ...props }: ComponentProps<"svg">) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="m12 3 2.7 5.8 6.3.8-4.6 4.4 1.2 6.2L12 17.1l-5.6 3.1 1.2-6.2L3 9.6l6.3-.8Z" />
    </svg>
  );
}
