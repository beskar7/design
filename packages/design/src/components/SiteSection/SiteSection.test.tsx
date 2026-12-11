import { render, screen } from "@testing-library/react";
import { SiteSection } from "./SiteSection.tsx";

describe("SiteSection", () => {
  it("is a region labelled by its title, with overline and lead", () => {
    render(
      <SiteSection overline="How it provisions" title="From BMC to Ready" lead="Redfish powers the host on.">
        <p>body</p>
      </SiteSection>,
    );
    const region = screen.getByRole("region", { name: "From BMC to Ready" });
    expect(screen.getByRole("heading", { level: 2, name: "From BMC to Ready" })).toBeInTheDocument();
    expect(region).toHaveTextContent("How it provisions");
    expect(region).toHaveTextContent("Redfish powers the host on.");
  });

  it("puts the deep tone on the dark theme", () => {
    const { container } = render(<SiteSection tone="deep" title="Inspection" level={3} />);
    const section = container.querySelector("section")!;
    expect(section).toHaveAttribute("data-theme", "dark");
    expect(section.className).toContain("bg-deep");
    expect(screen.getByRole("heading", { level: 3 })).toBeInTheDocument();
  });

  it("draws a decorative plate field only when asked", () => {
    const { container, rerender } = render(<SiteSection title="Zones" />);
    expect(container.querySelector("svg")).toBeNull();
    rerender(<SiteSection title="Zones" plates={{ fade: "left", seed: 2 }} />);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });
});
