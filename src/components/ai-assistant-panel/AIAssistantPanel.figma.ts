// url=https://www.figma.com/design/TiHKqEUApUi1FNNtRGzAC7/Startline?node-id=94-2315
// source=src/components/ai-assistant-panel/AIAssistantPanel.tsx
// component=AIAssistantPanel
import figma from "figma";
const instance = figma.selectedInstance;

const state = instance.getEnum("State", { Entry: "entry", Answer: "answer", Escalation: "escalation" });
const title = instance.getString("Title");
const body = instance.getString("Body");
const footnote = instance.getBoolean("Show footnote") ? instance.getString("Footnote") : null;

let notVerified = false;
const indicator = instance.findInstance("Startline / Trust / Source Indicator");
if (indicator && indicator.type === "INSTANCE") notVerified = indicator.getPropertyValue("Kind") === "Not verified";

const entry = figma.code`<AIAssistantPanel state="entry">
  <h2 className="text-screen-heading">${title}</h2>
  <p className="text-body text-text-on-media-subtle">${body}</p>
</AIAssistantPanel>`;

const answer = figma.code`<AIAssistantPanel state="answer"${notVerified ? ` source={<SourceIndicator kind="not-verified">Not verified</SourceIndicator>}` : ""}${footnote ? ` footnote="${footnote}"` : ""}>
  <p className="text-body">${body}</p>
  <PillButton asChild arrow><a href={sourceUrl}>{actionLabel}</a></PillButton>
</AIAssistantPanel>`;

const escalation = figma.code`<AIAssistantPanel state="escalation">
  <Badge status="warning">Human help recommended</Badge>
  <h2 className="text-section-title">${title}</h2>
  <p className="text-body text-text-secondary">${body}</p>
  <PillButton arrow onClick={findHelp}>{actionLabel}</PillButton>
</AIAssistantPanel>`;

export default {
  example: state === "answer" ? answer : state === "escalation" ? escalation : entry,
  imports: ['import { AIAssistantPanel, Badge, PillButton, SourceIndicator } from "@startline/ui"'],
  id: "ai-assistant-panel",
  metadata: { nestable: false },
};
