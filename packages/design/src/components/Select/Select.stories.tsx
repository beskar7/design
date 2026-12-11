import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./Select.tsx";

const meta = {
  title: "Components/Select",
  component: Select,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Picks one value from a list too long for a SegmentedControl: a zone, a target disk, a namespace. The trigger is drawn like Input; use `mono` for identifiers. Give the trigger a name, through Field or `aria-label`. Use a SegmentedControl for two to four short options.",
      },
    },
  },
  args: { defaultValue: "rack-a" },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Select {...args}>
      <SelectTrigger aria-label="Zone" className="max-w-xs">
        <SelectValue placeholder="Pick a zone" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="rack-a">rack-a</SelectItem>
        <SelectItem value="rack-b">rack-b</SelectItem>
        <SelectItem value="rack-c" disabled>
          rack-c (no Available hosts)
        </SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const Placeholder: Story = {
  args: { defaultValue: undefined },
  render: Default.render,
};

export const Mono: Story = {
  render: () => (
    <Select defaultValue="nvme0n1">
      <SelectTrigger mono aria-label="Target disk" className="max-w-sm">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>NVMe</SelectLabel>
          <SelectItem value="nvme0n1" className="font-mono text-mono">
            /dev/nvme0n1
          </SelectItem>
          <SelectItem value="nvme1n1" className="font-mono text-mono">
            /dev/nvme1n1
          </SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>SATA</SelectLabel>
          <SelectItem value="sda" className="font-mono text-mono">
            /dev/sda
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Select defaultValue="capi-system" disabled>
      <SelectTrigger aria-label="Namespace" className="max-w-xs">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="capi-system">capi-system</SelectItem>
      </SelectContent>
    </Select>
  ),
};
