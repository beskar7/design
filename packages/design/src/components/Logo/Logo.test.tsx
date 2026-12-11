import { render, screen } from "@testing-library/react";
import { Logo } from "./Logo.tsx";

describe("Logo", () => {
  it("is an image named Beskar7", () => {
    render(<Logo color="color-dark" />);
    expect(screen.getByRole("img", { name: "Beskar7" })).toBeInTheDocument();
  });

  it("renders both colourways under auto, one of them hidden from assistive technology", () => {
    const { container } = render(<Logo />);
    expect(container.querySelectorAll("svg")).toHaveLength(2);
    expect(screen.getAllByRole("img")).toHaveLength(1);
  });

  it("is decorative with an empty title", () => {
    const { container } = render(<Logo lockup="mark" color="white" title="" />);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("draws the capital-B wordmark on request and the lower-case one by default", () => {
    const { container: lower } = render(<Logo color="black" />);
    const { container: capital } = render(<Logo color="black" wordmark="capital" />);
    expect(lower.innerHTML).not.toEqual(capital.innerHTML);
    const { container: mark } = render(<Logo lockup="mark" color="black" wordmark="capital" />);
    const { container: markLower } = render(<Logo lockup="mark" color="black" />);
    expect(mark.innerHTML).toEqual(markLower.innerHTML);
  });
});
