import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button.tsx";
import { DescriptionList } from "../DescriptionList/DescriptionList.tsx";
import { Field } from "../Field/Field.tsx";
import { Input } from "../Input/Input.tsx";
import { ConfirmDialog } from "./ConfirmDialog.tsx";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./Dialog.tsx";

const meta = {
  title: "Components/Dialog",
  component: Dialog,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A modal for a short task that must finish before the viewer goes on: enrolling a host, editing a label. Focus moves into it and is held there; Escape closes it. Use ConfirmDialog before an action that is hard to undo, such as Release host or Delete machine. Do not use a dialog for content the viewer needs to compare with the page behind it.",
      },
    },
  },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Enroll host</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Enroll host</DialogTitle>
          <DialogDescription>
            Beskar7 creates a PhysicalHost and reads its power state over Redfish. Credentials come from a Secret.
          </DialogDescription>
        </DialogHeader>
        <Field id="dlg-name" label="Name" hint="Lowercase letters, digits and dashes.">
          <Input defaultValue="bmh-r12-04" />
        </Field>
        <Field id="dlg-bmc" label="BMC address" required>
          <Input variant="mono" placeholder="https://10.20.0.42" />
        </Field>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button>Enroll host</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const Confirm: Story = {
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <Button variant="danger" onClick={() => setOpen(true)}>
          Release host
        </Button>
        <ConfirmDialog
          open={open}
          onOpenChange={setOpen}
          destructive
          title="Release bmh-r12-04?"
          description="The host powers off and returns to Available. k3s-md-7xq2c loses its infrastructure and its Machine goes to Failed."
          confirmLabel="Release host"
          onConfirm={() => {}}
        >
          <DescriptionList
            items={[
              { term: "Consumer", value: "k3s-md-7xq2c" },
              { term: "Provider ID", value: "b7://capi-system/bmh-r12-04" },
            ]}
          />
        </ConfirmDialog>
      </>
    );
  },
};

export const ConfirmLoading: Story = {
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    const [loading, setLoading] = React.useState(false);
    return (
      <>
        <Button variant="danger" onClick={() => setOpen(true)}>
          Release host
        </Button>
        <ConfirmDialog
          open={open}
          onOpenChange={setOpen}
          destructive
          loading={loading}
          title="Release bmh-r12-04?"
          description="The host powers off and returns to Available."
          confirmLabel={loading ? "Releasing host" : "Release host"}
          onConfirm={() => {
            setLoading(true);
            setTimeout(() => {
              setLoading(false);
              setOpen(false);
            }, 1500);
          }}
        />
      </>
    );
  },
};
