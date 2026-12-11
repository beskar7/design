import type { Meta, StoryObj } from "@storybook/react-vite";
import { Boxes, Cpu, LayoutGrid, Network, Server } from "lucide-react";
import { Logo } from "../Logo/Logo.tsx";
import { Sidebar, SidebarItem, SidebarSection } from "./Sidebar.tsx";

const meta = {
  title: "Components/Sidebar",
  component: Sidebar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          'The console\'s navigation column on the side surface: an optional header, labelled sections of items, an optional footer. The active item sits on the surface tone with the accent line on its left and `aria-current="page"`. Items take `href`, or `asChild` for a router Link. Use it for the console shell; for the docs tree, use DocsNav.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="h-[560px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Sidebar
      {...args}
      header={<Logo className="h-6" />}
      footer={
        <>
          <span className="font-mono">mgmt · capi-system</span>
          <span className="font-mono">v0.13.0</span>
        </>
      }
    >
      <SidebarSection>
        <SidebarItem href="#overview" icon={<LayoutGrid />}>
          Overview
        </SidebarItem>
      </SidebarSection>
      <SidebarSection title="Inventory">
        <SidebarItem href="#hosts" icon={<Server />} count={38} active>
          PhysicalHosts
        </SidebarItem>
        <SidebarItem href="#zones" icon={<Network />} count={3}>
          Zones
        </SidebarItem>
      </SidebarSection>
      <SidebarSection title="Clusters">
        <SidebarItem href="#clusters" icon={<Boxes />} count={3}>
          Beskar7Clusters
        </SidebarItem>
        <SidebarItem href="#machines" icon={<Cpu />} count={27}>
          Beskar7Machines
        </SidebarItem>
      </SidebarSection>
    </Sidebar>
  ),
};

export const Minimal: Story = {
  render: () => (
    <Sidebar>
      <SidebarSection title="Inventory">
        <SidebarItem href="#hosts" active>
          PhysicalHosts
        </SidebarItem>
        <SidebarItem href="#machines">Beskar7Machines</SidebarItem>
      </SidebarSection>
    </Sidebar>
  ),
};
