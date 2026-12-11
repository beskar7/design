import type { Meta, StoryObj } from "@storybook/react-vite";
import { CommandSample } from "./CommandSample.tsx";

const meta = {
  title: "Components/CommandSample",
  component: CommandSample,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "One command the reader runs, with a copy button: installing the provider, applying an example. Only the command is copied, never the prompt. Over plain http, where there is no clipboard, the command is selected for the reader to copy by hand. Use Terminal for a session with output or several commands, and inline code for a command inside a sentence.",
      },
    },
  },
  args: { command: "clusterctl init --infrastructure beskar7" },
} satisfies Meta<typeof CommandSample>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Kubectl: Story = {
  args: { command: "kubectl get physicalhosts -n capi-system -o wide" },
};

export const LongCommand: Story = {
  args: {
    command: "kubectl annotate physicalhost bmh-r12-04 -n capi-system topology.kubernetes.io/zone=rack-a --overwrite",
    className: "max-w-xl",
  },
};

export const NoPrompt: Story = {
  args: { prompt: "", command: "helm install beskar7 oci://ghcr.io/beskar7/charts/beskar7" },
};
