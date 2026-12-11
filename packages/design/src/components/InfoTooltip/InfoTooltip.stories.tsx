import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label } from "../Label/Label.tsx";
import { InfoTooltip } from "./InfoTooltip.tsx";

const meta = {
  title: "Components/InfoTooltip",
  component: InfoTooltip,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A small info button beside a label that shows a sentence of help on hover or keyboard focus: what a field means, where a value comes from. Keep the text plain; a tooltip cannot hold a link or a button. Do not hide anything the viewer needs to complete a task in a tooltip: put it in a Field hint.",
      },
    },
  },
  args: {
    label: "About failure domains",
    children: "Machines in a failure domain claim only hosts labelled with the same topology.kubernetes.io/zone.",
  },
} satisfies Meta<typeof InfoTooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="flex items-center gap-1 pt-16">
      <Label>Failure domain</Label>
      <InfoTooltip {...args} />
    </div>
  ),
};

export const Open: Story = { args: { defaultOpen: true }, render: Default.render };

export const WithCode: Story = {
  args: {
    defaultOpen: true,
    label: "About the provider ID",
    children: (
      <>
        Set when the host reaches Ready, as <code>b7://capi-system/bmh-r12-02</code>.
      </>
    ),
  },
  render: (args) => (
    <div className="flex items-center gap-1 pt-16">
      <Label>Provider ID</Label>
      <InfoTooltip {...args} />
    </div>
  ),
};
