import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "../Checkbox/Checkbox.tsx";
import { Input } from "../Input/Input.tsx";
import { Label } from "./Label.tsx";

const meta = {
  title: "Components/Label",
  component: Label,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The name of a form control, linked to it with `htmlFor` so a click focuses the control and assistive technology reads the name. Use Field for a control with hint or error text: it renders the Label for you.",
      },
    },
  },
  args: { children: "Hostname", htmlFor: "label-host" },
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="grid max-w-sm gap-1">
      <Label {...args} />
      <Input id="label-host" defaultValue="bmh-r12-04" />
    </div>
  ),
};

export const WithCheckbox: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="label-insecure" />
      <Label htmlFor="label-insecure">Power off the host when it is released</Label>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="label-disabled" disabled className="peer" />
      <Label htmlFor="label-disabled">Wipe disks on release</Label>
    </div>
  ),
};
