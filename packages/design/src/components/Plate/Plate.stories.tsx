import type { Meta, StoryObj } from "@storybook/react-vite";
import { tones } from "../../tokens/index.ts";
import { Plate } from "./Plate.tsx";

const meta = {
  title: "Components/Plate",
  component: Plate,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The plate is the status glyph: the top face of a plate of the mark, in a state's colour. Use it beside the words it colours, as StatusBadge does; never alone, and never as decoration.",
      },
    },
  },
  args: { tone: "ready", size: 12, pulse: false },
  argTypes: { tone: { control: "select", options: tones } },
} satisfies Meta<typeof Plate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Tones: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      {tones.map((t) => (
        <span key={t} className="inline-flex items-center gap-2 text-label text-ink">
          <Plate tone={t} />
          {t}
        </span>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-end gap-4">
      {[12, 16, 24, 48].map((s) => (
        <Plate key={s} tone="claimed" size={s} />
      ))}
    </div>
  ),
};
