import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatusBadge } from "./StatusBadge.tsx";

const meta = {
  title: "Components/StatusBadge",
  component: StatusBadge,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The state of a PhysicalHost, a Beskar7Machine or a provisioning run: a plate in the state's colour beside its name, written exactly as the API writes it. Pass the raw state; the tone is looked up. Progress states pulse. Use Badge, not this, for counts and labels.",
      },
    },
  },
  args: { state: "Ready" },
} satisfies Meta<typeof StatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const HostStates: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-4">
      {["Enrolling", "Available", "InUse", "Inspecting", "Deploying", "Ready", "Error", "Unknown"].map((s) => (
        <StatusBadge key={s} state={s} />
      ))}
    </div>
  ),
};

export const MachinePhases: Story = {
  render: () => (
    <div className="flex flex-wrap gap-6">
      {["Pending", "Inspecting", "Provisioning", "Provisioned", "Failed"].map((s) => (
        <StatusBadge key={s} state={s} />
      ))}
    </div>
  ),
};

export const Warning: Story = {
  render: () => (
    <StatusBadge state="Degraded" tone="warning">
      BMC unreachable
    </StatusBadge>
  ),
};
