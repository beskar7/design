import { render, screen } from "@testing-library/react";
import { Alert } from "./Alert.tsx";

describe("Alert", () => {
  it("shows the title and body and is not a live region by default", () => {
    const { container } = render(<Alert title="BMC unreachable">Check the BMC network.</Alert>);
    expect(screen.getByText("BMC unreachable")).toBeInTheDocument();
    expect(screen.getByText("Check the BMC network.")).toHaveClass("text-sub");
    expect(container.firstElementChild).not.toHaveAttribute("role");
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("tints the ground for warning and error", () => {
    const { container, rerender } = render(<Alert tone="warning" title="BMC unreachable" />);
    expect(container.firstElementChild).toHaveClass("bg-warn-bg");
    rerender(<Alert tone="error" title="Provisioning failed" />);
    expect(container.firstElementChild).toHaveClass("bg-danger-bg");
    rerender(<Alert tone="ready" title="Provisioned" />);
    expect(container.firstElementChild).toHaveClass("bg-inner", "border-line");
  });

  it("announces errors assertively and the rest politely when live", () => {
    const { rerender } = render(<Alert live tone="error" title="Provisioning failed" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Provisioning failed");
    rerender(<Alert live tone="ready" title="Provisioned" />);
    expect(screen.getByRole("status")).toHaveTextContent("Provisioned");
  });

  it("renders an action", () => {
    render(<Alert title="Inspection timed out" action={<button type="button">Re-run inspection</button>} />);
    expect(screen.getByRole("button", { name: "Re-run inspection" })).toBeInTheDocument();
  });
});
