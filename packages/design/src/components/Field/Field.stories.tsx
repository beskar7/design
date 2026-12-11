import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "../Input/Input.tsx";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../Select/Select.tsx";
import { Field } from "./Field.tsx";

const meta = {
  title: "Components/Field",
  component: Field,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A labelled form control with optional hint and error text. Field passes the control its id, `aria-describedby` (the hint, then the error) and `aria-invalid`, so pass it one control element, or a render function for a control that needs the props elsewhere. The error says what is wrong and how to fix it. Use a bare Label only for a checkbox or switch beside its text.",
      },
    },
  },
  args: {
    id: "field-host",
    label: "Hostname",
    hint: "Lowercase letters, digits and dashes.",
    children: <Input defaultValue="bmh-r12-04" />,
  },
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Required: Story = {
  args: {
    id: "field-bmc",
    label: "BMC address",
    required: true,
    hint: "The Redfish endpoint, with https://.",
    children: <Input variant="mono" placeholder="https://10.20.0.42" />,
  },
};

export const WithError: Story = {
  args: {
    id: "field-bmc-error",
    label: "BMC address",
    hint: "The Redfish endpoint, with https://.",
    error: "Use https://. The controller never sends BMC credentials over plain http.",
    children: <Input variant="mono" defaultValue="http://10.20.0.42" />,
  },
};

export const WithSelect: Story = {
  args: {
    id: "field-zone",
    label: "Zone",
    hint: "Machines in this failure domain claim only hosts with this zone label.",
    children: (control) => (
      <Select defaultValue="rack-a">
        <SelectTrigger {...control}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="rack-a">rack-a</SelectItem>
          <SelectItem value="rack-b">rack-b</SelectItem>
        </SelectContent>
      </Select>
    ),
  },
};
