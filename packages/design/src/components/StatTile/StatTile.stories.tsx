import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatTile } from "./StatTile.tsx";

const meta = {
  title: "Components/StatTile",
  component: StatTile,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "One reading in a summary band: a label, a large number, and an optional unit, context line and delta. A tone adds a bar and a plate; the number stays in ink and the label says what it counts. Use a row of tiles at the top of a fleet or cluster page; for a share of a whole, use Gauge.",
      },
    },
  },
  args: { label: "Hosts", value: 38, unit: "hosts", detail: "31 Ready · 4 Inspecting · 1 Error" },
  argTypes: {
    tone: {
      control: "select",
      options: [undefined, "ready", "progress", "claimed", "idle", "warning", "error", "unknown"],
    },
    deltaTone: {
      control: "select",
      options: [undefined, "ready", "progress", "claimed", "idle", "warning", "error", "unknown"],
    },
  },
} satisfies Meta<typeof StatTile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Tones: Story = {
  render: () => (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <StatTile label="Ready" value={31} tone="ready" delta="+3 since 09:00" deltaTone="ready" />
      <StatTile label="Inspecting" value={4} tone="progress" detail="rack-a, rack-c" />
      <StatTile label="InUse" value={27} tone="claimed" detail="by 3 clusters" />
      <StatTile label="Error" value={1} tone="error" detail="bmh-r12-04: BMC unreachable" />
    </div>
  ),
};

export const Mono: Story = {
  args: { label: "Manager", value: "v0.13.0", unit: undefined, detail: "ghcr.io/beskar7/manager", mono: true },
};

export const SummaryBand: Story = {
  render: () => (
    <div className="grid gap-3 sm:grid-cols-3">
      <StatTile label="Hosts" value={38} detail="31 Ready" />
      <StatTile label="Machines" value={27} detail="25 Provisioned · 2 Provisioning" />
      <StatTile label="Zones" value={3} detail="rack-a, rack-b, rack-c" />
    </div>
  ),
};
