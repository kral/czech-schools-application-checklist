import type { ReactElement } from "react";

import { LEGAL_AS_OF } from "../config.ts";
import { type Evaluation, VERDICT, selectedOption } from "../evaluate.ts";
import type { Answers, AppInfo, Question } from "../model.ts";
import { LegalRefs } from "./LegalRefs.tsx";
import { LevelBadge } from "./LevelBadge.tsx";
import { Semaphore } from "./Semaphore.tsx";
import { Typeset } from "./Typeset.tsx";

function PrintMeta({
  info,
  date,
}: {
  readonly info: AppInfo;
  readonly date: string;
}): ReactElement {
  const rows: readonly (readonly [string, string])[] = [
    ["Aplikace", info.appName],
    ["Datum vyhodnocení", date],
  ];
  return (
    <table className="print-meta">
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            <td>{value.trim() === "" ? "—" : value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function PrintVerdict({ evaluation }: { readonly evaluation: Evaluation }): ReactElement {
  if (!evaluation.complete) {
    return (
      <div className="print-verdict verdict-incomplete">
        <Semaphore show="none" className="verdict-semaphore" />
        <h2>Checklist není vyplněný celý</h2>
        <p>Nezodpovězené otázky: {evaluation.missing.length}. Vyhodnocení proto není úplné.</p>
      </div>
    );
  }
  return (
    <div className={`print-verdict verdict-${evaluation.level}`}>
      <Semaphore show={evaluation.level} className="verdict-semaphore" />
      <h2>{VERDICT[evaluation.level].title}</h2>
      <p>{VERDICT[evaluation.level].text}</p>
      {evaluation.findings.length === 0 ? null : (
        <ul className="findings">
          {evaluation.findings.map(({ question, option }) => (
            <li key={question.id}>
              <LevelBadge level={option.level} /> <strong>{question.text}</strong> {option.advice}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

interface QuestionProps {
  readonly number: number;
  readonly question: Question;
  readonly answers: Answers;
}

function PrintQuestion({ number, question, answers }: QuestionProps): ReactElement {
  const option = selectedOption(question, answers);
  return (
    <article className="print-question">
      <h3>
        <span className="question-number">{number}.</span> {question.text}
      </h3>
      <p className="print-answer">
        <strong>Odpověď:</strong> {option?.label ?? "nevyplněno"}{" "}
        {option === undefined ? null : <LevelBadge level={option.level} />}
      </p>
      {option === undefined ? null : (
        <p>
          <strong>Doporučení:</strong> {option.advice}
        </p>
      )}
      <p className="print-why-title">
        <strong>Proč se ptáme:</strong>
      </p>
      {question.explanation.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <LegalRefs refs={question.refs} />
    </article>
  );
}

interface Props {
  readonly info: AppInfo;
  readonly questions: readonly Question[];
  readonly answers: Answers;
  readonly evaluation: Evaluation;
  readonly date: string;
}

/** Plné vyhodnocení pro tisk do PDF, včetně vysvětlení a předpisů. Na obrazovce je skryté. */
export function PrintReport({ info, questions, answers, evaluation, date }: Props): ReactElement {
  return (
    <section className="print-report" aria-hidden="true">
      <p className="brand">
        <Semaphore show="all" className="brand-mark" />
        Checklist pro učitele
      </p>
      <h1>Vyhodnocení aplikace pro použití ve výuce</h1>
      <PrintMeta info={info} date={date} />
      <PrintVerdict evaluation={evaluation} />
      <h2>Odpovědi, doporučení a právní základ</h2>
      {questions.map((question, index) => (
        <PrintQuestion key={question.id} number={index + 1} question={question} answers={answers} />
      ))}
      <Typeset>
        <p className="print-footer">
          Právní stav ke dni {LEGAL_AS_OF}. Vyhodnocení je orientační pomůcka pro učitele a
          nenahrazuje posouzení pověřencem pro ochranu osobních údajů ani právní poradenství.
          Vyhodnocení vzniklo v prohlížeči, odpovědi se nikam neodeslaly ani neuložily.
        </p>
      </Typeset>
    </section>
  );
}
