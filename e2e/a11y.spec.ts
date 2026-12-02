import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { answerAll } from "./helpers.ts";

const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 1280, height: 900 },
] as const;
const SCHEMES = ["light", "dark"] as const;
const STATES = ["empty", "complete-ok", "complete-risk"] as const;

for (const viewport of VIEWPORTS) {
  for (const colorScheme of SCHEMES) {
    for (const state of STATES) {
      test(`axe: ${viewport.width}px, ${colorScheme}, ${state}`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.emulateMedia({ colorScheme });
        await page.goto("/");
        if (state !== "empty") {
          await answerAll(page, state === "complete-ok" ? "first" : "last");
        }
        await page.locator("details").evaluateAll((elements) => {
          for (const element of elements) {
            element.setAttribute("open", "");
          }
        });
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();
        expect(results.violations).toEqual([]);
      });
    }
  }
}
