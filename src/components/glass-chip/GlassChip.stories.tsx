import type { Meta, StoryObj } from "@storybook/react-vite";
import { GlassChip } from "./GlassChip";

const meta = {
  title: "Components/Glass chip",
  component: GlassChip,
  tags: ["autodocs"],
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/TiHKqEUApUi1FNNtRGzAC7/Startline?node-id=1027-7573" } },
  args: { tone: "dark", icon: "pin", children: "Kitchener" },
  argTypes: { tone: { control: "inline-radio", options: ["dark", "light"] } },
  decorators: [(Story) => <div className="rounded-2xl bg-surface-brand p-8"><Story /></div>],
} satisfies Meta<typeof GlassChip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Dark: Story = {};
export const Light: Story = { args: { tone: "light" } };
export const TextOnly: Story = { args: { icon: undefined, children: "Last saved today, 9:40" } };

/** Same grid as Figma: Tone. */
export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-3">
      <GlassChip tone="dark" icon="pin">Kitchener</GlassChip>
      <GlassChip tone="light" icon="pin">Kitchener</GlassChip>
    </div>
  ),
};
