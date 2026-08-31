import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Badge } from "./Badge.jsx";

describe("Badge tones", () => {
  it("gives status tones their own colors instead of falling back to neutral", () => {
    render(
      <>
        <Badge tone="neutral">Neutral</Badge>
        <Badge tone="warning">Paused</Badge>
        <Badge tone="info">Phase</Badge>
      </>,
    );

    const neutral = screen.getByText("Neutral").getAttribute("style");
    const warning = screen.getByText("Paused").getAttribute("style");
    const info = screen.getByText("Phase").getAttribute("style");

    expect(warning).not.toBe(neutral);
    expect(info).not.toBe(neutral);
    expect(warning).not.toBe(info);
  });
});
