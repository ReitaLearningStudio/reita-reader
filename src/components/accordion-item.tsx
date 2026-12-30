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
    <details className={cn("group border-b border-rule", className)}>
      <summary className="flex min-h-14 items-center justify-between gap-6 py-4 text-lg font-semibold text-navy">
        {title}
        <Plus
          className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-45"
          strokeWidth={2}
          aria-hidden
        />
      </summary>
      <div className="max-w-2xl pb-6 leading-relaxed text-body">{children}</div>
    </details>
  );
}
