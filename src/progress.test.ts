import { describe, expect, it } from "vitest";

import { QUESTIONS } from "./data/questions.ts";
import type { Question } from "./model.ts";
import { progress, questionAnchor, remainingLabel } from "./progress.ts";

function question(id: string, showIf?: Question["showIf"]): Question {
  return {
    id,
    text: `Otázka ${id}`,
    options: [
      { id: "yes", label: "Ano", level: "ok", advice: "V pořádku." },
      { id: "no", label: "Ne", level: "warn", advice: "Ověřte." },
    ],
    explanation: ["Vysvětlení."],
    refs: [],
    ...(showIf === undefined ? {} : { showIf }),
  };
}

const SAMPLE: readonly Question[] = [
  question("a"),
  question("b"),
  question("b1", { questionId: "b", optionIds: ["yes"] }),
  question("c"),
];

describe("progress", () => {
  it("na začátku chybí všechny viditelné otázky", () => {
    const result = progress(SAMPLE, {});
    expect(result.total).toBe(3);
    expect(result.answered).toBe(0);
    expect(result.missing.map((item) => item.question.id)).toStrictEqual(["a", "b", "c"]);
  });

  it("čísluje chybějící otázky stejně jako stránka", () => {
    const result = progress(SAMPLE, { a: "yes" });
    expect(result.answered).toBe(1);
    expect(result.missing.map((item) => item.number)).toStrictEqual([2, 3]);
  });

  it("započítá doplňující otázku, jakmile se zobrazí", () => {
    const result = progress(SAMPLE, { a: "yes", b: "yes" });
    expect(result.total).toBe(4);
    expect(result.answered).toBe(2);
    expect(result.missing.map((item) => [item.number, item.question.id])).toStrictEqual([
      [3, "b1"],
      [4, "c"],
    ]);
  });

  it("nepočítá odpověď na skrytou otázku ani neplatnou odpověď", () => {
    const result = progress(SAMPLE, { a: "neexistuje", b: "no", b1: "yes", c: "no" });
    expect(result.total).toBe(3);
    expect(result.answered).toBe(2);
    expect(result.missing.map((item) => item.question.id)).toStrictEqual(["a"]);
  });

  it("po zodpovězení všeho nic nechybí", () => {
    const result = progress(SAMPLE, { a: "yes", b: "no", c: "yes" });
    expect(result.answered).toBe(result.total);
    expect(result.missing).toStrictEqual([]);
  });

  it("u skutečných otázek přibudou po odpovědi „AI: ano“ doplňující otázky", () => {
    const before = progress(QUESTIONS, {});
    const after = progress(QUESTIONS, { ai: "yes" });
    expect(after.total).toBeGreaterThan(before.total);
    expect(after.answered).toBe(1);
  });
});

describe("questionAnchor", () => {
  it("dává každé otázce jiné id, které se nekryje s názvem pole", () => {
    const anchors = QUESTIONS.map((item) => questionAnchor(item.id));
    expect(new Set(anchors).size).toBe(QUESTIONS.length);
    expect(questionAnchor("age")).toBe("otazka-age");
  });
});

describe("remainingLabel", () => {
  it.each([
    [1, "Zbývá 1 otázka"],
    [2, "Zbývají 2 otázky"],
    [4, "Zbývají 4 otázky"],
    [5, "Zbývá 5 otázek"],
    [14, "Zbývá 14 otázek"],
  ])("skloňuje počet %i", (count, expected) => {
    expect(remainingLabel(count)).toBe(expected);
  });
});
