import { describe, expect, it } from "vitest";

import vercelJson from "../vercel.json";
import {
  CONTENT_SECURITY_POLICY,
  PRIVACY_POINTS,
  PRIVACY_TITLE,
  SECURITY_HEADERS,
} from "./privacy.ts";

interface VercelConfig {
  readonly headers: readonly {
    readonly source: string;
    readonly headers: readonly { readonly key: string; readonly value: string }[];
  }[];
}

const vercel: VercelConfig = vercelJson;

describe("security headers", () => {
  it("vercel.json serves exactly the headers defined in privacy.ts", () => {
    const served = Object.fromEntries(
      vercel.headers.flatMap((rule) => rule.headers).map(({ key, value }) => [key, value]),
    );
    expect(vercel.headers.map((rule) => rule.source)).toEqual(["/(.*)"]);
    expect(served).toEqual(SECURITY_HEADERS);
  });

  it.each(["connect-src 'none'", "form-action 'none'", "default-src 'none'"])(
    "CSP blocks sending data: %s",
    (directive) => {
      expect(CONTENT_SECURITY_POLICY).toContain(directive);
    },
  );

  it("CSP allows nothing from other origins", () => {
    expect(CONTENT_SECURITY_POLICY).not.toMatch(/https?:|\*/u);
  });
});

describe("privacy copy", () => {
  it("promises no storage, no sending and no tracking", () => {
    const text = PRIVACY_POINTS.join(" ");
    expect(PRIVACY_TITLE).toContain("nikam neodesílají");
    expect(text).toContain("po jejím zavření zmizí");
    expect(text).toContain("Začít znovu");
    expect(text).toContain("nepoužívá cookies");
  });
});
