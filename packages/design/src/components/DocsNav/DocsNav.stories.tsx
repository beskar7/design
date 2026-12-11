import type { Meta, StoryObj } from "@storybook/react-vite";
import { DocsNav } from "./DocsNav.tsx";

const meta = {
  title: "Patterns/DocsNav",
  component: DocsNav,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          'The docs sidebar: groups with an overline title and a tree of pages. The current page sits on the surface tone beside an accent plate with `aria-current="page"`; child pages indent under a hairline. Pass `onNavigate` for a host that routes on the client. Use Sidebar, not this, in the console.',
      },
    },
  },
  args: {
    groups: [
      {
        title: "Get started",
        items: [
          { label: "Overview", href: "#overview" },
          { label: "Quick start", href: "#quick-start" },
          { label: "Install with clusterctl", href: "#install" },
        ],
      },
      {
        title: "Resources",
        items: [
          {
            label: "PhysicalHost",
            href: "#physicalhost",
            items: [
              { label: "Enrolling a host", href: "#enroll" },
              { label: "Inspection", href: "#inspection", current: true },
              { label: "BMC TLS", href: "#bmc-tls" },
            ],
          },
          { label: "Beskar7Machine", href: "#machine" },
          { label: "Beskar7Cluster", href: "#cluster" },
        ],
      },
      {
        title: "Operate",
        items: [
          { label: "Metrics", href: "#metrics" },
          { label: "Troubleshooting", href: "#troubleshooting" },
        ],
      },
    ],
  },
  decorators: [
    (Story) => (
      <div className="flex h-[640px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DocsNav>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
