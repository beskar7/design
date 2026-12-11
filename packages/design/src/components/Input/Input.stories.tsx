import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./Input.tsx";

const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A single-line text control. Use the mono variant for identifiers the viewer types or pastes: a BMC address, a MAC, a provider ID. Always give it a name: wrap it in Field, which wires the label, hint and error. Never use it for a BMC password in a story or an example.",
      },
    },
  },
  args: { placeholder: "bmh-r12-04", "aria-label": "Hostname", variant: "default" },
  argTypes: { variant: { control: "inline-radio", options: ["default", "mono"] } },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mono: Story = {
  args: { variant: "mono", defaultValue: "https://10.20.0.42", "aria-label": "BMC address" },
};

export const Invalid: Story = {
  args: { defaultValue: "BMH_R12_04", "aria-invalid": true, "aria-label": "Hostname" },
};

export const Disabled: Story = {
  args: { variant: "mono", defaultValue: "b7://capi-system/bmh-r12-02", disabled: true, "aria-label": "Provider ID" },
};
