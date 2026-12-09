// url=https://www.figma.com/design/TiHKqEUApUi1FNNtRGzAC7/Startline?node-id=1022-5706
// source=src/components/segmented-control/SegmentedControl.tsx
// component=SegmentedControl
import figma from "figma";
const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { MD: "md", SM: "sm" });
const segments = instance.findConnectedInstances(() => true);
const labels: string[] = [];
let selected = "";
for (const s of segments) {
  if (s.type !== "INSTANCE") continue;
  const label = s.getPropertyValue("Label");
  const state = s.getPropertyValue("State");
  if (typeof label === "string") {
    labels.push(label);
    if (state === "Selected") selected = label;
  }
}
const value = (l: string) => l.toLowerCase().replace(/ /g, "-");
const options = labels.map((l) => `{ value: "${value(l)}", label: "${l}" }`).join(", ");

export default {
  example: figma.code`<SegmentedControl
  aria-label="View"
  size="${size}"
  value="${value(selected || labels[0] || "")}"
  onValueChange={setView}
  options={[${options}]}
/>`,
  imports: ['import { SegmentedControl } from "@startline/ui"'],
  id: "segmented-control",
  metadata: { nestable: true },
};
