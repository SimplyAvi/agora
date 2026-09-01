import { describe, expect, it } from "vitest";
import colorsCss from "./colors.css?raw";

// The token file is the app's color contract: every surface and text color in
// the UI resolves through these custom properties. Parse it into a resolved
// sRGB model and score the text/surface pairings against WCAG 2.1 SC 1.4.3.
const declarations = Object.fromEntries(
  [...colorsCss.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [
    name,
    value.trim(),
  ]),
);

function token(name) {
  let value = declarations[name];
  while (/var\(/.test(value)) {
    value = value.replace(/var\(\s*--([\w-]+)\s*\)/g, (_, ref) => declarations[ref]);
  }
  return value;
}

function channels(hex) {
  const digits = hex.replace("#", "");
  const full = digits.length === 3 ? [...digits].map((d) => d + d).join("") : digits;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
}

function luminance(hex) {
  const linear = channels(hex).map((value) => {
    const channel = value / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrast(textToken, surfaceToken) {
  const a = luminance(token(textToken));
  const b = luminance(token(surfaceToken));
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

const TEXT_TOKENS = ["text-body", "text-strong", "text-muted", "text-subtle"];
const SURFACE_TOKENS = [
  "surface-page",
  "surface-card",
  "surface-raised",
  "surface-sunken",
  "surface-muted",
];

describe("color token contrast", () => {
  it.each(TEXT_TOKENS.flatMap((text) => SURFACE_TOKENS.map((surface) => [text, surface])))(
    "%s on %s meets WCAG AA for body text",
    (text, surface) => {
      expect(contrast(text, surface)).toBeGreaterThanOrEqual(4.5);
    },
  );

  it("keeps the locked reward tier range caption readable", () => {
    // RewardTier renders its range caption as --text-subtle on --surface-sunken.
    expect(contrast("text-subtle", "surface-sunken")).toBeGreaterThanOrEqual(4.5);
  });
});
