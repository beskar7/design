import type { Meta, StoryObj } from "@storybook/react-vite";
import { HardDrive, Network, Power, ScanSearch, ShieldCheck, Waypoints } from "lucide-react";
import { FeatureCell, FeatureGrid } from "./FeatureGrid.tsx";

const meta = {
  title: "Patterns/FeatureGrid",
  component: FeatureGrid,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Surface cells separated by hairlines, as many to a row as fit. Each FeatureCell has an optional icon and mono label, a title and a short paragraph. Use it for the handful of things a site page says about the project; for navigation, use cards with links.",
      },
    },
  },
  args: { minWidth: 260 },
} satisfies Meta<typeof FeatureGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <FeatureGrid {...args}>
      <FeatureCell icon={<Power />} label="Redfish" title="Power and boot over the BMC">
        Beskar7 sets a one-time network boot and powers the host on. Self-signed BMCs take a CA bundle, never an
        insecure default.
      </FeatureCell>
      <FeatureCell icon={<Network />} label="iPXE" title="Network boot, nonce-gated">
        Each boot is served once against a per-host nonce, and the inspector image loads from the manager.
      </FeatureCell>
      <FeatureCell icon={<ScanSearch />} label="Inspector" title="Hardware reported, not guessed">
        Cores, memory, disks and NICs post back to the PhysicalHost before a machine claims it.
      </FeatureCell>
      <FeatureCell icon={<HardDrive />} label="Image" title="Digest-pinned whole-disk writes">
        The target OS image is resolved to a digest and written to the selected disk.
      </FeatureCell>
      <FeatureCell icon={<Waypoints />} label="Zones" title="Failure domains from rack labels">
        Hosts labelled with topology.kubernetes.io/zone become the cluster&apos;s failure domains.
      </FeatureCell>
      <FeatureCell icon={<ShieldCheck />} label="Callbacks" title="Signed, per-host callbacks">
        Every callback carries the host&apos;s bearer token; every status-driving annotation is signed.
      </FeatureCell>
    </FeatureGrid>
  ),
};

export const Numbered: Story = {
  render: () => (
    <FeatureGrid minWidth={220}>
      {["Enrolling", "Inspecting", "Deploying", "Ready"].map((s, i) => (
        <FeatureCell key={s} label={String(i + 1).padStart(2, "0")} title={s} />
      ))}
    </FeatureGrid>
  ),
};
