import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const segmentVariants = cva(
  "flex min-w-0 flex-1 items-center justify-center truncate rounded-full px-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
  {
    variants: {
      size: { md: "h-control-md text-card-title", sm: "h-10 text-label" },
      selected: { true: "bg-action-primary text-text-inverse", false: "text-text-secondary hover:text-text-primary" },
    },
    defaultVariants: { size: "md", selected: false },
  },
);

export interface SegmentedControlOption {
  /** Value reported by `onValueChange`. */
  value: string;
  /** Figma Segment `Label` (translated text). */
  label: string;
}

export interface SegmentedControlProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** 2–4 views of the same content (Figma `Options`). */
  options: SegmentedControlOption[];
  /** The selected option's value. Exactly one is selected. */
  value: string;
  /** Called with the new value when the user picks a segment. */
  onValueChange?: (value: string) => void;
  /** Figma `Size`: md 44 px (view switches like Now / Soon / Later), sm 40 px (profile tabs). @default "md" */
  size?: "md" | "sm";
  /** Accessible name for the group, e.g. "Plan timeframe". */
  "aria-label": string;
}

/**
 * Segmented control — switch between 2–4 views of the same content (My Path: Now, Soon, Later;
 * Profile: Details, Priorities, Household, Privacy). A tab list: arrow keys move between segments,
 * Home/End jump to the ends, and the order follows reading direction (RTL-safe).
 * Not for moving between screens: use BottomNavigation.
 *
 * Figma: Startline / Segmented control — https://www.figma.com/design/TiHKqEUApUi1FNNtRGzAC7/Startline?node-id=1022-5706 (Segment https://www.figma.com/design/TiHKqEUApUi1FNNtRGzAC7/Startline?node-id=1022-5620)
 *
 * @example <SegmentedControl aria-label="Plan timeframe" value="now" onValueChange={setView}
 *   options={[{ value: "now", label: "Now" }, { value: "soon", label: "Soon" }, { value: "later", label: "Later" }]} />
 */
export const SegmentedControl = React.forwardRef<HTMLDivElement, SegmentedControlProps>(function SegmentedControl(
  { options, value, onValueChange, size = "md", className, ...props },
  ref,
) {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const index = Math.max(0, options.findIndex((o) => o.value === value));

  const move = (to: number) => {
    const n = (to + options.length) % options.length;
    const option = options[n];
    if (!option) return;
    onValueChange?.(option.value);
    refs.current[n]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const next = rtl ? "ArrowLeft" : "ArrowRight";
    const prev = rtl ? "ArrowRight" : "ArrowLeft";
    if (e.key === next) move(index + 1);
    else if (e.key === prev) move(index - 1);
    else if (e.key === "Home") move(0);
    else if (e.key === "End") move(options.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div
      ref={ref}
      role="tablist"
      onKeyDown={onKeyDown}
      className={cn("flex w-full gap-1 rounded-full border border-border-subtle bg-surface-primary p-1", className)}
      {...props}
    >
      {options.map((o, i) => {
        const selected = i === index;
        return (
          <button
            key={o.value}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onValueChange?.(o.value)}
            className={segmentVariants({ size, selected })}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
});
