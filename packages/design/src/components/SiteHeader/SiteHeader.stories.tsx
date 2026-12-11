import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button.tsx";
import { SiteHeader } from "./SiteHeader.tsx";

const meta = {
  title: "Patterns/SiteHeader",
  component: SiteHeader,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The header of the Beskar7 site and docs: the logo linked home, the primary links with the current page underlined in the accent line, a GitHub link, a theme toggle slot and actions. It wraps on a narrow screen. Pass the ThemeToggle in `themeToggle`. Use Sidebar, not this, inside the console.",
      },
    },
  },
  args: {
    links: [
      { label: "Docs", href: "#docs", current: true },
      { label: "Guides", href: "#guides" },
      { label: "API reference", href: "#api" },
      { label: "Releases", href: "#releases" },
    ],
    githubHref: "https://github.com/beskar7/beskar7",
    bordered: true,
  },
} satisfies Meta<typeof SiteHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithActions: Story = {
  args: {
    actions: (
      <Button size="sm" asChild>
        <a href="#quick-start">Get started</a>
      </Button>
    ),
  },
};

export const LogoOnly: Story = { args: { links: [], githubHref: undefined, bordered: false } };
