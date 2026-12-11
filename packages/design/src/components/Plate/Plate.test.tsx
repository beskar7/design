import { render } from "@testing-library/react";
import { Plate } from "./Plate.tsx";

describe("Plate", () => {
  it("is decorative and takes the tone's fill", () => {
    const { container } = render(<Plate tone="ready" />);
    const svg = container.querySelector("svg")!;
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg.getAttribute("class")).toContain("fill-status-ready");
  });

  it("keeps the isometric ratio", () => {
    const { container } = render(<Plate size={32} />);
    const svg = container.querySelector("svg")!;
    expect(Number(svg.getAttribute("height"))).toBeCloseTo(32 / 1.63, 0);
  });

  it("pulses only when asked", () => {
    const { container } = render(<Plate tone="progress" pulse />);
    expect(container.querySelector("svg")!.getAttribute("class")).toContain("animate-pulse-plate");
  });
});
