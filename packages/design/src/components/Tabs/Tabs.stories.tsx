import type { Meta, StoryObj } from "@storybook/react-vite";
import { DescriptionList } from "../DescriptionList/DescriptionList.tsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./Tabs.tsx";

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Switches between views of one resource without leaving the page: a PhysicalHost's overview, hardware report and events. The selected tab is ink over an accent underline. Arrow keys move between tabs. Use links in a nav, not tabs, to move between pages, and a SegmentedControl to pick a value.",
      },
    },
  },
  args: { defaultValue: "overview" },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Tabs {...args} className="max-w-xl">
      <TabsList aria-label="bmh-r12-04">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="hardware">Hardware</TabsTrigger>
        <TabsTrigger value="events">Events</TabsTrigger>
        <TabsTrigger value="yaml" disabled>
          YAML
        </TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <DescriptionList
          items={[
            { term: "BMC", value: "https://10.20.0.42" },
            { term: "Zone", value: "rack-a" },
            { term: "Consumer", value: "k3s-md-7xq2c" },
          ]}
        />
      </TabsContent>
      <TabsContent value="hardware">
        <DescriptionList
          items={[
            { term: "CPU", value: "2 x 32 cores, x86_64" },
            { term: "Memory", value: "512 GiB" },
          ]}
        />
      </TabsContent>
      <TabsContent value="events" className="text-body text-sub">
        Inspection report received 4 minutes ago.
      </TabsContent>
    </Tabs>
  ),
};
