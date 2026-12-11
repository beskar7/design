import type { Meta, StoryObj } from "@storybook/react-vite";
import { Boxes, LayoutGrid, Server } from "lucide-react";
import {
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  DescriptionList,
  Logo,
  PageHeader,
  Phases,
  Sidebar,
  SidebarItem,
  SidebarSection,
  StatTile,
  StatusBadge,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../index.ts";

const meta = {
  title: "Pages/Console",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "An operator console composed only of the package's components. Beskar7 has no console today; this is the proposal the Console decks draw.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const hosts = [
  { name: "bmh-r12-01", state: "Available", zone: "rack-a", consumer: "", bmc: "https://10.20.0.41" },
  { name: "bmh-r12-02", state: "Ready", zone: "rack-a", consumer: "k3s-cp-9fk2d", bmc: "https://10.20.0.42" },
  { name: "bmh-r12-03", state: "Inspecting", zone: "rack-b", consumer: "k3s-md-4mz8p", bmc: "https://10.20.0.43" },
  { name: "bmh-r12-04", state: "InUse", zone: "rack-b", consumer: "k3s-md-7xq2c", bmc: "https://10.20.0.44" },
  { name: "bmh-r12-05", state: "Error", zone: "rack-a", consumer: "", bmc: "https://10.20.0.45" },
];

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[720px] bg-bg">
      <Sidebar
        className="hidden h-auto md:flex"
        header={<Logo className="h-6" />}
        footer={<span className="font-mono">capi-system · v0.13.0</span>}
      >
        <SidebarSection title="Inventory">
          <SidebarItem href="#" icon={<Server aria-hidden />} active>
            PhysicalHosts
          </SidebarItem>
          <SidebarItem href="#" icon={<LayoutGrid aria-hidden />}>
            Beskar7Machines
          </SidebarItem>
          <SidebarItem href="#" icon={<Boxes aria-hidden />}>
            Clusters
          </SidebarItem>
        </SidebarSection>
      </Sidebar>
      <main className="grid min-w-0 flex-1 content-start gap-6 p-6 md:p-8">{children}</main>
    </div>
  );
}

export const Hosts: Story = {
  render: () => (
    <Shell>
      <PageHeader
        title="PhysicalHosts"
        description="Bare-metal hosts enrolled in capi-system."
        breadcrumbs={<Breadcrumbs items={[{ label: "capi-system", href: "#" }, { label: "PhysicalHosts" }]} />}
        actions={<Button>Enroll host</Button>}
      />
      <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(180px,1fr))]">
        <StatTile label="Hosts" value={38} detail="2 zones" />
        <StatTile label="Ready" value={31} tone="ready" />
        <StatTile label="Claimed" value={33} tone="claimed" detail="by 4 clusters" />
        <StatTile label="Errors" value={1} tone="error" delta="+1 since 09:00" deltaTone="error" />
      </div>
      <Table aria-label="PhysicalHosts">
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
              <TableCell className="font-mono">{h.name}</TableCell>
              <TableCell>
                <StatusBadge state={h.state} />
              </TableCell>
              <TableCell className="font-mono">{h.zone}</TableCell>
              <TableCell className="font-mono">{h.consumer || "None"}</TableCell>
              <TableCell className="font-mono">{h.bmc}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Shell>
  ),
};

export const HostDetail: Story = {
  render: () => (
    <Shell>
      <PageHeader
        mono
        title="bmh-r12-03"
        status={<StatusBadge state="Inspecting" />}
        description="Claimed by k3s-md-4mz8p · rack-b"
        breadcrumbs={<Breadcrumbs items={[{ label: "PhysicalHosts", href: "#" }, { label: "bmh-r12-03" }]} />}
        actions={
          <>
            <Button variant="secondary">Re-run inspection</Button>
            <Button variant="danger">Release host</Button>
          </>
        }
      />
      <Phases current="Inspecting" />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Host</CardTitle>
          </CardHeader>
          <CardContent>
            <DescriptionList
              items={[
                { term: "BMC", value: "https://10.20.0.43" },
                { term: "Power", value: "On" },
                { term: "Zone", value: "rack-b" },
                { term: "Consumer", value: "capi-system/k3s-md-4mz8p" },
                { term: "Boot MAC", value: "3c:ec:ef:41:9a:02" },
              ]}
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Inspection report</CardTitle>
          </CardHeader>
          <CardContent>
            <DescriptionList
              items={[
                { term: "CPUs", value: "2 × Intel Xeon Silver 4314, 64 threads" },
                { term: "Memory", value: "256 GiB" },
                { term: "Disks", value: "nvme0n1 960 GB · sda 3.84 TB" },
                { term: "NICs", value: "eno1 25 Gb/s · eno2 25 Gb/s" },
              ]}
            />
          </CardContent>
        </Card>
      </div>
    </Shell>
  ),
};
