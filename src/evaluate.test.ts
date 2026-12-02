import { describe, expect, it } from "vitest";

import { QUESTIONS } from "./data/questions.ts";
import {
  evaluate,
  mostlyUnknown,
  pruneHidden,
  selectedOption,
  stopCauses,
  unknownTotal,
  visibleQuestions,
  worstLevel,
} from "./evaluate.ts";
import type { Answers, Question } from "./model.ts";

function completeResult(questions: readonly Question[], answers: Answers) {
  const result = evaluate(questions, answers);
  if (!result.complete) {
    throw new Error("Expected a complete evaluation.");
  }
  return result;
}

function missingIds(questions: readonly Question[], answers: Answers): string[] {
  const result = evaluate(questions, answers);
  return result.complete ? [] : result.missing.map((x) => x.id);
}

const q = (id: string, showIf?: Question["showIf"]): Question => ({
  id,
  text: id,
  options: [
    { id: "ok", label: "ok", level: "ok", advice: "" },
    { id: "warn", label: "warn", level: "warn", advice: "" },
    { id: "stop", label: "stop", level: "stop", advice: "" },
  ],
  explanation: ["x"],
  refs: [],
  ...(showIf === undefined ? {} : { showIf }),
});

const SAMPLE: readonly Question[] = [
  q("a"),
  q("b"),
  q("c", { questionId: "a", optionIds: ["warn"] }),
];

describe("worstLevel", () => {
  it("returns ok for no levels", () => {
    expect(worstLevel([])).toBe("ok");
  });

  it("picks the most severe level", () => {
    expect(worstLevel(["ok", "warn", "ok"])).toBe("warn");
    expect(worstLevel(["warn", "stop", "ok"])).toBe("stop");
  });
});

describe("visibleQuestions", () => {
  it("hides conditional questions until their trigger is answered", () => {
    expect(visibleQuestions(SAMPLE, {}).map((x) => x.id)).toEqual(["a", "b"]);
    expect(visibleQuestions(SAMPLE, { a: "ok" }).map((x) => x.id)).toEqual(["a", "b"]);
    expect(visibleQuestions(SAMPLE, { a: "warn" }).map((x) => x.id)).toEqual(["a", "b", "c"]);
  });
});

describe("selectedOption", () => {
  it("ignores unknown option ids", () => {
    expect(selectedOption(q("a"), { a: "nope" })).toBeUndefined();
    expect(selectedOption(q("a"), { a: "stop" })?.level).toBe("stop");
  });
});

describe("evaluate", () => {
  it("reports missing answers", () => {
    expect(evaluate(SAMPLE, { a: "warn" }).complete).toBe(false);
    expect(missingIds(SAMPLE, { a: "warn" })).toEqual(["b", "c"]);
  });

  it("ignores answers to hidden questions", () => {
    const result = evaluate(SAMPLE, { a: "ok", b: "ok", c: "stop" });
    expect(result).toMatchObject({ complete: true, level: "ok", findings: [] });
  });

  it("sorts findings by severity", () => {
    const answers: Answers = { a: "warn", b: "stop", c: "warn" };
    const result = completeResult(SAMPLE, answers);
    expect(result.level).toBe("stop");
    expect(result.findings.map((x) => x.question.id)).toEqual(["b", "a", "c"]);
  });
});

describe("question data", () => {
  const ids = QUESTIONS.map((x) => x.id);

  it("has unique question ids", () => {
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(QUESTIONS)("$id is complete and consistent", (question) => {
    expect(question.text.trim()).not.toBe("");
    expect(question.explanation.length).toBeGreaterThan(0);
    expect(question.refs.length).toBeGreaterThan(0);
    expect(question.options.length).toBeGreaterThanOrEqual(2);

    const optionIds = question.options.map((x) => x.id);
    expect(new Set(optionIds).size).toBe(optionIds.length);
    expect(question.options.some((x) => x.level === "ok")).toBe(true);
    expect(question.options.find((x) => x.id === "unknown")?.level).toBe("warn");

    for (const option of question.options) {
      expect(option.label.trim()).not.toBe("");
      expect(option.advice.trim()).not.toBe("");
    }
    for (const reference of question.refs) {
      expect(reference.url).toMatch(/^https:\/\/(e-sbirka\.gov\.cz|eur-lex\.europa\.eu)\//u);
      expect(reference.provision.trim()).not.toBe("");
    }
  });

  const conditional = QUESTIONS.flatMap((x) =>
    x.showIf === undefined ? [] : [{ id: x.id, ...x.showIf }],
  );

  it("has conditional questions", () => {
    expect(conditional.length).toBeGreaterThan(0);
  });

  it.each(conditional)("$id has a valid trigger", ({ id, questionId, optionIds }) => {
    const trigger = QUESTIONS.find((x) => x.id === questionId);
    expect(optionIds.length).toBeGreaterThan(0);
    expect(trigger?.options.map((x) => x.id)).toEqual(expect.arrayContaining([...optionIds]));
    expect(ids.indexOf(questionId)).toBeLessThan(ids.indexOf(id));
  });
});

describe("pruneHidden", () => {
  it("drops answers to hidden questions, including chained ones", () => {
    const chained: readonly Question[] = [
      q("a"),
      q("b", { questionId: "a", optionIds: ["warn"] }),
      q("c", { questionId: "b", optionIds: ["stop"] }),
    ];
    expect(pruneHidden(chained, { a: "ok", b: "stop", c: "ok" })).toEqual({ a: "ok" });
    expect(pruneHidden(chained, { a: "warn", b: "stop", c: "ok" })).toEqual({
      a: "warn",
      b: "stop",
      c: "ok",
    });
  });

  it("keeps unanswered visible questions out", () => {
    expect(pruneHidden(SAMPLE, { b: "ok" })).toEqual({ b: "ok" });
  });
});

describe("stopCauses and mostlyUnknown", () => {
  const unknownQ: Question = {
    ...q("u"),
    options: [
      { id: "ok", label: "ok", level: "ok", advice: "" },
      { id: "unknown", label: "Nevím", level: "warn", advice: "" },
    ],
  };

  it("lists the answers that caused red", () => {
    const result = completeResult(SAMPLE, { a: "ok", b: "stop" });
    expect(stopCauses(result.answered).map((x) => x.question.id)).toEqual(["b"]);
  });

  it("detects when at least half of the answers are unknown", () => {
    const qs = [unknownQ, { ...unknownQ, id: "v" }, { ...unknownQ, id: "w" }];
    const half = completeResult(qs, { u: "unknown", v: "unknown", w: "ok" });
    expect(mostlyUnknown(half.answered)).toBe(true);
    expect(unknownTotal(half.answered)).toBe(2);
    const few = completeResult(qs, { u: "unknown", v: "ok", w: "ok" });
    expect(mostlyUnknown(few.answered)).toBe(false);
    expect(mostlyUnknown([])).toBe(false);
  });
});
