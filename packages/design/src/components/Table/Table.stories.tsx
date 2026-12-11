import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../Badge/Badge.tsx";
import { EmptyState } from "../EmptyState/EmptyState.tsx";
import { StatusBadge } from "../StatusBadge/StatusBadge.tsx";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./Table.tsx";

const meta = {
  title: "Components/Table",
  component: Table,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Compares many resources of one kind: the PhysicalHosts in a namespace, the Beskar7Machines of a cluster. Headings are mono overlines; identifiers go in `mono` cells; states are StatusBadges. The frame scrolls sideways on a narrow screen rather than wrapping cells. Use a DescriptionList for the details of a single resource, and show an EmptyState instead of an empty table.",
      },
    },
  },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

const hosts = [
  { name: "bmh-r12-01", state: "Available", zone: "rack-a", consumer: "", bmc: "https://10.20.0.41" },
  { name: "bmh-r12-02", state: "Ready", zone: "rack-a", consumer: "k3s-cp-9fk2d", bmc: "https://10.20.0.42" },
  { name: "bmh-r12-03", state: "Inspecting", zone: "rack-b", consumer: "k3s-md-4mz8p", bmc: "https://10.20.0.43" },
  { name: "bmh-r12-04", state: "InUse", zone: "rack-b", consumer: "k3s-md-7xq2c", bmc: "https://10.20.0.44" },
  { name: "bmh-r12-05", state: "Error", zone: "rack-a", consumer: "", bmc: "https://10.20.0.45" },
];

function HostTable() {
  return (
    <Table aria-label="Physical hosts">
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>State</TableHead>
          <TableHead>Zone</TableHead>
          <TableHead>Consumer</TableHead>
          <TableHead>BMC</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {hosts.map((h) => (
          <TableRow key={h.name}>
            <TableCell mono>{h.name}</TableCell>
            <TableCell>
              <StatusBadge state={h.state} />
            </TableCell>
            <TableCell>
              <Badge>{h.zone}</Badge>
            </TableCell>
            <TableCell mono className={h.consumer ? undefined : "text-muted"}>
              {h.consumer || "None"}
            </TableCell>
            <TableCell mono>{h.bmc}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export const Default: Story = { render: () => <HostTable /> };

export const Narrow: Story = {
  render: () => (
    <div className="max-w-xs">
      <HostTable />
    </div>
  ),
};

export const Empty: Story = {
  render: () => (
    <EmptyState
      title="No hosts in capi-system"
      description="Create a PhysicalHost with its BMC address and a credentials Secret, and it shows up here."
    />
  ),
};
