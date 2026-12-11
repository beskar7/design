import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlateBar, PlateField, PlateStack } from "./PlateStack.tsx";

const meta = {
  title: "Patterns/PlateStack",
  component: PlateStack,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The brand's pattern element, built from the mark's isometric plates at a slope of 1.63. PlateStack is a stack of plates that can drop in once or loop as a loader (a named status, still under reduced motion). PlateField is a seeded lattice of plates for hero and section backgrounds, dense at one edge and fading toward the copy; it is decorative. PlateBar is a progress bar of plates for provisioning steps. Use the Plate glyph, not these, beside a status word; use Gauge, not PlateBar, for a capacity reading.",
      },
    },
  },
  args: { count: 3, palette: "theme", motion: "none", size: 64 },
  argTypes: {
    palette: { control: "inline-radio", options: ["theme", "steel", "forge"] },
    motion: { control: "inline-radio", options: ["none", "drop", "cycle"] },
    count: { control: { type: "range", min: 1, max: 7, step: 1 } },
  },
} satisfies Meta<typeof PlateStack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Palettes: Story = {
  render: () => (
    <div className="flex flex-wrap items-end gap-10">
      <PlateStack size={72} />
      <PlateStack size={72} palette="forge" />
      <div className="rounded-base bg-deep p-4">
        <PlateStack size={72} palette="steel" />
      </div>
      <PlateStack size={72} count={5} />
    </div>
  ),
};

export const DropIn: Story = {
  args: { motion: "drop", size: 96 },
  parameters: { docs: { description: { story: "Plates land bottom first, once. Re-render to replay." } } },
};

export const Loader: Story = {
  render: () => (
    <div className="flex items-center gap-3 text-label text-sub">
      <PlateStack motion="cycle" size={28} label="Inspecting bmh-r12-04" />
      Inspecting bmh-r12-04
    </div>
  ),
};

export const Field: Story = {
  render: () => (
    <div className="relative h-80 overflow-hidden rounded-base border border-line bg-bg">
      <PlateField className="absolute inset-0" />
      <div className="relative max-w-sm p-8">
        <p className="m-0 text-overline uppercase text-muted">Bare metal, by the API</p>
        <p className="m-0 mt-2 text-h3 text-ink">Hosts enroll over Redfish and boot over iPXE.</p>
      </div>
    </div>
  ),
};

export const FieldFades: Story = {
  render: () => (
    <div className="grid gap-4 sm:grid-cols-2">
      {(["right", "left", "top", "bottom"] as const).map((fade) => (
        <div key={fade} className="relative h-40 overflow-hidden rounded-base border border-line bg-bg">
          <PlateField fade={fade} seed={4} size={56} className="absolute inset-0" />
          <span className="relative m-3 inline-block rounded-sm bg-surface px-2 py-1 font-mono text-overline text-sub">
            fade=&quot;{fade}&quot;
          </span>
        </div>
      ))}
    </div>
  ),
};

export const Bar: Story = {
  render: () => (
    <div className="grid max-w-md gap-6">
      <div className="grid gap-2">
        <span className="text-label text-ink">k3s-md-7xq2c · Deploying</span>
        <PlateBar total={4} done={2} aria-label="Provisioning k3s-md-7xq2c" valueText="Deploying, step 3 of 4" />
      </div>
      <div className="grid gap-2">
        <span className="text-label text-ink">k3s-md-9fw4r · Failed</span>
        <PlateBar total={4} done={1} failed aria-label="Provisioning k3s-md-9fw4r" />
      </div>
      <div className="grid gap-2">
        <span className="text-label text-ink">MachineDeployment k3s-md · 6 of 8 Provisioned</span>
        <PlateBar total={8} done={6} size={24} aria-label="Rollout of k3s-md" />
      </div>
    </div>
  ),
};
