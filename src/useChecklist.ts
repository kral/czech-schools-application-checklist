import { useCallback, useEffect, useMemo, useState } from "react";

import { QUESTIONS } from "./data/questions.ts";
import { type Evaluation, evaluate, pruneHidden, visibleQuestions } from "./evaluate.ts";
import type { Answers, AppInfo, Question } from "./model.ts";
import { type Progress, progress as computeProgress } from "./progress.ts";
import {
  EMPTY_SESSION,
  browserSession,
  clearSession,
  isEmptySession,
  loadSession,
  saveSession,
} from "./session.ts";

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

function warnBeforeLeaving(event: BeforeUnloadEvent): void {
  event.preventDefault();
}

/**
 * Stav checklistu. Drží se jen v sessionStorage této karty (přežije obnovení, zmizí po zavření
 * karty) a nikam se neodesílá. Před zavřením karty s rozpracovanými odpověďmi prohlížeč upozorní.
 */
export function useChecklist(): Checklist {
  const [initial] = useState(() => loadSession(browserSession()));
  const [answers, setAnswers] = useState<Answers>(() => pruneHidden(QUESTIONS, initial.answers));
  const [info, setInfo] = useState<AppInfo>(initial.info);

  useEffect(() => {
    const state = { answers, info };
    if (isEmptySession(state)) {
      clearSession(browserSession());
    } else {
      saveSession(browserSession(), state);
    }
  }, [answers, info]);

  const questions = useMemo(() => visibleQuestions(QUESTIONS, answers), [answers]);
  const evaluation = useMemo(() => evaluate(QUESTIONS, answers), [answers]);
  const progress = useMemo(() => computeProgress(QUESTIONS, answers), [answers]);
  const hasAnswers = progress.answered > 0 || info.appName.trim() !== "";

  useEffect(() => {
    if (!hasAnswers) {
      return;
    }
    globalThis.addEventListener("beforeunload", warnBeforeLeaving);
    return (): void => {
      globalThis.removeEventListener("beforeunload", warnBeforeLeaving);
    };
  }, [hasAnswers]);

  const answer = useCallback((questionId: string, optionId: string): void => {
    setAnswers((previous) => pruneHidden(QUESTIONS, { ...previous, [questionId]: optionId }));
  }, []);

  const reset = useCallback((): void => {
    setAnswers(EMPTY_SESSION.answers);
    setInfo(EMPTY_SESSION.info);
  }, []);

  return { answers, info, questions, evaluation, progress, setInfo, answer, reset };
}
