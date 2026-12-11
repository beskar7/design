import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button.tsx";
import { PlateStack } from "../PlateStack/PlateStack.tsx";
import { Terminal } from "../Terminal/Terminal.tsx";
import { Hero } from "./Hero.tsx";

const meta = {
  title: "Patterns/Hero",
  component: Hero,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The homepage hero: an overline, a display headline set semi-expanded, a lead and two calls to action, with either a visual beside them (a Terminal, a PlateStack) or a plate field at the right edge. One per site, at the top of the homepage; other pages open with SiteSection.",
      },
    },
  },
  args: {
    overline: "Cluster API · bare metal",
    title: "Bare-metal hosts, provisioned like any other machine.",
    lead: "Beskar7 is a Cluster API infrastructure provider. It powers hosts through Redfish, boots them over iPXE, inspects the hardware and writes a digest-pinned image to disk.",
    actions: (
      <>
        <Button size="lg">Get started</Button>
        <Button size="lg" variant="secondary">
          Read the docs
        </Button>
      </>
    ),
  },
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithTerminal: Story = {
  args: {
    visual: (
      <Terminal
        title="capi-system"
        lines={[
          "$ kubectl get physicalhosts -n capi-system",
          "NAME         STATE        ZONE",
          "bmh-r12-01   Ready        rack-a",
          "bmh-r12-02   Ready        rack-a",
          "bmh-r12-03   Deploying    rack-b",
          "bmh-r12-04   Inspecting   rack-b",
        ]}
      />
    ),
  },
};

export const WithStack: Story = {
  args: {
    visual: (
      <div className="flex justify-center">
        <PlateStack size={220} motion="drop" />
      </div>
    ),
  },
};

export const Plain: Story = { args: { plates: false } };
