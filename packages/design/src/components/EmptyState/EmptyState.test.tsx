import { render, screen } from "@testing-library/react";
import { Server } from "lucide-react";
import { EmptyState } from "./EmptyState.tsx";

describe("EmptyState", () => {
  it("shows the title, the reason and the way out", () => {
    const { container } = render(
      <EmptyState
        icon={Server}
        title="No hosts enrolled"
        description="Create a PhysicalHost and it shows up here."
        action={<button type="button">Enroll host</button>}
      />,
    );
    expect(screen.getByText("No hosts enrolled")).toBeInTheDocument();
    expect(screen.getByText("Create a PhysicalHost and it shows up here.")).toHaveClass("text-sub");
    expect(screen.getByRole("button", { name: "Enroll host" })).toBeInTheDocument();
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("renders without an icon, description or action", () => {
    const { container } = render(<EmptyState title="No events in the last hour" />);
    expect(container.querySelector("svg")).toBeNull();
    expect(container.firstElementChild).toHaveClass("border-dashed");
  });
});
