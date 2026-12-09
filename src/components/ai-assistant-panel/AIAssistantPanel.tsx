import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Chip } from "../chip";
import { SourceIndicator } from "../source-indicator";

const panelVariants = cva("flex w-full flex-col gap-3", {
  variants: {
    state: {
      entry: "rounded-2xl bg-linear-to-br from-surface-brand-deep-start to-surface-brand-deep-end p-5 text-text-on-media",
      answer: "rounded-xl rounded-ss-sm border border-border-subtle bg-surface-primary p-4 text-text-primary",
      escalation: "rounded-xl rounded-ss-sm border border-border-subtle bg-surface-primary p-4 text-text-primary",
    },
  },
  defaultVariants: { state: "entry" },
});

export interface AIAssistantPanelProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /**
   * Figma `State`:
   * - `entry` — invite a question at the top of Ask: a deep brand card with heading and intro.
   * - `answer` — an AI answer bubble: header with the `source` indicator, the answer, its sources,
   *   one main action, a footnote on limits and feedback.
   * - `escalation` — hand-off to a person when a decision depends on the person's situation.
   * @default "entry"
   */
  state?: "entry" | "answer" | "escalation";
  /**
   * Accessible name; in `answer` it is also the visible header label.
   * @default "Startline" for answer, "Ask Startline" otherwise
   */
  title?: string;
  /**
   * `answer` only: provenance shown in the header. Defaults to `<SourceIndicator kind="ai-summary">`
   * labelled "AI summary" — pass a translated one, or `kind="not-verified"` when no checked source was found.
   */
  source?: React.ReactNode;
  /** Figma `Footnote` (+ `Show footnote`): limits of the answer, e.g. "General information, not legal advice." */
  footnote?: string;
  /** Panel content — compose it from Startline components (see stories). */
  children?: React.ReactNode;
}

/**
 * AI Assistant Panel — one step of an AI conversation in Ask Startline. Separates AI guidance from
 * source evidence and human support. Rules: an `answer` always carries a SourceIndicator (AI summary by
 * default), always shows the sources it used, and `escalation` is used when the answer depends on
 * legal, immigration or eligibility decisions. Never present AI text as official.
 *
 * Figma: Startline / AI Assistant Panel — https://www.figma.com/design/TiHKqEUApUi1FNNtRGzAC7/Startline?node-id=94-2315
 *
 * @example
 * <AIAssistantPanel state="answer" footnote="General information, not legal advice.">
 *   <p className="text-body">211 Ontario can help you find community services…</p>
 *   <PillButton asChild arrow><a href={url}>Open 211 Ontario</a></PillButton>
 * </AIAssistantPanel>
 */
export const AIAssistantPanel = React.forwardRef<HTMLElement, AIAssistantPanelProps>(function AIAssistantPanel(
  { state = "entry", title, source, footnote, className, children, ...props },
  ref,
) {
  const headingId = React.useId();
  const name = title ?? (state === "answer" ? "Startline" : "Ask Startline");
  const isAnswer = state === "answer";
  return (
    <section
      ref={ref}
      aria-labelledby={isAnswer ? headingId : undefined}
      aria-label={isAnswer ? undefined : name}
      className={cn(panelVariants({ state }), className)}
      {...props}
    >
      {isAnswer ? (
        <header className="flex items-center justify-between gap-3">
          <span id={headingId} className="text-card-title">{name}</span>
          {source ?? <SourceIndicator kind="ai-summary">AI summary</SourceIndicator>}
        </header>
      ) : null}
      {children}
      {footnote ? (
        <p className={cn("text-caption", state === "entry" ? "text-text-on-media-subtle" : "text-text-primary")}>{footnote}</p>
      ) : null}
    </section>
  );
});

export interface AIAssistantQuestionProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Small label above the question. Translate it. @default "You asked" */
  label?: string;
}

/** The user's question, quoted inside an `answer` panel (Figma: "You asked" box). */
export function AIAssistantQuestion({ label = "You asked", className, children, ...props }: AIAssistantQuestionProps) {
  return (
    <div className={cn("flex flex-col gap-1.5 rounded-lg bg-background-subtle p-4", className)} {...props}>
      <p className="text-label text-text-secondary">{label}</p>
      <p className="text-body text-text-primary">{children}</p>
    </div>
  );
}

export interface AIAssistantSuggestionsProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "onSelect"> {
  /** Suggested questions, shown as chips (Figma: 3 small Chips stacked). */
  suggestions: string[];
  /** Called with the chosen question. */
  onSelect?: (suggestion: string) => void;
}

/** Suggested questions in an `entry` panel. */
export function AIAssistantSuggestions({ suggestions, onSelect, className, ...props }: AIAssistantSuggestionsProps) {
  return (
    <ul className={cn("flex flex-col items-start gap-2", className)} {...props}>
      {suggestions.map((s) => (
        <li key={s}>
          <Chip onClick={() => onSelect?.(s)} aria-pressed={undefined}>{s}</Chip>
        </li>
      ))}
    </ul>
  );
}
