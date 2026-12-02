import { describe, expect, it } from "vitest";

import { LEGAL_AS_OF } from "./config.ts";
import { QUESTIONS } from "./data/questions.ts";
import { VERDICT } from "./evaluate.ts";
import type { Question } from "./model.ts";
import { cz, czQuestion } from "./typography.ts";

const N = " ";

describe("cz", () => {
  it("binds single-letter prepositions and conjunctions to the next word", () => {
    expect(cz("Škola s ním musí mít smlouvu o zpracování")).toBe(
      `Škola s${N}ním musí mít smlouvu o${N}zpracování`,
    );
    expect(cz("V aplikaci a v prohlížeči")).toBe(`V${N}aplikaci a${N}v${N}prohlížeči`);
    expect(cz("(k tomu) „i když“")).toBe(`(k${N}tomu) „i${N}když“`);
  });

  it("leaves letters inside words and list markers alone", () => {
    expect(cz("písm. a) nebo data")).toBe(`písm.${N}a) nebo data`);
    expect(cz("klíč. Další věta")).toBe("klíč. Další věta");
  });

  it("binds legal abbreviations, numbers and units", () => {
    expect(cz("§ 7 zákona č. 110/2019 Sb., o zpracování")).toBe(
      `§${N}7 zákona č.${N}110/2019${N}Sb., o${N}zpracování`,
    );
    expect(cz("čl. 6 odst. 1 písm. b) a f)")).toBe(`čl.${N}6 odst.${N}1 písm.${N}b) a${N}f)`);
    expect(cz("Čl. 8: dítě do 15 let, 50 % žáků, např. 200 Kč")).toBe(
      `Čl.${N}8: dítě do 15${N}let, 50${N}% žáků, např.${N}200${N}Kč`,
    );
  });

  it("binds dates", () => {
    expect(cz("ke dni 2. 12. 2026")).toBe(`ke dni 2.${N}12.${N}2026`);
    expect(LEGAL_AS_OF).toBe(`2.${N}12.${N}2026`);
  });

  it("fixes quotes, dashes and ellipses", () => {
    expect(cz('Tlačítko "Uložit" - hotovo...')).toBe(`Tlačítko „Uložit“${N}– hotovo…`);
    expect(cz("škola – správce")).toBe(`škola${N}– správce`);
    expect(cz("e-Sbírka, 2016/679")).toBe("e-Sbírka, 2016/679");
  });

  it("is idempotent", () => {
    const once = cz('A v § 7 "x" - viz čl. 8 z 2. 12. 2026...');
    expect(cz(once)).toBe(once);
  });
});

describe("czQuestion", () => {
  const base: Question = {
    id: "a",
    text: "Je to v pořádku?",
    options: [
      { id: "yes", label: "Ano, s výhradou", level: "ok", advice: "Poraďte se s vedením." },
    ],
    explanation: ["Podle čl. 8 odst. 1."],
    refs: [{ act: "Zákon č. 110/2019 Sb.", provision: "§ 7", url: "https://e-sbirka.gov.cz/x" }],
    showIf: { questionId: "b", optionIds: ["yes"] },
  };

  it("typesets every text and keeps ids, levels and links", () => {
    expect(czQuestion(base)).toEqual({
      id: "a",
      text: `Je to v${N}pořádku?`,
      options: [
        { id: "yes", label: `Ano, s${N}výhradou`, level: "ok", advice: `Poraďte se s${N}vedením.` },
      ],
      explanation: [`Podle čl.${N}8 odst.${N}1.`],
      refs: [
        {
          act: `Zákon č.${N}110/2019${N}Sb.`,
          provision: `§${N}7`,
          url: "https://e-sbirka.gov.cz/x",
        },
      ],
      showIf: { questionId: "b", optionIds: ["yes"] },
    });
    expect(czQuestion(base)).not.toHaveProperty("hint");
  });

  it("typesets the hint when present", () => {
    expect(czQuestion({ ...base, hint: "Najdete to v nastavení." }).hint).toBe(
      `Najdete to v${N}nastavení.`,
    );
  });
});

describe("typography of the data", () => {
  const texts = [
    ...QUESTIONS.flatMap((question) => [
      question.text,
      question.hint ?? "",
      ...question.explanation,
      ...question.options.flatMap((option) => [
        option.label,
        option.advice,
        option.printAdvice ?? "",
      ]),
      ...question.refs.flatMap((reference) => [reference.act, reference.provision]),
    ]),
    ...Object.values(VERDICT).flatMap((verdict) => [verdict.title, verdict.text]),
  ];

  it("is already typeset", () => {
    for (const text of texts) {
      expect(cz(text)).toBe(text);
    }
  });

  it("has no straight quotes, triple dots or hyphens used as dashes", () => {
    for (const text of texts) {
      expect(text).not.toMatch(/"|\.\.\.| - /u);
    }
  });

  it("uses non-breaking spaces in legal citations", () => {
    const provisions = QUESTIONS.flatMap((question) => question.refs.map((x) => x.provision));
    expect(provisions.some((x) => x.includes(`čl.${N}`))).toBe(true);
    for (const provision of provisions) {
      expect(provision).not.toMatch(/(?:§|čl\.|odst\.|písm\.) /u);
    }
  });
});
