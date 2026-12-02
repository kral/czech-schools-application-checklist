import type { ReactElement } from "react";

import {
  type AnsweredQuestion,
  type Evaluation,
  RESULT_DISCLAIMER,
  VERDICT,
  selectedOption,
} from "../evaluate.ts";
import type { Answers, Question } from "../model.ts";
import { shortRefs } from "../report.ts";
import { LevelBadge } from "./LevelBadge.tsx";
import { OptionBadge } from "./OptionBadge.tsx";
import { Semaphore } from "./Semaphore.tsx";
import { VerdictNotes } from "./VerdictNotes.tsx";

function PrintFinding({ question, option }: AnsweredQuestion): ReactElement {
  return (
    <li>
      <p>
        <LevelBadge level={option.level} /> <strong>{question.text}</strong>
      </p>
      <p>
        Odpověď: {option.label}. {option.printAdvice ?? option.advice}
      </p>
      <p className="print-why">
        {question.explanation.join(" ")} ({shortRefs(question.refs)})
      </p>
    </li>
  );
}

export function PrintVerdict({ evaluation }: { readonly evaluation: Evaluation }): ReactElement {
  if (!evaluation.complete) {
    return (
      <div className="print-verdict verdict-incomplete">
        <Semaphore show="none" className="verdict-semaphore" />
        <h2>Checklist není vyplněný celý</h2>
        <p>Nezodpovězené otázky: {evaluation.missing.length}. Vyhodnocení proto není úplné.</p>
        <p className="disclaimer">{RESULT_DISCLAIMER}</p>
      </div>
    );
  }
  return (
    <div className={`print-verdict verdict-${evaluation.level}`}>
      <Semaphore show={evaluation.level} className="verdict-semaphore" />
      <h2>{VERDICT[evaluation.level].title}</h2>
      <p>{VERDICT[evaluation.level].text}</p>
      <VerdictNotes evaluation={evaluation} />
      <p className="disclaimer">{RESULT_DISCLAIMER}</p>
      {evaluation.findings.length === 0 ? null : (
        <ul className="findings">
          {evaluation.findings.map((finding) => (
            <PrintFinding key={finding.question.id} {...finding} />
          ))}
        </ul>
      )}
    </div>
  );
}

interface AnswersProps {
  readonly questions: readonly Question[];
  readonly answers: Answers;
}

export function PrintAnswers({ questions, answers }: AnswersProps): ReactElement {
  return (
    <table className="print-answers">
      <thead>
        <tr>
          <th scope="col">Otázka</th>
          <th scope="col">Odpověď</th>
          <th scope="col">Hodnocení</th>
        </tr>
      </thead>
      <tbody>
        {questions.map((question, index) => {
          const option = selectedOption(question, answers);
          return (
            <tr key={question.id}>
              <td>
                {index + 1}. {question.text}
              </td>
              <td>{option?.label ?? "nevyplněno"}</td>
              <td>{option === undefined ? "—" : <OptionBadge option={option} />}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
