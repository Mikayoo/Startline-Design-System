import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconTile } from "./IconTile";

const tones = ["brand", "neutral", "surface", "primary", "warning"] as const;
const meta = {
  title: "Components/Icon tile",
  component: IconTile,
  tags: ["autodocs"],
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/TiHKqEUApUi1FNNtRGzAC7/Startline?node-id=1022-5873" } },
  args: { icon: "globe", size: "md", shape: "rounded", tone: "brand" },
  argTypes: { tone: { control: "inline-radio", options: tones }, size: { control: "inline-radio", options: ["lg", "md", "sm"] }, shape: { control: "inline-radio", options: ["rounded", "circle"] } },
} satisfies Meta<typeof IconTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Primary: Story = { args: { tone: "primary", icon: "sparkle", shape: "circle" } };

/** Same grid as Figma: Size × Shape × Tone. */
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4 bg-surface-warm p-8">
      {tones.map((t) => (
        <div key={t} className="flex items-center gap-3">
          {(["lg", "md", "sm"] as const).flatMap((s) => (["rounded", "circle"] as const).map((sh) => (
            <IconTile key={s + sh} icon="globe" tone={t} size={s} shape={sh} />
          )))}
        </div>
      ))}
    </div>
  ),
};
