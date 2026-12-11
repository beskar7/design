import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { PlateBar, PlateField, PlateStack } from "./PlateStack.tsx";
import { SLOPE, seeded } from "./geometry.ts";

describe("PlateStack", () => {
  it("draws the mark's three plates, decorative by default", () => {
    const { container } = render(<PlateStack />);
    const svg = container.querySelector("svg")!;
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg.querySelectorAll("polygon")).toHaveLength(3);
    expect(svg.querySelector('[data-plate="0"]')!.getAttribute("class")).toContain("fill-ink");
    expect(svg.querySelector('[data-plate="2"]')!.getAttribute("class")).toContain("fill-plate-3");
  });

  it("keeps the top plate at the mark's slope", () => {
    const { container } = render(<PlateStack count={1} />);
    const pts = container
      .querySelector("polygon")!
      .getAttribute("points")!
      .split(" ")
      .map((p) => p.split(",").map(Number));
    const width = pts[1][0] - pts[3][0];
    const height = pts[2][1] - pts[0][1];
    expect(width / height).toBeCloseTo(SLOPE, 1);
  });

  it("drops in bottom plate first", () => {
    const { container } = render(<PlateStack motion="drop" count={4} />);
    const top = container.querySelector('[data-plate="0"]') as SVGElement;
    const bottom = container.querySelector('[data-plate="3"]') as SVGElement;
    expect(top.getAttribute("class")).toContain("plate-drop");
    expect(bottom.style.getPropertyValue("--plate-delay")).toBe("calc(var(--duration-slow) * 0)");
    expect(top.style.getPropertyValue("--plate-delay")).toBe("calc(var(--duration-slow) * 1.5)");
  });

  it("is a named status while it cycles", () => {
    render(<PlateStack motion="cycle" label="Provisioning bmh-r12-04" />);
    const status = screen.getByRole("status", { name: "Provisioning bmh-r12-04" });
    expect(status.querySelector("polygon")!.getAttribute("class")).toContain("plate-cycle");
  });

  it("stays hidden when decorative", () => {
    render(<PlateStack motion="cycle" decorative />);
    expect(screen.queryByRole("status")).toBeNull();
  });
});

describe("PlateField", () => {
  it("renders the same field for the same seed", () => {
    const a = renderToString(<PlateField seed={11} />);
    const b = renderToString(<PlateField seed={11} />);
    const c = renderToString(<PlateField seed={12} />);
    expect(a).toBe(b);
    expect(a).not.toBe(c);
  });

  it("is decorative, gathers at the fade edge and tints a few plates", () => {
    const { container } = render(<PlateField fade="right" width={1200} height={640} />);
    const svg = container.querySelector("svg")!;
    expect(svg).toHaveAttribute("aria-hidden", "true");
    const xs = Array.from(svg.querySelectorAll("g")).map((g) =>
      Number(g.querySelectorAll("polygon")[1].getAttribute("points")!.split(",")[0]),
    );
    expect(xs.filter((x) => x > 600).length).toBeGreaterThan(xs.filter((x) => x <= 600).length * 2);
    const tinted = svg.querySelectorAll("[data-tinted]").length;
    expect(tinted).toBeGreaterThan(0);
    expect(tinted).toBeLessThan(xs.length / 4);
  });

  it("uses a seeded generator, not Math.random", () => {
    const spy = vi.spyOn(Math, "random");
    render(<PlateField />);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
    const r = seeded(3);
    const s = seeded(3);
    expect([r(), r(), r()]).toEqual([s(), s(), s()]);
  });
});

describe("PlateBar", () => {
  it("is a progressbar with the done count", () => {
    render(<PlateBar total={4} done={2} aria-label="Provisioning k3s-md-7xq2c" />);
    const bar = screen.getByRole("progressbar", { name: "Provisioning k3s-md-7xq2c" });
    expect(bar).toHaveAttribute("aria-valuenow", "2");
    expect(bar).toHaveAttribute("aria-valuemax", "4");
    expect(bar).toHaveAttribute("aria-valuetext", "2 of 4");
    const states = Array.from(bar.querySelectorAll("polygon")).map((p) => p.getAttribute("data-state"));
    expect(states).toEqual(["done", "done", "current", "pending"]);
    expect(bar.querySelector('[data-state="current"]')!.getAttribute("class")).toContain("animate-pulse-plate");
  });

  it("marks the failed plate", () => {
    render(<PlateBar total={4} done={1} failed aria-label="Provisioning k3s-md-7xq2c" />);
    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("data-state", "failed");
    expect(bar.querySelector('[data-state="failed"]')!.getAttribute("class")).toContain("fill-status-error");
    expect(bar.querySelector('[data-state="current"]')).toBeNull();
  });

  it("clamps done to the total", () => {
    render(<PlateBar total={3} done={9} aria-label="Rollout" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("data-state", "complete");
  });
});
