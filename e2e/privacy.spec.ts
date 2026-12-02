import { expect, test } from "@playwright/test";

import { answerAll, recordTraffic } from "./helpers.ts";

test("nic neodesílá a ukládá jen do sessionStorage", async ({ page, baseURL }) => {
  const traffic = recordTraffic(page);
  await page.goto("/");
  await page.fill("input[name=appName]", "Kahoot!");
  await answerAll(page);
  await page.reload();
  await page.emulateMedia({ media: "print" });
  await page.emulateMedia({ media: "screen" });

  const ownOrigin = `GET ${baseURL ?? ""}/`;
  expect(traffic.requests.filter((request) => !request.startsWith(ownOrigin))).toEqual([]);
  expect(traffic.problems).toEqual([]);

  const storage = await page.evaluate(async () => ({
    local: globalThis.localStorage.length,
    session: Object.keys(globalThis.sessionStorage),
    cookie: document.cookie,
    databases: (await globalThis.indexedDB.databases()).length,
  }));
  expect(storage).toEqual({
    local: 0,
    session: ["czech-schools-application-checklist:v3"],
    cookie: "",
    databases: 0,
  });
});

test("hlavička CSP zakazuje odesílání", async ({ page }) => {
  const response = await page.goto("/");
  const csp = response?.headers()["content-security-policy"] ?? "";
  expect(csp).toContain("connect-src 'none'");
  expect(csp).toContain("form-action 'none'");
  const blocked = await page.evaluate(async () => {
    try {
      await globalThis.fetch("/");
      return false;
    } catch {
      return true;
    }
  });
  expect(blocked).toBe(true);
});
