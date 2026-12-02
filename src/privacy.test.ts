import { describe, expect, it } from "vitest";

import headersFile from "../public/_headers?raw";
import {
  CONTENT_SECURITY_POLICY,
  PRIVACY_POINTS,
  PRIVACY_TITLE,
  SECURITY_HEADERS,
} from "./privacy.ts";

/** Hlavičky z `public/_headers` (formát Cloudflare Pages): cesta a odsazené řádky „Název: hodnota“. */
function parseHeaders(text: string): { paths: string[]; headers: Record<string, string> } {
  const lines = text.split("\n").filter((line) => line.trim() !== "" && !line.startsWith("#"));
  const paths = lines.filter((line) => !line.startsWith(" "));
  const headers = Object.fromEntries(
    lines
      .filter((line) => line.startsWith(" "))
      .map((line) => {
        const separator = line.indexOf(":");
        return [line.slice(0, separator).trim(), line.slice(separator + 1).trim()];
      }),
  );
  return { paths, headers };
}

describe("security headers", () => {
  it("public/_headers serves exactly the headers defined in privacy.ts on every path", () => {
    const { paths, headers } = parseHeaders(headersFile);
    expect(paths).toEqual(["/*"]);
    expect(headers).toEqual(SECURITY_HEADERS);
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
