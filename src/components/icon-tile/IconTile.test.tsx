import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axeViolations } from "@/test/axe";
import { IconTile } from "./IconTile";

describe("IconTile", () => {
  it("is decorative", () => {
    const { container } = render(<IconTile icon="globe" />);
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
  });

  it.each([
    ["lg", "size-11"], ["md", "size-10"], ["sm", "size-8"],
  ] as const)("size %s is %s", (size, cls) => {
    const { container } = render(<IconTile icon="globe" size={size} />);
    expect((container.firstChild as HTMLElement).className).toContain(cls);
  });

  it("primary tone fills with the action colour", () => {
    const { container } = render(<IconTile icon="sparkle" tone="primary" shape="circle" />);
    const cls = (container.firstChild as HTMLElement).className;
    expect(cls).toContain("bg-action-primary");
    expect(cls).toContain("rounded-full");
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<p><IconTile icon="globe" /> Languages</p>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
