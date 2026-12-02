import { type ReactElement, useCallback } from "react";

import { InfoForm } from "./components/InfoForm.tsx";
import { Intro } from "./components/Intro.tsx";
import { PrintReport } from "./components/PrintReport.tsx";
import { QuestionCard } from "./components/QuestionCard.tsx";
import { ResultPanel } from "./components/ResultPanel.tsx";
import { SiteFooter } from "./components/SiteFooter.tsx";
import { useChecklist } from "./useChecklist.ts";

function today(): string {
  return new Date().toLocaleDateString("cs-CZ");
}

function printReport(appName: string): void {
  const previousTitle = document.title;
  const name = appName.trim() === "" ? "aplikace" : appName.trim();
  document.title = `Vyhodnoceni - ${name}`;
  globalThis.print();
  document.title = previousTitle;
}

export function App(): ReactElement {
  const { answers, info, questions, evaluation, setInfo, answer, reset } = useChecklist();

  const handlePrint = useCallback((): void => {
    printReport(info.appName);
  }, [info.appName]);

  return (
    <>
      <div className="screen">
        <Intro />
        <main>
          <InfoForm info={info} onChange={setInfo} />
          {questions.map((question, index) => (
            <QuestionCard
              key={question.id}
              number={index + 1}
              question={question}
              answers={answers}
              onAnswer={answer}
            />
          ))}
          <ResultPanel evaluation={evaluation} onPrint={handlePrint} onReset={reset} />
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
