import { render, screen } from "@testing-library/react";
import { Terminal, TerminalComment, TerminalPrompt } from "./Terminal.tsx";

describe("Terminal", () => {
  it("renders commands after a prompt and comments muted", () => {
    const { container } = render(
      <Terminal
        title="capi-system"
        lines={[
          "# Hosts the controller has enrolled",
          "$ kubectl get physicalhosts -n capi-system",
          "NAME         STATE       ZONE",
          "bmh-r12-04   Inspecting  rack-a",
        ]}
      />,
    );
    expect(screen.getByText("capi-system")).toBeInTheDocument();
    const command = container.querySelector('[data-kind="command"]')!;
    expect(command).toHaveTextContent("$ kubectl get physicalhosts -n capi-system");
    expect(command.firstElementChild!.className).toContain("text-code-key");
    expect(container.querySelector('[data-kind="comment"]')!.className).toContain("text-code-muted");
    expect(container.querySelectorAll('[data-kind="output"]')).toHaveLength(2);
  });

  it("renders text, never HTML", () => {
    const { container } = render(<Terminal lines={["<b>bmh-r12-04</b>"]} />);
    expect(container.querySelector("b")).toBeNull();
    expect(screen.getByText("<b>bmh-r12-04</b>")).toBeInTheDocument();
  });

  it("takes explicit kinds", () => {
    const { container } = render(<Terminal lines={[{ text: "# not a comment", kind: "output" }]} />);
    expect(container.querySelector('[data-kind="output"]')).toHaveTextContent("# not a comment");
  });

  it("drops the bar with title=null and is a region when named", () => {
    render(
      <Terminal title={null} aria-label="Inspection log">
        <TerminalPrompt />
        clusterctl describe cluster k3s
        {"\n"}
        <TerminalComment># 3 machines</TerminalComment>
      </Terminal>,
    );
    const region = screen.getByRole("region", { name: "Inspection log" });
    expect(region).not.toHaveTextContent("terminal");
    expect(region).toHaveTextContent("# 3 machines");
  });
});
