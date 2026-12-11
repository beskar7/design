import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SegmentedControl } from "./SegmentedControl.tsx";

const meta = {
  title: "Components/SegmentedControl",
  component: SegmentedControl,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A single choice among two to four short options, shown all at once: which hosts a list shows, a time range, the boot mode. It is a radio group: arrow keys move the choice, and only the chosen option is in the tab order. Use a Select for longer lists, and Tabs to switch between views of a resource.",
      },
    },
  },
  args: {
    "aria-label": "Host state",
    value: "all",
    onChange: () => {},
    options: [
      { value: "all", label: "All" },
      { value: "Available", label: "Available" },
      { value: "InUse", label: "InUse" },
      { value: "Error", label: "Error" },
    ],
  },
} satisfies Meta<typeof SegmentedControl<string>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Render(args) {
    const [value, setValue] = React.useState(args.value);
    return <SegmentedControl {...args} value={value} onChange={setValue} />;
  },
};

export const Small: Story = {
  args: {
    "aria-label": "Time range",
    value: "1h",
    size: "sm",
    options: [
      { value: "15m", label: "15m" },
      { value: "1h", label: "1h" },
      { value: "24h", label: "24h" },
    ],
  },
  render: Default.render,
};

export const WithHints: Story = {
  args: {
    "aria-label": "Boot mode",
    value: "uefi",
    fill: true,
    className: "max-w-md",
    options: [
      { value: "uefi", label: "UEFI", hint: "iPXE over HTTP" },
      { value: "legacy", label: "Legacy BIOS", hint: "Not supported", disabled: true },
    ],
  },
  render: Default.render,
};
