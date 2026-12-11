import { render, screen } from "@testing-library/react";
import { Breadcrumbs, PageHeader } from "./PageHeader.tsx";

describe("PageHeader", () => {
  it("renders the title as the h1 with description, status and actions", () => {
    render(
      <PageHeader
        title="bmh-r12-04"
        mono
        description="Dell PowerEdge R650 in rack-a"
        status={<span>Inspecting</span>}
        actions={<button type="button">Re-run inspection</button>}
      />,
    );
    const h1 = screen.getByRole("heading", { level: 1, name: "bmh-r12-04" });
    expect(h1.className).toContain("font-mono");
    expect(screen.getByText("Dell PowerEdge R650 in rack-a")).toBeInTheDocument();
    expect(screen.getByText("Inspecting")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Re-run inspection" })).toBeInTheDocument();
  });

  it("renders the breadcrumbs slot above the title", () => {
    render(
      <PageHeader
        title="PhysicalHosts"
        breadcrumbs={
          <Breadcrumbs items={[{ label: "capi-system", href: "/ns/capi-system" }, { label: "PhysicalHosts" }]} />
        }
      />,
    );
    const nav = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(screen.getByRole("link", { name: "capi-system" })).toHaveAttribute("href", "/ns/capi-system");
    expect(nav.querySelector('[aria-current="page"]')).toHaveTextContent("PhysicalHosts");
  });

  it("passes the crumb classes onto a host link element", () => {
    render(<Breadcrumbs items={[{ label: "x", element: <a href="/clusters">Clusters</a> }, { label: "k3s" }]} />);
    expect(screen.getByRole("link", { name: "Clusters" }).className).toContain("text-link");
  });
});
