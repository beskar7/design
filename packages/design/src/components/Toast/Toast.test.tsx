import { act, fireEvent, render, screen } from "@testing-library/react";
import { toast } from "./toast.ts";
import { Toaster } from "./Toast.tsx";

describe("Toaster", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows what toast() sends, each toast its own polite live region", () => {
    render(<Toaster />);
    act(() => {
      toast("bmh-r12-04 released");
    });
    const region = screen.getByRole("region", { name: "Notifications" });
    expect(region).toHaveTextContent("bmh-r12-04 released");
    const status = screen.getByRole("status");
    expect(status).toHaveAttribute("data-tone", "ready");
    expect(status.querySelector("svg")!.getAttribute("class")).toContain("fill-status-ready");
  });

  it("interrupts for an error and stays polite for the rest", () => {
    render(<Toaster />);
    act(() => {
      toast("bmh-r12-04 claimed by k3s-md-7xq2c", "claimed");
      toast("Could not reach https://10.20.0.42", "error");
    });
    expect(screen.getByRole("alert")).toHaveTextContent("Could not reach https://10.20.0.42");
    expect(screen.getByRole("status")).toHaveTextContent("bmh-r12-04 claimed");
  });

  it("leaves after the duration and on Dismiss", () => {
    vi.useFakeTimers();
    render(<Toaster duration={1000} />);
    act(() => {
      toast("bmh-r12-04 released");
      toast("bmh-r12-02 released");
    });
    fireEvent.click(screen.getAllByRole("button", { name: "Dismiss" })[0]);
    expect(screen.queryByText("bmh-r12-04 released")).not.toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.queryByText("bmh-r12-02 released")).not.toBeInTheDocument();
  });

  it("holds a toast while the pointer is on it, then gives it the time it had left", () => {
    vi.useFakeTimers();
    render(<Toaster duration={1000} />);
    act(() => {
      toast("bmh-r12-04 released");
    });
    const el = screen.getByRole("status");
    fireEvent.pointerEnter(el);
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(screen.getByText("bmh-r12-04 released")).toBeInTheDocument();
    fireEvent.pointerLeave(el);
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.queryByText("bmh-r12-04 released")).not.toBeInTheDocument();
  });

  it("holds a toast while focus is inside it", () => {
    vi.useFakeTimers();
    render(<Toaster duration={1000} />);
    act(() => {
      toast("bmh-r12-04 released");
    });
    const dismiss = screen.getByRole("button", { name: "Dismiss" });
    act(() => {
      dismiss.focus();
      vi.advanceTimersByTime(5000);
    });
    expect(screen.getByText("bmh-r12-04 released")).toBeInTheDocument();
    act(() => {
      dismiss.blur();
      vi.advanceTimersByTime(1000);
    });
    expect(screen.queryByText("bmh-r12-04 released")).not.toBeInTheDocument();
  });
});
