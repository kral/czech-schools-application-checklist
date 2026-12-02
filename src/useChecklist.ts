import { useCallback, useEffect, useMemo, useState } from "react";

import { QUESTIONS } from "./data/questions.ts";
import { type Evaluation, evaluate, visibleQuestions } from "./evaluate.ts";
import type { Answers, AppInfo, Question } from "./model.ts";
import { type Progress, progress as computeProgress } from "./progress.ts";
import { EMPTY_INFO, clearState, loadState, saveState } from "./storage.ts";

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

/** Stav checklistu uložený v prohlížeči. */
export function useChecklist(): Checklist {
  const [initial] = useState(loadState);
  const [answers, setAnswers] = useState<Answers>(initial.answers);
  const [info, setInfo] = useState<AppInfo>(initial.info);

  useEffect(() => {
    saveState({ answers, info });
  }, [answers, info]);

  const questions = useMemo(() => visibleQuestions(QUESTIONS, answers), [answers]);
  const evaluation = useMemo(() => evaluate(QUESTIONS, answers), [answers]);
  const progress = useMemo(() => computeProgress(QUESTIONS, answers), [answers]);

  const answer = useCallback((questionId: string, optionId: string): void => {
    setAnswers((previous) => ({ ...previous, [questionId]: optionId }));
  }, []);

  const reset = useCallback((): void => {
    clearState();
    setAnswers({});
    setInfo(EMPTY_INFO);
  }, []);

  return { answers, info, questions, evaluation, progress, setInfo, answer, reset };
}
