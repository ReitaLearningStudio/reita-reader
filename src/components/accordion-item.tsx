import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* Expandable question or guide. Works without JavaScript and with the keyboard. */
export function AccordionItem({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <details className={cn("group rounded-3xl bg-card", className)}>
      <summary className="flex min-h-14 items-center justify-between gap-4 rounded-3xl px-5 py-4 font-semibold text-navy sm:px-6">
        {title}
        <Plus
          className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-45"
          strokeWidth={3}
          aria-hidden
        />
      </summary>
      <div className="px-5 pb-6 leading-relaxed text-body sm:px-6">{children}</div>
    </details>
  );
}
