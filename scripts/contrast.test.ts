import { readFileSync } from "node:fs";
import { resolve as resolvePath } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Colour contrast is checked here because axe cannot measure contrast in jsdom.
 * Every text role must reach WCAG AA (4.5:1) on the surfaces it is used on, in every mode,
 * and 7:1 (AAA) in the two increased-contrast modes. Field borders must reach 3:1 (WCAG 1.4.11).
 */
type Value = string | { alias: string };
type Variable = { name: string; values: Record<string, Value> };
const tokens = JSON.parse(readFileSync(resolvePath(process.cwd(), "tokens/figma-variables.json"), "utf8"));
const primitives = new Map<string, string>(
  (tokens.collections["Startline / Primitives"].variables as Variable[]).map((v) => [
    v.name,
    v.values.Value as string,
  ]),
);
const semantic = new Map<string, Variable>(
  (tokens.collections["Startline / Colour"].variables as Variable[]).map((v) => [v.name, v]),
);

function resolve(name: string, mode: string): string {
  const value = semantic.get(name)?.values[mode];
  if (value === undefined) throw new Error(`Unknown token ${name} in ${mode}`);
  const hex = typeof value === "string" ? value : primitives.get(value.alias);
  if (!hex) throw new Error(`Unresolved alias for ${name} in ${mode}`);
  return hex;
}

function luminance(hex: string): number {
  const channel = (i: number) => parseInt(hex.slice(i, i + 2), 16) / 255;
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(channel(1)) + 0.7152 * lin(channel(3)) + 0.0722 * lin(channel(5));
}

function contrast(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

const TEXT_PAIRS: [string, string][] = [
  ["Text/Primary", "Surface/Warm"],
  ["Text/Primary", "Surface/Primary"],
  ["Text/Secondary", "Surface/Warm"],
  ["Text/Secondary", "Surface/Primary"],
  ["Text/Brand", "Surface/Warm"],
  ["Text/Brand", "Surface/Primary"],
  ["Text/Inverse", "Action/Primary"],
  ["Text/Inverse", "Surface/Brand"],
  ["Text/Info", "Status/Info Subtle"],
  ["Text/Success", "Status/Success Subtle"],
  ["Text/Warning", "Status/Warning Subtle"],
  ["Text/Warning", "Surface/Primary"],
  ["Text/Error", "Status/Error Subtle"],
  ["Text/Error", "Surface/Primary"],
  ["Text/On Danger", "Action/Danger"],
  ["Text/Brand", "Action/Secondary"],
  ["Navigation/Foreground Active", "Surface/Primary"],
  ["Navigation/Foreground Inactive", "Surface/Primary"],
];
const MODES = ["Light", "Dark", "IC - Light", "IC - Dark"];

describe("colour contrast", () => {
  for (const mode of MODES) {
    const target = mode.startsWith("IC") ? 7 : 4.5;
    for (const [text, surface] of TEXT_PAIRS) {
      it(`${text} on ${surface} reaches ${target}:1 in ${mode}`, () => {
        expect(contrast(resolve(text, mode), resolve(surface, mode))).toBeGreaterThanOrEqual(target);
      });
    }
    it(`Border/Default on Surface/Primary reaches 3:1 in ${mode}`, () => {
      expect(
        contrast(resolve("Border/Default", mode), resolve("Surface/Primary", mode)),
      ).toBeGreaterThanOrEqual(3);
    });
  }
});
