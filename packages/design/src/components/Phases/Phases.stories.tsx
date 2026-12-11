import type { Meta, StoryObj } from "@storybook/react-vite";
import { Phases } from "./Phases.tsx";

const meta = {
  title: "Components/Phases",
  component: Phases,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The provisioning path of a PhysicalHost, Enrolling → Inspecting → Deploying → Ready, as numbered segments: done ones underlined in the ready green, the current one in the accent, a failed one on the danger tint. Pass the host's state as `current`. Use it on a host or machine detail page; in a table row, use StatusBadge.",
      },
    },
  },
  args: { current: "Inspecting", failed: false, complete: false },
  argTypes: {
    current: { control: "inline-radio", options: ["Enrolling", "Inspecting", "Deploying", "Ready"] },
  },
} satisfies Meta<typeof Phases>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <div className="grid gap-4">
      <Phases current="Enrolling" aria-label="bmh-r12-01" />
      <Phases current="Deploying" aria-label="bmh-r12-02" />
      <Phases current="Ready" complete aria-label="bmh-r12-03" />
      <Phases current="Inspecting" failed aria-label="bmh-r12-04" />
    </div>
  ),
};

export const WithDetails: Story = {
  args: {
    current: undefined,
    phases: [
      { label: "Enrolling", detail: "BMC https://10.20.0.42", state: "done" },
      { label: "Inspecting", detail: "16 cores · 128 GiB", state: "done" },
      { label: "Deploying", detail: "Writing image to /dev/nvme0n1", state: "current" },
      { label: "Ready", detail: "b7://capi-system/bmh-r12-02" },
    ],
  },
};

export const MachinePhases: Story = {
  args: {
    phases: ["Pending", "Inspecting", "Provisioning", "Provisioned"],
    current: "Provisioning",
    "aria-label": "Beskar7Machine k3s-md-7xq2c",
  },
};
