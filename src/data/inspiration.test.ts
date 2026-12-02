import { describe, expect, it } from "vitest";

import { COMPARISON, INSPIRATION } from "./inspiration.ts";

describe("inspiration", () => {
  it("links to the original project over https", () => {
    expect(INSPIRATION.url).toMatch(/^https:\/\/aanpakibp\.kennisnet\.nl\//u);
    expect(INSPIRATION.organizationUrl).toMatch(/^https:\/\/www\.kennisnet\.nl\//u);
  });

  it("states that this is not an official MŠMT tool", () => {
    expect(INSPIRATION.intro).toContain("není to oficiální nástroj MŠMT");
  });

  it.each(COMPARISON)("row $topic is complete", (row) => {
    expect(row.topic.trim()).not.toBe("");
    expect(row.kennisnet.trim()).not.toBe("");
    expect(row.ours.trim()).not.toBe("");
  });

  it("has unique topics", () => {
    expect(new Set(COMPARISON.map((row) => row.topic)).size).toBe(COMPARISON.length);
  });
});
