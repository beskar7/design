import type { Meta, StoryObj } from "@storybook/react-vite";
import { Gauge } from "./Gauge.tsx";

const meta = {
  title: "Components/Gauge",
  component: Gauge,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A horizontal capacity meter: hosts claimed out of a pool, a disk filled. The label and the reading in words sit above the track; the fill takes a tone and turns to warning past `warnAt`. Use it for a share of a whole; for a count, use StatTile; for steps of a run, use PlateBar.",
      },
    },
  },
  args: { label: "Hosts claimed", value: 27, max: 38 },
  argTypes: {
    tone: { control: "select", options: ["ready", "progress", "claimed", "idle", "warning", "error", "unknown"] },
    warnAt: { control: { type: "range", min: 0, max: 1, step: 0.05 } },
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Gauge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ByZone: Story = {
  render: () => (
    <div className="grid gap-4">
      <Gauge label="rack-a" value={11} max={12} warnAt={0.85} valueText="11 of 12 claimed" />
      <Gauge label="rack-b" value={9} max={14} warnAt={0.85} valueText="9 of 14 claimed" />
      <Gauge label="rack-c" value={7} max={12} warnAt={0.85} valueText="7 of 12 claimed" />
    </div>
  ),
};

export const Tones: Story = {
  render: () => (
    <div className="grid gap-4">
      <Gauge label="Ready" value={31} max={38} tone="ready" />
      <Gauge label="Inspecting" value={4} max={38} tone="progress" />
      <Gauge label="Error" value={1} max={38} tone="error" />
    </div>
  ),
};

export const Empty: Story = {
  args: { label: "Hosts claimed in rack-d", value: 0, max: 0, valueText: "No hosts enrolled" },
};
