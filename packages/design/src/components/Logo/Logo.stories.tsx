import type { Meta, StoryObj } from "@storybook/react-vite";
import { Logo } from "./Logo.tsx";

const meta = {
  title: "Components/Logo",
  component: Logo,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          'The Beskar7 logo: the mark alone, horizontal or stacked, in four colourways. color="auto" follows the theme. Never redraw, recolour single plates or add amber; keep one plate thickness of clear space.',
      },
    },
  },
  args: { lockup: "horizontal", color: "auto", className: "h-10 w-auto" },
  argTypes: {
    lockup: { control: "inline-radio", options: ["mark", "horizontal", "stacked"] },
    color: { control: "inline-radio", options: ["auto", "color-dark", "color-light", "white", "black"] },
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Lockups: Story = {
  render: () => (
    <div className="flex flex-wrap items-end gap-10">
      <Logo lockup="mark" className="h-16 w-auto" />
      <Logo lockup="horizontal" className="h-12 w-auto" />
      <Logo lockup="stacked" className="h-24 w-auto" />
    </div>
  ),
};

export const OnVoid: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <div className="rounded-base bg-void p-8">
        <Logo color="color-dark" className="h-10 w-auto" />
      </div>
      <div className="rounded-base bg-forge p-8">
        <Logo color="black" className="h-10 w-auto" />
      </div>
    </div>
  ),
};

/** Both wordmark cases ship until the maintainers pick one. Lower-case is the default. */
export const Wordmarks: Story = {
  render: () => (
    <div className="grid gap-6">
      <Logo wordmark="lower" className="h-10" />
      <Logo wordmark="capital" className="h-10" />
    </div>
  ),
};
