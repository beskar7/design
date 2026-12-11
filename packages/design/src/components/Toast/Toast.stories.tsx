import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button.tsx";
import { toast } from "./toast.ts";
import { Toaster } from "./Toast.tsx";

const meta = {
  title: "Components/Toast",
  component: Toaster,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A short confirmation that an action went through: a host released, a label saved. Mount one Toaster near the app root and call `toast(message, tone)` from anywhere. The message is one finished sentence; it leaves after a few seconds, and stays while the pointer or focus is on it. An error toast interrupts a screen reader. Use an Alert, not a toast, for anything the viewer has to act on, because a toast goes away.",
      },
    },
  },
  args: { duration: 5000 },
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-3">
      <Button variant="secondary" onClick={() => toast("bmh-r12-04 released")}>
        Ready
      </Button>
      <Button variant="secondary" onClick={() => toast("bmh-r12-04 claimed by k3s-md-7xq2c", "claimed")}>
        Claimed
      </Button>
      <Button variant="secondary" onClick={() => toast("Inspection started on bmh-r12-02", "progress")}>
        Progress
      </Button>
      <Button variant="secondary" onClick={() => toast("BMC https://10.20.0.42 answered slowly", "warning")}>
        Warning
      </Button>
      <Button variant="secondary" onClick={() => toast("Could not reach https://10.20.0.42", "error")}>
        Error
      </Button>
      <Toaster {...args} />
    </div>
  ),
};
