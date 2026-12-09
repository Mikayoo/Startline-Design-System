// url=https://www.figma.com/design/TiHKqEUApUi1FNNtRGzAC7/Startline?node-id=1027-7573
// source=src/components/glass-chip/GlassChip.tsx
// component=GlassChip
import figma from "figma";
const instance = figma.selectedInstance;

const tone = instance.getEnum("Tone", { Dark: "dark", Light: "light" });
let iconName: string | undefined;
if (instance.getBoolean("Show icon")) {
  const icon = instance.getInstanceSwap("Icon");
  if (icon && icon.type === "INSTANCE") { const n = icon.getPropertyValue("Name"); if (typeof n === "string") iconName = n.toLowerCase().replace(/ /g, "-"); }
}

export default {
  example: figma.code`<GlassChip tone="${tone}"${iconName ? ` icon="${iconName}"` : ""}>${instance.getString("Label")}</GlassChip>`,
  imports: ['import { GlassChip } from "@startline/ui"'],
  id: "glass-chip",
  metadata: { nestable: true },
};
