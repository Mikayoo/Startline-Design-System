// url=https://www.figma.com/design/TiHKqEUApUi1FNNtRGzAC7/Startline?node-id=1022-5873
// source=src/components/icon-tile/IconTile.tsx
// component=IconTile
import figma from "figma";
const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { LG: "lg", MD: "md", SM: "sm" });
const shape = instance.getEnum("Shape", { Rounded: "rounded", Circle: "circle" });
const tone = instance.getEnum("Tone", { Brand: "brand", Neutral: "neutral", Surface: "surface", Primary: "primary", Warning: "warning" });
let iconName = "info";
const icon = instance.findInstance("Startline / Icon");
if (icon && icon.type === "INSTANCE") { const n = icon.getPropertyValue("Name"); if (typeof n === "string") iconName = n.toLowerCase().replace(/ /g, "-"); }

export default {
  example: figma.code`<IconTile icon="${iconName}" size="${size}" shape="${shape}" tone="${tone}" />`,
  imports: ['import { IconTile } from "@startline/ui"'],
  id: "icon-tile",
  metadata: { nestable: true },
};
