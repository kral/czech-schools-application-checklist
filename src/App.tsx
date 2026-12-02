import { type ReactElement, useCallback } from "react";

import { InfoForm } from "./components/InfoForm.tsx";
import { Intro } from "./components/Intro.tsx";
import { PrintReport } from "./components/PrintReport.tsx";
import { ProgressBar } from "./components/ProgressBar.tsx";
import { QuestionCard } from "./components/QuestionCard.tsx";
import { ResultPanel } from "./components/ResultPanel.tsx";
import { SiteFooter } from "./components/SiteFooter.tsx";
import { useChecklist } from "./useChecklist.ts";
import { useHashFocus } from "./useHashFocus.ts";

function today(): string {
  return new Date().toLocaleDateString("cs-CZ");
}

function printReport(appName: string): void {
  const previousTitle = document.title;
  const name = appName.trim() === "" ? "aplikace" : appName.trim();
  document.title = `Vyhodnoceni - ${name}`;
  // Na mobilech je print() neblokující, titulek (= název PDF) se proto vrací až po tisku.
  globalThis.addEventListener(
    "afterprint",
    () => {
      document.title = previousTitle;
    },
    { once: true },
  );
  globalThis.print();
}

export function App(): ReactElement {
  const { answers, info, questions, evaluation, progress, setInfo, answer, reset } = useChecklist();

  useHashFocus();

  const handlePrint = useCallback((): void => {
    printReport(info.appName);
  }, [info.appName]);

  const handleReset = useCallback((): void => {
    reset();
    document.querySelector<HTMLElement>("#top")?.focus();
    globalThis.scrollTo(0, 0);
  }, [reset]);

  return (
    <>
      <div className="screen">
        <Intro />
        <main>
          <InfoForm info={info} onChange={setInfo} />
          <ProgressBar progress={progress} />
          {questions.map((question, index) => (
            <QuestionCard
              key={question.id}
              number={index + 1}
              question={question}
              answers={answers}
              onAnswer={answer}
            />
          ))}
          <ResultPanel
            evaluation={evaluation}
            progress={progress}
            onPrint={handlePrint}
            onReset={handleReset}
          />
        </main>
        <SiteFooter />
      </div>
      <PrintReport
        info={info}
        questions={questions}
        answers={answers}
        evaluation={evaluation}
        date={today()}
      />
    </>
  );
}
