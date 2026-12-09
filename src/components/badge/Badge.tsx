import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Icon } from "../icon";
import type { IconName } from "../icon/icons";

export const badgeVariants = cva("inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full text-label", {
  variants: {
    status: {
      neutral: "bg-background-subtle text-text-secondary",
      info: "bg-status-info-subtle text-text-info",
      brand: "bg-background-brand-subtle text-text-brand",
      surface: "bg-surface-primary text-text-brand",
      success: "bg-status-success-subtle text-text-success",
      warning: "bg-status-warning-subtle text-text-warning",
      error: "bg-status-error-subtle text-text-error",
    },
    size: { sm: "px-2 py-1 [&_svg]:size-3.5", md: "px-3 py-2 [&_svg]:size-4" },
  },
  defaultVariants: { status: "neutral", size: "sm" },
});

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * Figma `Status`. `brand` tags a topic or format (In person, Phone & online); `surface` sits on a
   * tinted or brand card. The others are statuses. @default "neutral"
   */
  status?: "neutral" | "info" | "brand" | "surface" | "success" | "warning" | "error";
  /** Figma `Size`: sm 24 px, md 32 px. @default "sm" */
  size?: "sm" | "md";
  /** Figma `Show dot`. @default true, or false when `icon` is set */
  dot?: boolean;
  /** Figma `Show icon` + `Icon`: a leading Startline icon (decorative). */
  icon?: IconName;
}

/**
 * Badge — short, read-only label: a status (Neutral, Info, Success, Warning, Error) or a tag
 * (Brand, Surface), with an optional dot or leading icon. Always pair colour with a meaningful word.
 * Not interactive: use Chip for filters, Button for actions, Source indicator for provenance.
 *
 * Figma: Startline / Badge — https://www.figma.com/design/TiHKqEUApUi1FNNtRGzAC7/Startline?node-id=94-1930
 *
 * @example <Badge status="success">Approved</Badge>
 * @example <Badge status="brand" icon="call">Phone & online</Badge>
 */
export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { status, size, dot, icon, className, children, ...props },
  ref,
) {
  return (
    <span ref={ref} className={cn(badgeVariants({ status, size }), className)} {...props}>
      {(dot ?? !icon) ? <span aria-hidden className={cn("shrink-0 rounded-full bg-current", size === "md" ? "size-2" : "size-1.5")} /> : null}
      {icon ? <Icon name={icon} /> : null}
      {children}
    </span>
  );
});
