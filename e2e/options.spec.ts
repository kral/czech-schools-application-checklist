import { expect, test, type Page } from "@playwright/test";

import { QUESTIONS } from "../src/data/questions.ts";
import { VERDICT } from "../src/evaluate.ts";
import type { AnswerOption, Question } from "../src/model.ts";

/**
 * Proklikne každou možnost každé otázky. Ostatní otázky mají odpověď „v pořádku“ a AI je zapnutá,
 * takže jsou vidět všechny otázky a výsledek určuje jen zkoušená možnost.
 */

/** Výchozí odpověď: u AI „Ano“ (zobrazí doplňující otázky), jinde první možnost „v pořádku“. */
function baselineOption(question: Question): AnswerOption {
  const option =
    question.id === "ai"
      ? question.options.find((candidate) => candidate.id === "yes")
      : question.options.find((candidate) => candidate.level === "ok");
  if (option === undefined) {
    throw new Error(`Otázka ${question.id} nemá odpověď „v pořádku“.`);
  }
  return option;
}

function radio(page: Page, questionId: string, optionId: string): ReturnType<Page["locator"]> {
  return page.locator(`input[name="${questionId}"][value="${optionId}"]`);
}

/** Vyplní výchozí odpovědi v pořadí otázek (doplňující otázky se objeví až po odpovědi na AI). */
async function answerBaseline(page: Page, index = 0): Promise<void> {
  const question = QUESTIONS[index];
  if (question === undefined) {
    return;
  }
  await radio(page, question.id, baselineOption(question).id).check({ force: true });
  await answerBaseline(page, index + 1);
}

/** Počet možností první doplňující otázky k AI, když je vidět. */
const AI_EMOTION_OPTIONS =
  QUESTIONS.find((question) => question.id === "aiEmotion")?.options.length ?? 0;

const CASES = QUESTIONS.flatMap((question, index) =>
  question.options.map((option) => ({
    number: index + 1,
    question,
    option,
    aiEmotionInputs: question.id === "ai" && option.id === "no" ? 0 : AI_EMOTION_OPTIONS,
  })),
);

test.describe.configure({ mode: "parallel" });

test("pokrývá všechny možnosti všech otázek", () => {
  expect(AI_EMOTION_OPTIONS).toBeGreaterThan(0);
  const total = QUESTIONS.reduce((sum, question) => sum + question.options.length, 0);
  expect(CASES).toHaveLength(total);
});

for (const { number, question, option, aiEmotionInputs } of CASES) {
  test(`otázka ${number} (${question.id}), možnost „${option.id}“`, async ({ page }) => {
    await page.goto("/");
    await answerBaseline(page);
    await radio(page, question.id, option.id).check({ force: true });

    const card = page.locator(`#otazka-${question.id}`);
    await expect(radio(page, question.id, option.id)).toBeChecked();
    await expect(card.locator("output.advice")).toContainText(option.advice);
    await expect(page.locator("input[name=aiEmotion]")).toHaveCount(aiEmotionInputs);

    const verdict = page.locator(".result .verdict");
    await expect(verdict).toHaveClass(new RegExp(`\\bverdict-${option.level}\\b`, "u"));
    await expect(page.locator("#result-title")).toHaveText(VERDICT[option.level].title);
  });
}
