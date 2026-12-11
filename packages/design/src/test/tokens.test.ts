import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { brand, status, themeDark, themeLight, toneTokens, tones } from "../tokens/index.ts";

const require = createRequire(import.meta.url);
const root = path.resolve(__dirname, "../..");
const { generate, loadTokens } = require(path.join(root, "scripts/build.cjs"));

describe("tokens", () => {
  it("the generated files match tokens.json", () => {
    for (const [name, content] of Object.entries(generate(loadTokens()) as Record<string, string>)) {
      expect(fs.readFileSync(path.join(root, name), "utf8"), `${name} is stale: run npm run build`).toBe(content);
    }
  });

  it("keeps forge amber as the accent with void ink on it", () => {
    expect(brand.forge).toBe("#EF9743");
    expect(themeLight.accent).toBe(brand.forge);
    expect(themeLight["on-accent"]).toBe(brand.void);
    expect(themeDark["on-accent"]).toBe(brand.void);
  });

  it("gives both themes the same names", () => {
    expect(Object.keys(themeDark).sort()).toEqual(Object.keys(themeLight).sort());
  });

  it("maps every tone to tokens that exist", () => {
    const names = new Set([...Object.keys(themeLight), ...Object.keys(status).map((k) => `status-${k}`)]);
    for (const t of tones) {
      for (const n of Object.values(toneTokens[t])) expect(names.has(n), `${t}: ${n}`).toBe(true);
    }
  });
});
