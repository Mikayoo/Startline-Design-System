import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SegmentedControl } from "./SegmentedControl";

const plan = [{ value: "now", label: "Now" }, { value: "soon", label: "Soon" }, { value: "later", label: "Later" }];
const profile = [{ value: "details", label: "Details" }, { value: "priorities", label: "Priorities" }, { value: "household", label: "Household" }, { value: "privacy", label: "Privacy" }];

const meta = {
  title: "Components/Segmented control",
  component: SegmentedControl,
  tags: ["autodocs"],
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/TiHKqEUApUi1FNNtRGzAC7/Startline?node-id=1022-5706" } },
  args: { options: plan, value: "now", size: "md", "aria-label": "Plan timeframe" },
  argTypes: { size: { control: "inline-radio", options: ["md", "sm"] } },
  render: function Render(args) {
    const [value, setValue] = React.useState(args.value);
    return <div className="max-w-sm"><SegmentedControl {...args} value={value} onValueChange={setValue} /></div>;
  },
} satisfies Meta<typeof SegmentedControl>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Options=3, Size=MD (My Path). */
export const ThreeOptions: Story = {};
/** Options=4, Size=SM (Profile). */
export const ProfileTabs: Story = { args: { options: profile, value: "details", size: "sm", "aria-label": "Profile section" } };
export const TwoOptions: Story = { args: { options: plan.slice(0, 2), "aria-label": "Plan timeframe" } };
/** Right-to-left: order and arrow keys follow reading direction. */
export const RightToLeft: Story = { decorators: [(Story) => <div dir="rtl" lang="ar"><Story /></div>], args: { options: [{ value: "now", label: "الآن" }, { value: "soon", label: "قريبًا" }, { value: "later", label: "لاحقًا" }] } };
