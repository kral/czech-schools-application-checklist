import { describe, expect, it } from "vitest";

import { OFFICIAL_SOURCES } from "./official.ts";

describe("official sources", () => {
  it.each(OFFICIAL_SOURCES)("$title links to an official https site", (source) => {
    expect(source.url).toMatch(
      /^https:\/\/(www\.)?(digitalizace\.rvp\.cz|msmt\.gov\.cz|uoou\.gov\.cz|edu\.cz)\//u,
    );
    expect(source.publisher.trim()).not.toBe("");
  });
});
