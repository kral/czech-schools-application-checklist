import { describe, expect, it } from "vitest";

import { COMPARISON, INSPIRATION, RELATED_TOOLS } from "./inspiration.ts";

describe("inspiration", () => {
  it("links to the archived original project over https", () => {
    expect(INSPIRATION.url).toMatch(
      /^https:\/\/web\.archive\.org\/web\/\d{14}\/https:\/\/aanpakibp\.kennisnet\.nl\//u,
    );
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

  it.each(RELATED_TOOLS)("related tool $name links over https and is described", (tool) => {
    expect(tool.url).toMatch(/^https:\/\//u);
    expect(tool.description.trim()).not.toBe("");
  });

  it("has unique topics", () => {
    expect(new Set(COMPARISON.map((row) => row.topic)).size).toBe(COMPARISON.length);
  });
});
