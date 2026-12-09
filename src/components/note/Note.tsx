import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Icon } from "../icon";
import type { IconName } from "../icon/icons";

const noteVariants = cva("flex w-full items-start gap-3 rounded-lg px-4 py-3 text-text-primary", {
  variants: {
    tone: {
      neutral: "bg-background-subtle [&>svg]:text-action-primary",
      brand: "bg-background-brand-subtle [&>svg]:text-action-primary",
      warning: "bg-status-warning-subtle [&>svg]:text-text-warning",
      error: "bg-status-error-subtle [&>svg]:text-text-error",
    },
  },
  defaultVariants: { tone: "neutral" },
});

const DEFAULT_ICON: Record<NonNullable<NoteProps["tone"]>, IconName> = {
  neutral: "info",
  brand: "lock",
  warning: "info",
  error: "call",
};

export interface NoteProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /**
   * Figma `Tone`, chosen by meaning: `neutral` context, `brand` privacy or reassurance,
   * `warning` something to confirm, `error` urgent safety. @default "neutral"
   */
  tone?: "neutral" | "brand" | "warning" | "error";
  /** Figma `Title` (+ `Show title`): a short lead-in, e.g. "Keep the original." */
  title?: string;
  /** Figma `Icon`. Decorative. Defaults per tone (info, lock, info, call). */
  icon?: IconName;
}

/**
 * Note — short supporting information with an icon: a privacy reassurance, a caution, an urgent
 * pointer. Not interactive and not a task (use Task card or Guidance card for those). The body is
 * the children (Figma `Body`). Colour is never the only signal: the title or body says what it is.
 *
 * Figma: Startline / Note — https://www.figma.com/design/TiHKqEUApUi1FNNtRGzAC7/Startline?node-id=1027-7242
 *
 * @example <Note tone="warning" title="Startline hasn't booked this.">Check the date and place against the original.</Note>
 */
export const Note = React.forwardRef<HTMLDivElement, NoteProps>(function Note(
  { tone = "neutral", title, icon, className, children, ...props },
  ref,
) {
  return (
    <div ref={ref} className={cn(noteVariants({ tone }), className)} {...props}>
      <Icon name={icon ?? DEFAULT_ICON[tone]} className="size-5" />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        {title ? <p className="text-card-title">{title}</p> : null}
        <div className="text-body">{children}</div>
      </div>
    </div>
  );
});
