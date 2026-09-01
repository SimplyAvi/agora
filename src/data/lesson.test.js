import { afterEach, describe, expect, it, vi } from "vitest";

describe("scenario access URL", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("falls back to the demo join URL when no public base URL is configured", async () => {
    vi.stubEnv("VITE_AGORA_PUBLIC_BASE_URL", "");
    vi.resetModules();

    const { scenario } = await import("./lesson.js");

    expect(scenario.accessUrl).toBe("agora.school/join");
  });

  it("builds the join URL from the configured public base URL", async () => {
    vi.stubEnv("VITE_AGORA_PUBLIC_BASE_URL", "https://example-school.agora.test/");
    vi.resetModules();

    const { scenario } = await import("./lesson.js");

    expect(scenario.accessUrl).toBe("example-school.agora.test/join");
  });
});
