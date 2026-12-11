import type * as React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../Button/Button.tsx";
import { ConfirmDialog } from "./ConfirmDialog.tsx";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./Dialog.tsx";

describe("Dialog", () => {
  it("opens from its trigger, is named by its title and closes with Escape", async () => {
    render(
      <Dialog>
        <DialogTrigger asChild>
          <Button>Enroll host</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Enroll bmh-r12-04</DialogTitle>
          <DialogDescription>Reads the power state over Redfish.</DialogDescription>
        </DialogContent>
      </Dialog>,
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Enroll host" }));
    const dialog = screen.getByRole("dialog", { name: "Enroll bmh-r12-04" });
    expect(dialog).toHaveAccessibleDescription("Reads the power state over Redfish.");
    expect(dialog).toHaveClass("rounded-lg", "bg-surface");
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes from the corner button", async () => {
    render(
      <Dialog defaultOpen>
        <DialogContent>
          <DialogTitle>Enroll host</DialogTitle>
          <DialogDescription>Reads the power state over Redfish.</DialogDescription>
        </DialogContent>
      </Dialog>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("ConfirmDialog", () => {
  function setup(props: Partial<React.ComponentProps<typeof ConfirmDialog>> = {}) {
    const onConfirm = vi.fn();
    const onOpenChange = vi.fn();
    render(
      <ConfirmDialog
        open
        onOpenChange={onOpenChange}
        onConfirm={onConfirm}
        destructive
        title="Release bmh-r12-04?"
        description="The host powers off and returns to Available."
        confirmLabel="Release host"
        {...props}
      />,
    );
    return { onConfirm, onOpenChange };
  }

  it("is an alert dialog with focus on Cancel and a danger confirm", () => {
    setup();
    expect(screen.getByRole("alertdialog", { name: "Release bmh-r12-04?" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus();
    expect(screen.getByRole("button", { name: "Release host" })).toHaveClass("bg-status-error");
  });

  it("confirms and closes", async () => {
    const { onConfirm, onOpenChange } = setup();
    await userEvent.click(screen.getByRole("button", { name: "Release host" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("stays open and disables both buttons while loading", async () => {
    const { onOpenChange } = setup({ loading: true });
    expect(screen.getByRole("button", { name: "Release host" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled();
    await userEvent.keyboard("{Escape}");
    expect(onOpenChange).not.toHaveBeenCalled();
  });
});
