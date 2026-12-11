import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button.tsx";
import { StatusBadge } from "../StatusBadge/StatusBadge.tsx";
import { Breadcrumbs, PageHeader } from "./PageHeader.tsx";

const meta = {
  title: "Components/PageHeader",
  component: PageHeader,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The top of a console page: breadcrumbs, the h1 with an optional status beside it, a one-line description, and the page actions at the end of the row. Use `mono` when the title is a resource name. One per page; inside a card, use the card's own header.",
      },
    },
  },
  args: {
    title: "PhysicalHosts",
    description: "Bare-metal hosts enrolled in capi-system, with their BMC and inspection state.",
  },
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    actions: (
      <>
        <Button variant="secondary">Export</Button>
        <Button>Enroll host</Button>
      </>
    ),
  },
};

export const ResourceDetail: Story = {
  args: {
    title: "bmh-r12-04",
    mono: true,
    description: "rack-a · BMC https://10.20.0.42",
    status: <StatusBadge state="Inspecting" />,
    breadcrumbs: (
      <Breadcrumbs
        items={[
          { label: "capi-system", href: "#ns" },
          { label: "PhysicalHosts", href: "#hosts" },
          { label: "bmh-r12-04" },
        ]}
      />
    ),
    actions: (
      <>
        <Button variant="secondary">View YAML</Button>
        <Button variant="danger">Release host</Button>
      </>
    ),
  },
};

export const TitleOnly: Story = { args: { description: undefined } };
