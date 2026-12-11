import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./Button.tsx";

describe("Button", () => {
  it("renders a button that defaults to type=button", () => {
    render(<Button>Claim host</Button>);
    const btn = screen.getByRole("button", { name: "Claim host" });
    expect(btn).toHaveAttribute("type", "button");
    expect(btn.className).toContain("bg-accent");
  });

  it("applies the variant and size", () => {
    render(
      <Button variant="danger" size="sm">
        Release host
      </Button>,
    );
    const btn = screen.getByRole("button", { name: "Release host" });
    expect(btn.className).toContain("bg-status-error");
    expect(btn.className).toContain("h-7");
  });

  it("renders its child with asChild", () => {
    render(
      <Button asChild variant="secondary">
        <a href="/hosts">View hosts</a>
      </Button>,
    );
    const link = screen.getByRole("link", { name: "View hosts" });
    expect(link).toHaveAttribute("href", "/hosts");
    expect(link).not.toHaveAttribute("type");
  });

  it("does not fire when disabled", async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Claim host
      </Button>,
    );
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });
});
