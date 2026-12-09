import * as React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axeViolations } from "@/test/axe";
import { SegmentedControl } from "./SegmentedControl";

const options = [{ value: "now", label: "Now" }, { value: "soon", label: "Soon" }, { value: "later", label: "Later" }];

function Controlled({ onChange }: { onChange?: (v: string) => void }) {
  const [value, setValue] = React.useState("now");
  return <SegmentedControl aria-label="Plan timeframe" options={options} value={value} onValueChange={(v) => { setValue(v); onChange?.(v); }} />;
}

describe("SegmentedControl", () => {
  it("is a tab list with exactly one selected tab", () => {
    render(<Controlled />);
    expect(screen.getByRole("tablist", { name: "Plan timeframe" })).toBeInTheDocument();
    expect(screen.getAllByRole("tab", { selected: true })).toHaveLength(1);
    expect(screen.getByRole("tab", { name: "Now" })).toHaveAttribute("tabindex", "0");
    expect(screen.getByRole("tab", { name: "Soon" })).toHaveAttribute("tabindex", "-1");
  });

  it("selects on click", async () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    await userEvent.click(screen.getByRole("tab", { name: "Later" }));
    expect(onChange).toHaveBeenCalledWith("later");
    expect(screen.getByRole("tab", { name: "Later" })).toHaveAttribute("aria-selected", "true");
  });

  it("moves with arrow keys, Home and End, wrapping at the ends", async () => {
    render(<Controlled />);
    await userEvent.tab();
    expect(screen.getByRole("tab", { name: "Now" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Soon" })).toHaveFocus();
    expect(screen.getByRole("tab", { name: "Soon" })).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{End}");
    expect(screen.getByRole("tab", { name: "Later" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Now" })).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(screen.getByRole("tab", { name: "Later" })).toHaveFocus();
    await userEvent.keyboard("{Home}");
    expect(screen.getByRole("tab", { name: "Now" })).toHaveFocus();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<Controlled />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
