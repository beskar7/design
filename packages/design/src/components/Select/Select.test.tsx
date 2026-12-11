import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./Select.tsx";

// jsdom has no pointer capture, scrollIntoView or ResizeObserver, which Radix Select uses when it opens.
beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  Element.prototype.hasPointerCapture ??= () => false;
  Element.prototype.releasePointerCapture ??= () => {};
  Element.prototype.scrollIntoView ??= () => {};
});

function ZoneSelect({ onValueChange }: { onValueChange?: (v: string) => void }) {
  return (
    <Select defaultValue="rack-a" onValueChange={onValueChange}>
      <SelectTrigger aria-label="Zone" mono>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="rack-a">rack-a</SelectItem>
        <SelectItem value="rack-b">rack-b</SelectItem>
      </SelectContent>
    </Select>
  );
}

describe("Select", () => {
  it("shows the value in a trigger drawn like an input", () => {
    render(<ZoneSelect />);
    const trigger = screen.getByRole("combobox", { name: "Zone" });
    expect(trigger).toHaveTextContent("rack-a");
    expect(trigger).toHaveClass("border-line-strong", "font-mono");
  });

  it("opens from the keyboard and picks an option", async () => {
    const onValueChange = vi.fn();
    render(<ZoneSelect onValueChange={onValueChange} />);
    const trigger = screen.getByRole("combobox", { name: "Zone" });
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("option", { name: "rack-b" }));
    expect(onValueChange).toHaveBeenCalledWith("rack-b");
    expect(trigger).toHaveTextContent("rack-b");
  });
});
