import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Icon } from "../icon";
import type { IconName } from "../icon/icons";

const iconTileVariants = cva("inline-flex shrink-0 items-center justify-center", {
  variants: {
    size: { lg: "size-11 [&_svg]:size-5.5", md: "size-10 [&_svg]:size-5", sm: "size-8 [&_svg]:size-4" },
    shape: { rounded: "rounded-md", circle: "rounded-full" },
    tone: {
      brand: "bg-background-brand-subtle text-text-brand",
      neutral: "bg-background-subtle text-text-brand",
      surface: "bg-surface-primary text-text-brand",
      primary: "bg-action-primary text-text-inverse",
      warning: "bg-status-warning-subtle text-text-warning",
    },
  },
  defaultVariants: { size: "md", shape: "rounded", tone: "brand" },
});

export interface IconTileProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Figma nested Icon `Name`. */
  icon: IconName;
  /** Figma `Size`: lg 44, md 40, sm 32. @default "md" */
  size?: "lg" | "md" | "sm";
  /** Figma `Shape`. @default "rounded" */
  shape?: "rounded" | "circle";
  /**
   * Figma `Tone`: `brand` default, `neutral`, `surface` on tinted cards, `primary` filled (one per
   * view), `warning`. @default "brand"
   */
  tone?: "brand" | "neutral" | "surface" | "primary" | "warning";
}

/**
 * Icon tile — a Startline icon on a tinted square or circle, leading a row, card or note.
 * Decorative: label the row, not the tile. Not a button (use IconButton for actions).
 *
 * Figma: Startline / Icon tile — https://www.figma.com/design/TiHKqEUApUi1FNNtRGzAC7/Startline?node-id=1022-5873
 *
 * @example <IconTile icon="globe" />
 */
export const IconTile = React.forwardRef<HTMLSpanElement, IconTileProps>(function IconTile(
  { icon, size, shape, tone, className, ...props },
  ref,
) {
  return (
    <span ref={ref} aria-hidden className={cn(iconTileVariants({ size, shape, tone }), className)} {...props}>
      <Icon name={icon} />
    </span>
  );
});
