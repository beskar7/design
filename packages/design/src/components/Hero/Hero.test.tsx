import { render, screen } from "@testing-library/react";
import { Hero } from "./Hero.tsx";

describe("Hero", () => {
  it("renders the display headline, lead and actions", () => {
    render(
      <Hero
        overline="Cluster API · bare metal"
        title="Provision bare metal the way you provision clusters."
        lead="Redfish, iPXE and an inspector image."
        actions={<a href="/docs/quick-start">Get started</a>}
      />,
    );
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.className).toContain("stretch-display");
    expect(h1.className).toContain("text-display");
    expect(screen.getByText("Redfish, iPXE and an inspector image.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Get started" })).toBeInTheDocument();
  });

  it("draws a decorative plate field when there is no visual", () => {
    const { container } = render(<Hero title="Beskar7" />);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("puts the visual beside the copy and drops the field", () => {
    const { container } = render(<Hero title="Beskar7" visual={<pre>kubectl get physicalhosts</pre>} />);
    expect(screen.getByText("kubectl get physicalhosts")).toBeInTheDocument();
    expect(container.querySelector("svg")).toBeNull();
  });
});
