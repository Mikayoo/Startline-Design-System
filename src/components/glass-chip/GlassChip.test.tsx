import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axeViolations } from "@/test/axe";
import { GlassChip } from "./GlassChip";

describe("GlassChip", () => {
  it.each([["dark", "bg-surface-glass-dark"], ["light", "bg-surface-glass"]] as const)("%s uses its surface token", (tone, cls) => {
    render(<GlassChip tone={tone}>Kitchener</GlassChip>);
    expect(screen.getByText("Kitchener").className).toContain(cls);
  });

  it("uses on-media text and a decorative icon", () => {
    const { container } = render(<GlassChip icon="pin">Kitchener</GlassChip>);
    expect(screen.getByText("Kitchener").className).toContain("text-text-on-media");
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<div className="bg-surface-brand"><GlassChip icon="pin">Kitchener</GlassChip></div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
