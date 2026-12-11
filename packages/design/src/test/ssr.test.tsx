// @vitest-environment node
import { renderToString } from "react-dom/server";
import * as DS from "../index.ts";

// Every component must render on a server: no window, document or storage at render time.
describe("server rendering", () => {
  it("renders the components without a DOM", () => {
    const html = renderToString(
      <div>
        <DS.Button>Claim host</DS.Button>
        <DS.StatusBadge state="Ready" />
        <DS.Logo />
        <DS.Plate tone="error" />
      </div>,
    );
    expect(html).toContain("Claim host");
    expect(html).toContain("Ready");
  });
});
