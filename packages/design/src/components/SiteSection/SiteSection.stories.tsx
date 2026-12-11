import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button.tsx";
import { SiteSection } from "./SiteSection.tsx";

const meta = {
  title: "Patterns/SiteSection",
  component: SiteSection,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A full-width band of a site page, capped at the page measure: an optional overline, title, lead and action, then the content. Tones step the ground (canvas, surface, inner, deep); `plates` adds a PlateField behind it. Use one per topic on the site; console pages use PageHeader and cards.",
      },
    },
  },
  args: {
    overline: "How it provisions",
    title: "From a BMC address to a Ready node",
    lead: "Redfish powers the host and sets a one-time network boot. iPXE loads the inspector, which reports the hardware and writes a digest-pinned image to the target disk.",
    tone: "canvas",
    padding: "base",
  },
  argTypes: {
    tone: { control: "inline-radio", options: ["canvas", "surface", "inner", "deep"] },
    padding: { control: "inline-radio", options: ["none", "sm", "base", "lg"] },
  },
} satisfies Meta<typeof SiteSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithPlates: Story = { args: { plates: true } };

export const Deep: Story = {
  args: {
    tone: "deep",
    plates: { fade: "right", seed: 9 },
    action: <Button variant="secondary">Read the contract</Button>,
  },
};

export const Tones: Story = {
  render: () => (
    <>
      <SiteSection tone="canvas" padding="sm" title="Canvas" level={3} />
      <SiteSection tone="surface" padding="sm" title="Surface" level={3} />
      <SiteSection tone="inner" padding="sm" title="Inner" level={3} />
      <SiteSection tone="deep" padding="sm" title="Deep" level={3} />
    </>
  ),
};
