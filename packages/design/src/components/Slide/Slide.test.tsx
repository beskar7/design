import { render, screen } from "@testing-library/react";
import { Slide } from "./Slide.tsx";

describe("Slide", () => {
  it("renders the title, body, footer and number on a forced theme", () => {
    const { container } = render(
      <Slide
        title="Bare metal through Cluster API"
        overline="Beskar7"
        footer="Cluster API office hours"
        number={3}
        theme="dark"
      >
        <p>Redfish, iPXE, an inspector.</p>
      </Slide>,
    );
    expect(container.firstElementChild).toHaveAttribute("data-theme", "dark");
    expect(screen.getByRole("heading", { level: 2, name: "Bare metal through Cluster API" })).toBeInTheDocument();
    expect(screen.getByText("Redfish, iPXE, an inspector.")).toBeInTheDocument();
    expect(screen.getByText("Cluster API office hours")).toBeInTheDocument();
    expect(screen.getByText("03")).toBeInTheDocument();
  });

  it("keeps speaker notes for assistive technology only", () => {
    render(<Slide title="Inspection" notes="Show the inspection report on bmh-r12-04." />);
    expect(screen.getByText("Show the inspection report on bmh-r12-04.").className).toContain("sr-only");
  });

  it("scales the 1920-wide layout to its container", () => {
    const observers: Array<() => void> = [];
    class FakeResizeObserver {
      constructor(cb: () => void) {
        observers.push(cb);
      }
      observe() {}
      disconnect() {}
    }
    vi.stubGlobal("ResizeObserver", FakeResizeObserver);
    const spy = vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(960);
    const { container } = render(<Slide title="Zones" />);
    const inner = container.firstElementChild!.firstElementChild as HTMLElement;
    expect(inner.style.transform).toBe("scale(0.5)");
    spy.mockReturnValue(480);
    observers[0]();
    expect(inner.style.transform).toBe("scale(0.25)");
    spy.mockRestore();
    vi.unstubAllGlobals();
  });

  it("renders without ResizeObserver", () => {
    const { container } = render(<Slide title="Zones" />);
    expect(container.firstElementChild).toHaveStyle({ aspectRatio: "1920 / 1080" });
  });
});
