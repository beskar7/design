import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button.tsx";
import { DescriptionList } from "../DescriptionList/DescriptionList.tsx";
import { StatusBadge } from "../StatusBadge/StatusBadge.tsx";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./Card.tsx";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A surface that groups the details of one thing: a PhysicalHost's hardware, a Beskar7Machine's provisioning run, a cluster's endpoint. CardHeader holds the title and, on the right, a status or an action; CardFooter holds the actions under a hairline. The inset variant sits one tone down, for a card inside a panel. Do not nest cards on the same tone, and do not use a card to frame a whole page.",
      },
    },
  },
  args: { variant: "default" },
  argTypes: { variant: { control: "inline-radio", options: ["default", "inset"] } },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Card {...args} className="max-w-lg">
      <CardHeader>
        <CardTitle>bmh-r12-04</CardTitle>
        <StatusBadge state="InUse" />
      </CardHeader>
      <CardContent>
        <DescriptionList
          items={[
            { term: "BMC", value: "https://10.20.0.42" },
            { term: "Zone", value: "rack-a" },
            { term: "Consumer", value: "k3s-md-7xq2c" },
            { term: "Provider ID", value: "b7://capi-system/bmh-r12-04" },
          ]}
        />
      </CardContent>
      <CardFooter>
        <Button variant="secondary">Re-run inspection</Button>
        <Button variant="danger">Release host</Button>
      </CardFooter>
    </Card>
  ),
};

export const Inset: Story = {
  render: () => (
    <Card variant="inset" className="max-w-lg">
      <CardHeader>
        <CardTitle>Hardware</CardTitle>
      </CardHeader>
      <CardContent>
        <DescriptionList
          items={[
            { term: "CPU", value: "2 x 32 cores, x86_64" },
            { term: "Memory", value: "512 GiB" },
            { term: "Disks", value: "2 x 3.84 TB NVMe" },
          ]}
        />
      </CardContent>
    </Card>
  ),
};

export const TextOnly: Story = {
  render: () => (
    <Card className="max-w-lg">
      <CardHeader>
        <CardTitle>Failure domains</CardTitle>
      </CardHeader>
      <CardContent className="text-sub">
        Beskar7Cluster publishes one failure domain per topology.kubernetes.io/zone label it finds on a PhysicalHost.
      </CardContent>
    </Card>
  ),
};
