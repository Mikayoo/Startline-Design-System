import type { Meta, StoryObj } from "@storybook/react-vite";
import { Note } from "./Note";

const tones = ["neutral", "brand", "warning", "error"] as const;
const meta = {
  title: "Components/Note",
  component: Note,
  tags: ["autodocs"],
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/TiHKqEUApUi1FNNtRGzAC7/Startline?node-id=1027-7242" } },
  args: { tone: "neutral", title: "You choose when to reach out.", children: "Saving a service doesn't contact it or book anything." },
  argTypes: { tone: { control: "inline-radio", options: tones } },
} satisfies Meta<typeof Note>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};
export const Brand: Story = { args: { tone: "brand", title: "Private by default.", children: "Documents and claim history are never shared." } };
export const Warning: Story = { args: { tone: "warning", title: "Startline hasn't booked this.", children: "Check the date and place against the original." } };
export const Error: Story = { args: { tone: "error", title: "Immediate danger?", children: "Call 911 if there's a threat to life or safety." } };
export const WithoutTitle: Story = { args: { title: undefined, children: "Every important date should link to where it came from." } };

/** Same grid as Figma: Tone. */
export const AllVariants: Story = {
  render: () => (
    <div className="flex max-w-sm flex-col gap-3 bg-surface-primary p-6">
      {tones.map((t) => (
        <Note key={t} tone={t} title="You choose when to reach out.">Saving a service doesn't contact it or book anything.</Note>
      ))}
    </div>
  ),
};
