import { describe, expect, it } from "vitest";

import { ACTS } from "./data/acts.ts";
import { LEADERSHIP_CHECKS } from "./data/leadership.ts";
import { collectActs, shortRef } from "./report.ts";

const gdpr = (provision: string) => ({ act: ACTS.gdpr.name, provision, url: ACTS.gdpr.url });
const zou = { act: ACTS.zou.name, provision: "§ 7", url: ACTS.zou.url };

describe("collectActs", () => {
  it("groups provisions by act in order of first use without duplicates", () => {
    expect(collectActs([gdpr("čl. 8"), zou, gdpr("čl. 13"), gdpr("čl. 8")])).toEqual([
      { act: ACTS.gdpr.name, url: ACTS.gdpr.url, provisions: ["čl. 8", "čl. 13"] },
      { act: ACTS.zou.name, url: ACTS.zou.url, provisions: ["§ 7"] },
    ]);
  });
});

describe("shortRef", () => {
  it("uses the short act name", () => {
    expect(shortRef(gdpr("čl. 24"))).toBe("GDPR čl. 24");
  });

  it("falls back to the full act name", () => {
    expect(shortRef({ act: "Jiný předpis", provision: "§ 1", url: "https://example.org" })).toBe(
      "Jiný předpis § 1",
    );
  });
});

describe("leadership checks", () => {
  it.each(LEADERSHIP_CHECKS)("$text cites a provision", (check) => {
    expect(check.text.trim()).not.toBe("");
    expect(check.refs.length).toBeGreaterThan(0);
  });
});
