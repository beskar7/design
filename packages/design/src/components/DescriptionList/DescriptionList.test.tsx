import { render, screen } from "@testing-library/react";
import { DescriptionDetails, DescriptionList, DescriptionTerm } from "./DescriptionList.tsx";

describe("DescriptionList", () => {
  it("renders terms and mono values from items", () => {
    render(
      <DescriptionList
        items={[
          { term: "BMC", value: "https://10.20.0.42" },
          { term: "Power", value: "On", mono: false },
        ]}
      />,
    );
    expect(screen.getByText("BMC").tagName).toBe("DT");
    const bmc = screen.getByText("https://10.20.0.42");
    expect(bmc.tagName).toBe("DD");
    expect(bmc).toHaveClass("font-mono");
    expect(screen.getByText("On")).not.toHaveClass("font-mono");
  });

  it("takes terms and details as children", () => {
    const { container } = render(
      <DescriptionList>
        <DescriptionTerm>Zone</DescriptionTerm>
        <DescriptionDetails>rack-a</DescriptionDetails>
      </DescriptionList>,
    );
    expect(container.querySelector("dl")).toHaveClass("grid", "grid-cols-[max-content_1fr]");
    expect(screen.getByText("Zone")).toHaveClass("text-muted");
    expect(screen.getByText("rack-a")).toHaveClass("[overflow-wrap:anywhere]");
  });
});
