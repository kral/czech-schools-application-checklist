import { describe, expect, it } from "vitest";

import { CONTACT_FORM_URL } from "./config.ts";

describe("config", () => {
  it("has a contact form for data requests (required by GDPR art. 13)", () => {
    expect(CONTACT_FORM_URL).toMatch(/^https:\/\/forms\.gle\/\w+$/u);
  });
});
