import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axeViolations } from "@/test/axe";
import { AIAssistantPanel, AIAssistantQuestion, AIAssistantSuggestions } from "./AIAssistantPanel";

describe("AIAssistantPanel", () => {
  it("is a region named by its title", () => {
    render(<AIAssistantPanel>content</AIAssistantPanel>);
    expect(screen.getByRole("region", { name: "Ask Startline" })).toBeInTheDocument();
  });

  it("labels every answer as AI by default, and accepts another source", () => {
    const { rerender } = render(<AIAssistantPanel state="answer">Answer</AIAssistantPanel>);
    expect(screen.getByRole("region", { name: "Startline" })).toBeInTheDocument();
    expect(screen.getByText("AI summary")).toBeInTheDocument();
    rerender(<AIAssistantPanel state="answer" source={<span>Not verified</span>}>Answer</AIAssistantPanel>);
    expect(screen.getByText("Not verified")).toBeInTheDocument();
    expect(screen.queryByText("AI summary")).not.toBeInTheDocument();
  });

  it.each([
    ["entry", "from-surface-brand-deep-start"],
    ["answer", "bg-surface-primary"],
    ["escalation", "bg-surface-primary"],
  ] as const)("%s state uses %s", (state, cls) => {
    render(<AIAssistantPanel state={state} />);
    expect(screen.getByRole("region").className).toContain(cls);
  });

  it("suggestions report the chosen question", async () => {
    const onSelect = vi.fn();
    render(<AIAssistantSuggestions suggestions={["What first?", "Benefits?"]} onSelect={onSelect} />);
    await userEvent.click(screen.getByRole("button", { name: "Benefits?" }));
    expect(onSelect).toHaveBeenCalledWith("Benefits?");
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <AIAssistantPanel state="answer" footnote="f">
        <AIAssistantQuestion>Q?</AIAssistantQuestion>
        <AIAssistantSuggestions suggestions={["A"]} />
      </AIAssistantPanel>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
