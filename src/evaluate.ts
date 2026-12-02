import type { AnswerOption, Answers, Level, Question } from "./model.ts";
import { cz } from "./typography.ts";

const SEVERITY: Readonly<Record<Level, number>> = { ok: 0, warn: 1, stop: 2 };

export function worstLevel(levels: readonly Level[]): Level {
  let worst: Level = "ok";
  for (const level of levels) {
    if (SEVERITY[level] > SEVERITY[worst]) {
      worst = level;
    }
  }
  return worst;
}

/**
 * Odpovědi jen na otázky, které jsou při daných odpovědích vidět. Odpověď na skrytou otázku
 * se zahodí, aby se po jejím opětovném zobrazení tiše nevrátila. Podmínky `showIf` odkazují
 * jen na dřívější otázky, takže stačí jeden průchod v pořadí.
 */
export function pruneHidden(questions: readonly Question[], answers: Answers): Answers {
  const kept: Record<string, string> = {};
  for (const question of questions) {
    const visible =
      question.showIf === undefined ||
      question.showIf.optionIds.includes(kept[question.showIf.questionId] ?? "");
    const optionId = answers[question.id];
    if (visible && optionId !== undefined) {
      kept[question.id] = optionId;
    }
  }
  return kept;
}

/** Otázky, které se mají při daných odpovědích zobrazit. */
export function visibleQuestions(questions: readonly Question[], answers: Answers): Question[] {
  return questions.filter(
    (question) =>
      question.showIf === undefined ||
      question.showIf.optionIds.includes(answers[question.showIf.questionId] ?? ""),
  );
}

export function selectedOption(question: Question, answers: Answers): AnswerOption | undefined {
  const optionId = answers[question.id];
  return question.options.find((option) => option.id === optionId);
}

export interface AnsweredQuestion {
  readonly question: Question;
  readonly option: AnswerOption;
}

export type Evaluation =
  | { readonly complete: false; readonly missing: readonly Question[] }
  | {
      readonly complete: true;
      readonly level: Level;
      readonly answered: readonly AnsweredQuestion[];
      /** Odpovědi s úrovní warn nebo stop, nejzávažnější první. */
      readonly findings: readonly AnsweredQuestion[];
    };

export function evaluate(questions: readonly Question[], answers: Answers): Evaluation {
  const visible = visibleQuestions(questions, answers);
  const answered: AnsweredQuestion[] = [];
  const missing: Question[] = [];

  for (const question of visible) {
    const option = selectedOption(question, answers);
    if (option === undefined) {
      missing.push(question);
    } else {
      answered.push({ question, option });
    }
  }

  if (missing.length > 0) {
    return { complete: false, missing };
  }

  const findings = answered
    .filter((item) => item.option.level !== "ok")
    .toSorted((a, b) => SEVERITY[b.option.level] - SEVERITY[a.option.level]);

  return {
    complete: true,
    level: worstLevel(answered.map((item) => item.option.level)),
    answered,
    findings,
  };
}

interface Verdict {
  readonly title: string;
  readonly text: string;
}

const VERDICT_TEXTS: Readonly<Record<Level, Verdict>> = {
  ok: {
    title: "Checklist nenašel překážku",
    text: "V odpovědích na otázky tohoto checklistu se neobjevilo nic, co by použití ve výuce bránilo. Checklist ale neověřuje všechno: body níže má posoudit vedení školy. Při změně podmínek nebo funkcí aplikace jej projděte znovu.",
  },
  warn: {
    title: "Před použitím se poraďte s vedením",
    text: "Některé odpovědi vyžadují ověření. Projděte doporučení níže a vyhodnocení předejte vedení školy nebo pověřenci pro ochranu osobních údajů.",
  },
  stop: {
    title: "Aplikaci zatím nepoužívejte",
    text: "Alespoň jedna odpověď ukazuje na vážné riziko pro žáky nebo na možný rozpor s předpisy. Vyhodnocení (PDF) předejte vedení školy a body označené „Riziko“ s ním projděte dřív, než aplikaci se žáky použijete.",
  },
};

/** Zobrazuje se u každého verdiktu na obrazovce i v PDF. */
export const RESULT_DISCLAIMER = cz(
  "Výsledek vychází jen z odpovědí, které vyplnil učitel podle svých znalostí; nikdo je neověřoval. Nenahrazuje schválení vedením školy ani posouzení pověřencem pro ochranu osobních údajů.",
);

function czVerdict(verdict: Verdict): Verdict {
  return { title: cz(verdict.title), text: cz(verdict.text) };
}

export const VERDICT: Readonly<Record<Level, Verdict>> = {
  ok: czVerdict(VERDICT_TEXTS.ok),
  warn: czVerdict(VERDICT_TEXTS.warn),
  stop: czVerdict(VERDICT_TEXTS.stop),
};

/** Odpovědi, které vedly k červené; když je jen jedna, verdikt ji jmenuje. */
export function stopCauses(answered: readonly AnsweredQuestion[]): AnsweredQuestion[] {
  return answered.filter((item) => item.option.level === "stop");
}

/** Učitel toho o aplikaci zatím ví málo: „Nevím“ aspoň u poloviny otázek. */
export function mostlyUnknown(answered: readonly AnsweredQuestion[]): boolean {
  const unknownCount = answered.filter((item) => item.option.id === "unknown").length;
  return answered.length > 0 && unknownCount * 2 >= answered.length;
}

export function unknownTotal(answered: readonly AnsweredQuestion[]): number {
  return answered.filter((item) => item.option.id === "unknown").length;
}
