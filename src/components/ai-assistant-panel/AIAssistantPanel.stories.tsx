import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../badge";
import { PillButton } from "../pill-button";
import { SourceIndicator } from "../source-indicator";
import { AIAssistantPanel, AIAssistantSuggestions } from "./AIAssistantPanel";

const meta = {
  title: "Patterns/AIAssistantPanel",
  component: AIAssistantPanel,
  tags: ["autodocs"],
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/TiHKqEUApUi1FNNtRGzAC7/Startline?node-id=94-2315" } },
  decorators: [(Story) => <div className="max-w-sm bg-surface-warm p-4"><Story /></div>],
} satisfies Meta<typeof AIAssistantPanel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Entry: Story = {
  render: () => (
    <AIAssistantPanel state="entry">
      <h2 className="text-screen-heading">What can I help you understand?</h2>
      <p className="text-body text-text-on-media-subtle">Ask in your own words. Every answer shows where it came from.</p>
    </AIAssistantPanel>
  ),
};

export const Answer: Story = {
  render: () => (
    <AIAssistantPanel state="answer" footnote="General information, not legal advice. Always confirm with the provider.">
      <p className="text-body">
        211 Ontario can help you find community services for housing and everyday needs. Ask the provider about eligibility and
        availability. For legal questions about your claim, contact a qualified legal service.
      </p>
      <div className="flex flex-wrap gap-2">
        <Badge status="neutral" icon="external">211ontario.ca</Badge>
        <Badge status="neutral" dot={false}>Provider website</Badge>
      </div>
      <PillButton asChild arrow><a href="#source">Open 211 Ontario</a></PillButton>
    </AIAssistantPanel>
  ),
};

/** No checked source: say so in the header and point to a person. */
export const NotVerified: Story = {
  render: () => (
    <AIAssistantPanel state="answer" source={<SourceIndicator kind="not-verified">Not verified</SourceIndicator>} footnote="I couldn't find a checked source for this. A settlement worker can confirm it and help you search.">
      <p className="text-body">Many newcomers find rentals through settlement agency housing lists and local newcomer groups.</p>
      <PillButton arrow>Find a settlement worker</PillButton>
    </AIAssistantPanel>
  ),
};

export const Escalation: Story = {
  render: () => (
    <AIAssistantPanel state="escalation">
      <Badge status="warning">Human help recommended</Badge>
      <h2 className="text-section-title">This needs someone who knows your case</h2>
      <p className="text-body text-text-secondary">I can't give legal advice or predict a decision. A qualified legal service can look at your situation.</p>
      <PillButton arrow>View Legal Aid Ontario</PillButton>
    </AIAssistantPanel>
  ),
};

/** Entry-panel suggestions (used below the entry card on Ask). */
export const Suggestions: Story = {
  render: () => <AIAssistantSuggestions suggestions={["What should I do first?", "What benefits may apply to me?", "Help me understand a letter"]} />,
};
