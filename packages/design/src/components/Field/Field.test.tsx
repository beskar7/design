import { render, screen } from "@testing-library/react";
import { Input } from "../Input/Input.tsx";
import { Field } from "./Field.tsx";

describe("Field", () => {
  it("labels the control and describes it with the hint", () => {
    render(
      <Field id="host" label="Hostname" hint="Lowercase letters, digits and dashes.">
        <Input />
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "Hostname" });
    expect(input).toHaveAttribute("id", "host");
    expect(input).toHaveAccessibleDescription("Lowercase letters, digits and dashes.");
    expect(input).not.toHaveAttribute("aria-invalid");
  });

  it("marks the control invalid and describes it with the error", () => {
    render(
      <Field id="bmc" label="BMC address" hint="With https://." error="Use https://.">
        <Input />
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "BMC address" });
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-describedby", "bmc-hint bmc-error");
    expect(screen.getByText("Use https://.")).toHaveClass("text-danger");
  });

  it("passes required and hides the asterisk from assistive technology", () => {
    render(
      <Field id="bmc" label="BMC address" required>
        <Input />
      </Field>,
    );
    expect(screen.getByRole("textbox", { name: "BMC address" })).toBeRequired();
    expect(screen.getByText("*")).toHaveAttribute("aria-hidden", "true");
  });

  it("hands the props to a render function", () => {
    render(
      <Field id="mac" label="MAC" error="Not a MAC address.">
        {(control) => <input {...control} />}
      </Field>,
    );
    expect(screen.getByRole("textbox", { name: "MAC" })).toHaveAccessibleDescription("Not a MAC address.");
  });
});
