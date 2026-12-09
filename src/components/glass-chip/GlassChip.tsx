import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Icon } from "../icon";
import type { IconName } from "../icon/icons";

const glassChipVariants = cva(
  "inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-border-glass py-1.5 ps-2.5 pe-3 text-label text-text-on-media backdrop-blur-md [&_svg]:size-3.5",
  {
    variants: { tone: { dark: "bg-surface-glass-dark", light: "bg-surface-glass" } },
    defaultVariants: { tone: "dark" },
  },
);

export interface GlassChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Figma `Tone`: `dark` over light or busy photos, `light` over dark ones. @default "dark" */
  tone?: "dark" | "light";
  /** Figma `Show icon` + `Icon`. Decorative. */
  icon?: IconName;
}

/**
 * Glass chip — a small label on a photo or brand surface (location, step, saved status). Not
 * interactive. Text stays `Text/On Media` in every theme; the label is the children (Figma `Label`).
 *
 * Figma: Startline / Glass chip — https://www.figma.com/design/TiHKqEUApUi1FNNtRGzAC7/Startline?node-id=1027-7573
 *
 * @example <GlassChip icon="pin">Kitchener</GlassChip>
 */
export const GlassChip = React.forwardRef<HTMLSpanElement, GlassChipProps>(function GlassChip(
  { tone, icon, className, children, ...props },
  ref,
) {
  return (
    <span ref={ref} className={cn(glassChipVariants({ tone }), className)} {...props}>
      {icon ? <Icon name={icon} /> : null}
      {children}
    </span>
  );
});
