import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axeViolations } from "@/test/axe";
import { Note } from "./Note";

describe("Note", () => {
  it.each([
    ["neutral", "bg-background-subtle"],
    ["brand", "bg-background-brand-subtle"],
    ["warning", "bg-status-warning-subtle"],
    ["error", "bg-status-error-subtle"],
  ] as const)("%s uses its tone token", (tone, cls) => {
    const { container } = render(<Note tone={tone}>Body</Note>);
    expect((container.firstChild as HTMLElement).className).toContain(cls);
  });

  it("shows title and body, and the icon is decorative", () => {
    const { container } = render(<Note title="Keep the original.">An explanation doesn't replace the letter.</Note>);
    expect(screen.getByText("Keep the original.")).toBeInTheDocument();
    expect(screen.getByText("An explanation doesn't replace the letter.")).toBeInTheDocument();
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<Note tone="warning" title="Check first.">Confirm with the provider.</Note>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
