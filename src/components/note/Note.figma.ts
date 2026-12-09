// url=https://www.figma.com/design/TiHKqEUApUi1FNNtRGzAC7/Startline?node-id=1027-7242
// source=src/components/note/Note.tsx
// component=Note
import figma from "figma";
const instance = figma.selectedInstance;

const tone = instance.getEnum("Tone", { Neutral: "neutral", Brand: "brand", Warning: "warning", Error: "error" });
const title = instance.getBoolean("Show title") ? instance.getString("Title") : null;
let iconName = "info";
const icon = instance.getInstanceSwap("Icon");
if (icon && icon.type === "INSTANCE") { const n = icon.getPropertyValue("Name"); if (typeof n === "string") iconName = n.toLowerCase().replace(/ /g, "-"); }

export default {
  example: figma.code`<Note tone="${tone}" icon="${iconName}"${title ? ` title="${title}"` : ""}>
  ${instance.getString("Body")}
</Note>`,
  imports: ['import { Note } from "@startline/ui"'],
  id: "note",
  metadata: { nestable: true },
};
