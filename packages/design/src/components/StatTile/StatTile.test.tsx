import { render, screen } from "@testing-library/react";
import { StatTile } from "./StatTile.tsx";

describe("StatTile", () => {
  it("renders the label, value, unit and detail", () => {
    render(<StatTile label="Hosts" value={38} unit="hosts" detail="31 Ready · 4 Inspecting" />);
    expect(screen.getByText("Hosts")).toBeInTheDocument();
    expect(screen.getByText("38")).toBeInTheDocument();
    expect(screen.getByText("hosts")).toBeInTheDocument();
    expect(screen.getByText("31 Ready · 4 Inspecting")).toBeInTheDocument();
  });

  it("marks the tone with a bar, not the number", () => {
    const { container } = render(<StatTile label="Error" value={2} tone="error" />);
    const tile = container.firstElementChild as HTMLElement;
    expect(tile).toHaveAttribute("data-tone", "error");
    expect(tile.querySelector(".bg-status-error")).not.toBeNull();
    expect(screen.getByText("2").className).toContain("text-ink");
  });

  it("colours the delta in its tone", () => {
    render(<StatTile label="Ready" value={31} delta="+3 since 09:00" deltaTone="ready" />);
    expect(screen.getByText("+3 since 09:00").className).toContain("text-ok");
  });

  it("forwards its ref", () => {
    const ref = { current: null as HTMLDivElement | null };
    render(<StatTile ref={ref} label="Claimed" value={27} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
