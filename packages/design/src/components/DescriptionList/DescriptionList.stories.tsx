import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatusBadge } from "../StatusBadge/StatusBadge.tsx";
import { DescriptionDetails, DescriptionList, DescriptionTerm } from "./DescriptionList.tsx";

const meta = {
  title: "Components/DescriptionList",
  component: DescriptionList,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Key/value pairs for the details of one resource: a PhysicalHost's BMC address, zone and consumer, a Beskar7Machine's provider ID. Keys are muted; values are set in DM Mono and wrap anywhere. Mark a value `mono: false` when it is words or a StatusBadge. Use a Table, not this, to compare many resources.",
      },
    },
  },
  args: {
    items: [
      { term: "BMC", value: "https://10.20.0.42" },
      { term: "Zone", value: "rack-a" },
      { term: "Consumer", value: "k3s-md-7xq2c" },
      { term: "Provider ID", value: "b7://capi-system/bmh-r12-02" },
    ],
  },
} satisfies Meta<typeof DescriptionList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithStatus: Story = {
  args: {
    items: [
      { term: "State", value: <StatusBadge state="InUse" />, mono: false },
      { term: "Power", value: "On", mono: false },
      { term: "BMC", value: "https://10.20.0.42" },
      { term: "Target disk", value: "/dev/disk/by-path/pci-0000:3b:00.0-nvme-1" },
    ],
  },
};

export const Composed: Story = {
  args: { items: undefined },
  render: () => (
    <DescriptionList>
      <DescriptionTerm>Host</DescriptionTerm>
      <DescriptionDetails>bmh-r12-04</DescriptionDetails>
      <DescriptionTerm>CPU</DescriptionTerm>
      <DescriptionDetails>2 x 32 cores, x86_64</DescriptionDetails>
      <DescriptionTerm>Memory</DescriptionTerm>
      <DescriptionDetails>512 GiB</DescriptionDetails>
      <DescriptionTerm>Inspected</DescriptionTerm>
      <DescriptionDetails mono={false}>4 minutes ago</DescriptionDetails>
    </DescriptionList>
  ),
};
