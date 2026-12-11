import type { Meta, StoryObj } from "@storybook/react-vite";
import { Terminal, TerminalComment, TerminalPrompt } from "./Terminal.tsx";

const meta = {
  title: "Components/Terminal",
  component: Terminal,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          'A terminal block on the code ground, which stays dark in both themes: a title bar with the plate glyph, commands after a prompt in the key colour, comments in the muted code ink. Lines starting with "$ " are commands and "# " comments. Use it for a command and its output in docs and on the site; for a one-line command to copy, use CommandSample.',
      },
    },
  },
  args: {
    title: "capi-system",
    lines: [
      "# Every host the controller has enrolled",
      "$ kubectl get physicalhosts -n capi-system",
      "NAME         STATE        ZONE     CONSUMER",
      "bmh-r12-01   Ready        rack-a   k3s-cp-2m9xd",
      "bmh-r12-02   Ready        rack-a   k3s-md-7xq2c",
      "bmh-r12-03   Available    rack-b",
      "bmh-r12-04   Inspecting   rack-b",
    ],
  },
} satisfies Meta<typeof Terminal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Install: Story = {
  args: {
    title: "install",
    lines: [
      "# Install the provider into the management cluster",
      "$ clusterctl init --infrastructure beskar7",
      'Installing provider="infrastructure-beskar7" version="v0.13.0"',
      "$ kubectl get beskar7machines -A",
    ],
  },
};

export const NoTitle: Story = { args: { title: null } };

export const Children: Story = {
  render: () => (
    <Terminal title="machine" aria-label="Machine provider ID">
      <TerminalComment># The provider ID is set when the host reaches Ready</TerminalComment>
      {"\n"}
      <TerminalPrompt />
      kubectl get beskar7machine k3s-md-7xq2c -o jsonpath=&apos;{"{.spec.providerID}"}&apos;
      {"\n"}b7://capi-system/bmh-r12-02
    </Terminal>
  ),
};
