import type { Meta, StoryObj } from "@storybook/react-vite";
import { SiteFooter } from "./SiteFooter.tsx";

const meta = {
  title: "Patterns/SiteFooter",
  component: SiteFooter,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The footer of the Beskar7 site and docs, on the dark ground in both themes: the logo and a one-line description, link columns, and a bottom row for the licence and a note. Keep it to links; announcements go in AnnouncementBar.",
      },
    },
  },
  args: {
    tagline: "A Cluster API infrastructure provider for bare-metal hosts: Redfish, iPXE and an inspector image.",
    columns: [
      {
        title: "Project",
        links: [
          { label: "GitHub", href: "https://github.com/beskar7/beskar7" },
          { label: "Releases", href: "https://github.com/beskar7/beskar7/releases" },
          { label: "Inspector", href: "https://github.com/beskar7/beskar7-inspector" },
        ],
      },
      {
        title: "Docs",
        links: [
          { label: "Quick start", href: "#quick-start" },
          { label: "PhysicalHost", href: "#physicalhost" },
          { label: "Metrics", href: "#metrics" },
        ],
      },
      {
        title: "Community",
        links: [
          { label: "Issues", href: "https://github.com/beskar7/beskar7/issues" },
          { label: "Security policy", href: "https://github.com/beskar7/beskar7/security" },
        ],
      },
    ],
    legal: "Apache-2.0 · The Beskar7 authors",
    note: "v0.13.0",
  },
} satisfies Meta<typeof SiteFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Minimal: Story = { args: { columns: [], note: undefined } };
