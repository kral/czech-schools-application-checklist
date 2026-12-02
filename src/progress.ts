import { selectedOption, visibleQuestions } from "./evaluate.ts";
import type { Answers, Question } from "./model.ts";

/** Otázka s pořadovým číslem, pod kterým ji učitel vidí na stránce. */
export interface NumberedQuestion {
  readonly number: number;
  readonly question: Question;
}

export interface Progress {
  /** Počet právě zobrazených otázek. */
  readonly total: number;
  readonly answered: number;
  /** Zobrazené otázky bez odpovědi, v pořadí na stránce. */
  readonly missing: readonly NumberedQuestion[];
}

/** Průběh vyplnění: počítají se jen otázky, které jsou při daných odpovědích vidět. */
export function progress(questions: readonly Question[], answers: Answers): Progress {
  const numbered = visibleQuestions(questions, answers).map(
    (question, index): NumberedQuestion => ({ number: index + 1, question }),
  );
  const missing = numbered.filter(
    ({ question }) => selectedOption(question, answers) === undefined,
  );
  return { total: numbered.length, answered: numbered.length - missing.length, missing };
}

/** Id prvku otázky na stránce, cíl odkazů „přejít na otázku“. */
export function questionAnchor(questionId: string): string {
  return `otazka-${questionId}`;
}

/** „Zbývá 1 otázka“, „Zbývají 3 otázky“, „Zbývá 8 otázek“. */
export function remainingLabel(count: number): string {
  if (count === 1) {
    return "Zbývá 1 otázka";
  }
  if (count >= 2 && count <= 4) {
    return `Zbývají ${count} otázky`;
  }
  return `Zbývá ${count} otázek`;
}
