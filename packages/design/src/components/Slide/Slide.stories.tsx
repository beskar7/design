import type { Meta, StoryObj } from "@storybook/react-vite";
import { Terminal } from "../Terminal/Terminal.tsx";
import { Slide } from "./Slide.tsx";

const meta = {
  title: "Patterns/Slide",
  component: Slide,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A talk slide laid out at 1920×1080 and scaled to its container: overline, title, body and a footer with the mark and the slide number. It forces a theme so the deck looks the same on every screen, and keeps speaker notes for assistive technology. Use it for talk decks and recorded demos, not for site pages.",
      },
    },
  },
  args: {
    overline: "Beskar7",
    title: "Bare-metal hosts as Cluster API machines",
    footer: "Cluster API office hours",
    number: 1,
    theme: "light",
    plates: true,
  },
  argTypes: { theme: { control: "inline-radio", options: ["light", "dark"] } },
} satisfies Meta<typeof Slide>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Dark: Story = { args: { theme: "dark" } };

export const Content: Story = {
  args: {
    overline: "How it provisions",
    title: "Four phases, one host",
    number: 4,
    plates: false,
    notes: "Walk through the phases on bmh-r12-04, then show the provider ID.",
    children: (
      <>
        <p className="m-0 max-w-[1200px]">
          The PhysicalHost walks Enrolling, Inspecting and Deploying before it reaches Ready and the machine gets its
          provider ID.
        </p>
        <ol className="m-0 grid grid-cols-4 gap-6 p-0 font-mono text-[32px] text-ink [list-style:none]">
          <li>01 Enrolling</li>
          <li>02 Inspecting</li>
          <li className="text-link">03 Deploying</li>
          <li className="text-muted">04 Ready</li>
        </ol>
      </>
    ),
  },
};

export const Demo: Story = {
  args: {
    overline: "Demo",
    title: "Enrolled hosts",
    number: 7,
    plates: false,
    children: (
      <Terminal
        title="capi-system"
        className="text-[28px]"
        lines={[
          "$ kubectl get physicalhosts -n capi-system",
          "NAME         STATE        ZONE",
          "bmh-r12-02   Ready        rack-a",
          "bmh-r12-04   Inspecting   rack-b",
        ]}
      />
    ),
  },
};
