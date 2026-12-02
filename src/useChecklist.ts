import { useCallback, useEffect, useMemo, useState } from "react";

import { QUESTIONS } from "./data/questions.ts";
import { type Evaluation, evaluate, visibleQuestions } from "./evaluate.ts";
import type { Answers, AppInfo, Question } from "./model.ts";
import { type Progress, progress as computeProgress } from "./progress.ts";

export interface Checklist {
  readonly answers: Answers;
  readonly info: AppInfo;
  readonly questions: readonly Question[];
  readonly evaluation: Evaluation;
  readonly progress: Progress;
  readonly setInfo: (info: AppInfo) => void;
  readonly answer: (questionId: string, optionId: string) => void;
  readonly reset: () => void;
}

const EMPTY_INFO: AppInfo = { appName: "" };

function warnBeforeLeaving(event: BeforeUnloadEvent): void {
  event.preventDefault();
}

/**
 * Stav checklistu žije jen v paměti otevřené stránky. Nic se neukládá do prohlížeče ani
 * neodesílá; po zavření nebo obnovení stránky odpovědi zmizí. Proto se před odchodem
 * s rozpracovanými odpověďmi zobrazí upozornění prohlížeče.
 */
export function useChecklist(): Checklist {
  const [answers, setAnswers] = useState<Answers>({});
  const [info, setInfo] = useState<AppInfo>(EMPTY_INFO);
  const hasAnswers = Object.keys(answers).length > 0;

  useEffect(() => {
    if (!hasAnswers) {
      return;
    }
    globalThis.addEventListener("beforeunload", warnBeforeLeaving);
    return (): void => {
      globalThis.removeEventListener("beforeunload", warnBeforeLeaving);
    };
  }, [hasAnswers]);

  const questions = useMemo(() => visibleQuestions(QUESTIONS, answers), [answers]);
  const evaluation = useMemo(() => evaluate(QUESTIONS, answers), [answers]);
  const progress = useMemo(() => computeProgress(QUESTIONS, answers), [answers]);

  const answer = useCallback((questionId: string, optionId: string): void => {
    setAnswers((previous) => ({ ...previous, [questionId]: optionId }));
  }, []);

  const reset = useCallback((): void => {
    setAnswers({});
    setInfo(EMPTY_INFO);
  }, []);

  return { answers, info, questions, evaluation, progress, setInfo, answer, reset };
}
