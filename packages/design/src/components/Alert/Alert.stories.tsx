import type { Meta, StoryObj } from "@storybook/react-vite";
import { tones } from "../../tokens/index.ts";
import { Button } from "../Button/Button.tsx";
import { Alert } from "./Alert.tsx";

const meta = {
  title: "Components/Alert",
  component: Alert,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A message about the state of the page or of one resource: a BMC that stopped answering, an inspection that failed, a host that cannot be claimed. A plate in the tone sits beside a title and one sentence that says what went wrong and how to fix it. Warning and error tint the ground. Set `live` only for an alert the page adds in response to something. Use a Toast for a passing confirmation, and StatusBadge for a state in a list.",
      },
    },
  },
  args: {
    tone: "warning",
    title: "BMC unreachable",
    children: "https://10.20.0.42 has not answered for 4 minutes. Check the BMC network, then re-run inspection.",
  },
  argTypes: { tone: { control: "select", options: tones } },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Tones: Story = {
  render: () => (
    <div className="grid max-w-xl gap-3">
      <Alert tone="ready" title="Provisioned">
        bmh-r12-04 wrote the target image and reported back. k3s-md-7xq2c is Ready.
      </Alert>
      <Alert tone="progress" title="Inspecting">
        bmh-r12-02 booted the inspector over iPXE. The hardware report usually arrives within two minutes.
      </Alert>
      <Alert tone="claimed" title="Claimed">
        bmh-r12-04 is InUse by k3s-md-7xq2c in rack-a.
      </Alert>
      <Alert tone="idle" title="No zone label">
        Add topology.kubernetes.io/zone to the PhysicalHost so machines in a failure domain can claim it.
      </Alert>
      <Alert tone="warning" title="BMC unreachable">
        https://10.20.0.42 has not answered for 4 minutes. Check the BMC network, then re-run inspection.
      </Alert>
      <Alert tone="error" title="Provisioning failed">
        The image digest did not match. Check spec.image on the Beskar7Machine and re-create the machine.
      </Alert>
    </div>
  ),
};

export const WithAction: Story = {
  render: () => (
    <Alert
      tone="error"
      title="Inspection timed out"
      className="max-w-xl"
      action={
        <Button size="sm" variant="secondary">
          Re-run inspection
        </Button>
      }
    >
      bmh-r12-04 did not post a hardware report within 10 minutes. Check the host boots from the network.
    </Alert>
  ),
};

export const TitleOnly: Story = { args: { tone: "ready", title: "Host enrolled", children: undefined } };
