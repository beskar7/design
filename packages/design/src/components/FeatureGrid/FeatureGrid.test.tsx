import { render, screen } from "@testing-library/react";
import { FeatureCell, FeatureGrid } from "./FeatureGrid.tsx";

describe("FeatureGrid", () => {
  it("renders a list of cells with headings", () => {
    render(
      <FeatureGrid minWidth={200}>
        <FeatureCell title="Redfish" label="01">
          Power and one-time boot through the BMC.
        </FeatureCell>
        <FeatureCell title="iPXE" label="02" level={4}>
          Network boot into the inspector.
        </FeatureCell>
      </FeatureGrid>,
    );
    const list = screen.getByRole("list");
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(list.style.gridTemplateColumns).toContain("200px");
    expect(screen.getByRole("heading", { level: 3, name: "Redfish" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 4, name: "iPXE" })).toBeInTheDocument();
    expect(screen.getByText("Power and one-time boot through the BMC.")).toBeInTheDocument();
  });
});
