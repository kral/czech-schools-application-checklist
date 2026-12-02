import { describe, expect, it } from "vitest";

import { isStale, monthsSince } from "./staleness.ts";

describe("staleness", () => {
  it("counts whole months", () => {
    expect(monthsSince("2026-12-02", new Date(2026, 11, 2))).toBe(0);
    expect(monthsSince("2026-12-02", new Date(2027, 0, 1))).toBe(0);
    expect(monthsSince("2026-12-02", new Date(2027, 0, 2))).toBe(1);
    expect(monthsSince("2026-12-02", new Date(2027, 11, 2))).toBe(12);
  });

  it("flags content older than the limit", () => {
    expect(isStale("2026-12-02", new Date(2027, 11, 1), 12)).toBe(false);
    expect(isStale("2026-12-02", new Date(2027, 11, 2), 12)).toBe(true);
  });

  it("treats a malformed date as very old", () => {
    expect(isStale("", new Date(2027, 0, 1), 12)).toBe(true);
  });
});
