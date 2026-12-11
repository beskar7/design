import { render, screen, within } from "@testing-library/react";
import { Phases } from "./Phases.tsx";

function states() {
  return screen.getAllByRole("listitem").map((li) => li.getAttribute("data-state"));
}

describe("Phases", () => {
  it("walks the provisioning path by default", () => {
    render(<Phases current="Inspecting" />);
    const list = screen.getByRole("list", { name: "Provisioning phases" });
    expect(
      within(list)
        .getAllByRole("listitem")
        .map((li) => li.textContent),
    ).toEqual(["01Enrolling, done", "02Inspecting, in progress", "03Deploying, not started", "04Ready, not started"]);
    expect(states()).toEqual(["done", "current", "pending", "pending"]);
  });

  it("marks the current step for assistive technology", () => {
    render(<Phases current={2} />);
    expect(screen.getByText("Deploying").closest("li")).toHaveAttribute("aria-current", "step");
  });

  it("shows a failed phase on the danger tint", () => {
    render(<Phases current="Deploying" failed aria-label="Provisioning bmh-r12-04" />);
    const li = screen.getByText("Deploying").closest("li")!;
    expect(li).toHaveAttribute("data-state", "failed");
    expect(li.className).toContain("bg-danger-bg");
    expect(screen.getByRole("list", { name: "Provisioning bmh-r12-04" })).toBeInTheDocument();
  });

  it("marks every phase done when complete", () => {
    render(<Phases current="Ready" complete />);
    expect(states()).toEqual(["done", "done", "done", "done"]);
  });

  it("takes custom phases with details and explicit states", () => {
    render(
      <Phases
        phases={[
          { label: "Pending", state: "done" },
          { label: "Provisioning", state: "current", detail: "bmh-r12-02" },
          { label: "Provisioned" },
        ]}
      />,
    );
    expect(states()).toEqual(["done", "current", "pending"]);
    expect(screen.getByText("bmh-r12-02")).toBeInTheDocument();
  });
});
