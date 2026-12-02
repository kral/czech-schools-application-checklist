import { expect, test } from "@playwright/test";

import { answerAll } from "./helpers.ts";

test("odpovědi přežijí obnovení a reset je smaže i z úložiště", async ({ page }) => {
  await page.goto("/");
  await page.fill("input[name=appName]", "Kahoot!");
  await answerAll(page);
  await expect(page.locator("#result-title")).toBeVisible();

  page.on("dialog", (dialog) => dialog.accept());
  await page.reload();
  await expect(page.locator("input[name=appName]")).toHaveValue("Kahoot!");
  await expect(page.locator("fieldset.question:not(:has(input:checked))")).toHaveCount(0);

  await page.getByRole("button", { name: "Začít znovu" }).click();
  await page.getByRole("button", { name: "Ano, smazat" }).click();
  await expect(page.locator("input[type=radio]:checked")).toHaveCount(0);
  const keys = await page.evaluate(() => Object.keys(globalThis.sessionStorage));
  expect(keys).toEqual([]);
});

test("skrytá otázka zapomene odpověď", async ({ page }) => {
  await page.goto("/");
  await page.check("input[name=ai][value=yes]", { force: true });
  await page.check("input[name=aiEmotion][value=yes]", { force: true });
  await page.check("input[name=ai][value=no]", { force: true });
  await expect(page.locator("input[name=aiEmotion]")).toHaveCount(0);
  await page.check("input[name=ai][value=yes]", { force: true });
  await expect(page.locator("input[name=aiEmotion]:checked")).toHaveCount(0);
});

test("nová karta začíná prázdná", async ({ page, context }) => {
  await page.goto("/");
  await answerAll(page);
  const other = await context.newPage();
  await other.goto("/");
  await expect(other.locator("input[type=radio]:checked")).toHaveCount(0);
});

test("„Nevím“ u AI zobrazí doplňující otázky", async ({ page }) => {
  await page.goto("/");
  await page.check("input[name=ai][value=unknown]", { force: true });
  await expect(page.locator("input[name=aiEmotion]")).toHaveCount(3);
  await expect(page.locator("input[name=aiAssessment]")).toHaveCount(3);
  await expect(page.locator("input[name=aiPersonal]")).toHaveCount(3);
});

test("odkaz v záhlaví rozbalí srovnání s nizozemským app checkerem", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /srovnání s ním/u }).click();
  await expect(page.locator("#inspirace")).toHaveAttribute("open", "");
  await expect(page.locator("#inspirace")).toBeFocused();
  await page.getByRole("link", { name: "Zpět na začátek checklistu" }).click();
  await expect(page.locator("#top")).toBeFocused();
});
