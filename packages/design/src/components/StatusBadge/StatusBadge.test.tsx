import { render, screen } from "@testing-library/react";
import { StatusBadge } from "./StatusBadge.tsx";

describe("StatusBadge", () => {
  it("names the state and maps it to a tone", () => {
    render(<StatusBadge state="InUse" />);
    const badge = screen.getByText("InUse");
    expect(badge).toHaveAttribute("data-tone", "claimed");
  });

  it.each([
    ["Ready", "ready"],
    ["Provisioned", "ready"],
    ["Inspecting", "progress"],
    ["Available", "idle"],
    ["Failed", "error"],
    ["Timeout", "error"],
    ["something-new", "unknown"],
  ])("%s is %s", (state, tone) => {
    render(<StatusBadge state={state} />);
    expect(screen.getByText(state)).toHaveAttribute("data-tone", tone);
  });

  it("pulses progress states only", () => {
    const { container, rerender } = render(<StatusBadge state="Deploying" />);
    expect(container.querySelector("svg")!.getAttribute("class")).toContain("animate-pulse-plate");
    rerender(<StatusBadge state="Ready" />);
    expect(container.querySelector("svg")!.getAttribute("class")).not.toContain("animate-pulse-plate");
  });

  it("takes an explicit tone and label", () => {
    render(
      <StatusBadge state="Degraded" tone="warning">
        BMC unreachable
      </StatusBadge>,
    );
    expect(screen.getByText("BMC unreachable")).toHaveAttribute("data-tone", "warning");
  });
});
