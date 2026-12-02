import type { ReactElement } from "react";

import { CHECKLIST_VERSION, LEGAL_AS_OF, REPO_URL } from "../config.ts";
import { LEADERSHIP_CHECKS } from "../data/leadership.ts";
import {
  type AnsweredQuestion,
  type Evaluation,
  RESULT_DISCLAIMER,
  VERDICT,
  selectedOption,
} from "../evaluate.ts";
import { DISCLAIMER_SHORT } from "../legal.ts";
import type { Answers, AppInfo, Question } from "../model.ts";
import { collectActs, shortRef } from "../report.ts";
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
    ["Aplikace", info.appName.trim() === "" ? "—" : info.appName],
    ["Datum vyhodnocení", date],
    ["Verze checklistu", `${CHECKLIST_VERSION}, právní stav ke dni ${LEGAL_AS_OF}`],
  ];
  return (
    <table className="print-meta">
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            <td>{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function PrintFinding({ question, option }: AnsweredQuestion): ReactElement {
  return (
    <li>
      <p>
        <LevelBadge level={option.level} /> <strong>{question.text}</strong>
      </p>
      <p>
        Odpověď: {option.label}. {option.advice}
      </p>
      <p className="print-why">
        {question.explanation.join(" ")} ({question.refs.map(shortRef).join("; ")})
      </p>
    </li>
  );
}

function PrintVerdict({ evaluation }: { readonly evaluation: Evaluation }): ReactElement {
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

function PrintAnswers({ questions, answers }: AnswersProps): ReactElement {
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
              <td>{option === undefined ? "—" : <LevelBadge level={option.level} />}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function PrintLeadership(): ReactElement {
  return (
    <ul className="print-checks">
      {LEADERSHIP_CHECKS.map((check) => (
        <li key={check.text}>
          {check.text} <span className="print-cite">({check.refs.map(shortRef).join("; ")})</span>
        </li>
      ))}
    </ul>
  );
}

const SIGN_OFF: readonly string[] = [
  "Vyplnil(a)",
  "Třída, předmět a účel použití",
  "Posoudil(a) za vedení školy nebo pověřenec",
  "Platí do / přezkoumat",
];

function PrintSignOff(): ReactElement {
  return (
    <div className="print-signoff">
      {SIGN_OFF.map((label) => (
        <p key={label} className="print-line">
          <span>{label}:</span>
        </p>
      ))}
      <p className="print-decision">
        Rozhodnutí: ☐ schváleno &nbsp; ☐ schváleno s podmínkou: ______________ &nbsp; ☐ neschváleno
      </p>
      <p className="print-line">
        <span>Datum a podpis:</span>
      </p>
    </div>
  );
}

function PrintSources({ questions }: { readonly questions: readonly Question[] }): ReactElement {
  const acts = collectActs([
    ...questions.flatMap((question) => question.refs),
    ...LEADERSHIP_CHECKS.flatMap((check) => check.refs),
  ]);
  return (
    <ol className="print-sources">
      {acts.map((act) => (
        <li key={act.url}>
          <strong>{act.act}</strong>: {act.provisions.join(", ")} <span>{act.url}</span>
        </li>
      ))}
    </ol>
  );
}

interface Props {
  readonly info: AppInfo;
  readonly questions: readonly Question[];
  readonly answers: Answers;
  readonly evaluation: Evaluation;
  readonly date: string;
}

/** Vyhodnocení pro tisk do PDF. Na obrazovce je skryté (display: none). */
export function PrintReport({ info, questions, answers, evaluation, date }: Props): ReactElement {
  return (
    <section className="print-report">
      <p className="brand">
        <Semaphore show="all" className="brand-mark" />
        Checklist pro učitele
      </p>
      <h1>Vyhodnocení odpovědí učitele k aplikaci</h1>
      <PrintMeta info={info} date={date} />
      <PrintVerdict evaluation={evaluation} />
      <h2>Všechny odpovědi</h2>
      <PrintAnswers questions={questions} answers={answers} />
      <section className="print-leadership">
        <h2>Pro vedení školy a pověřence</h2>
        <Typeset>
          <p>
            Tyto body učitel znát nemusí. Před schválením je ověřte u dodavatele nebo v dokumentaci
            školy.
          </p>
        </Typeset>
        <PrintLeadership />
        <PrintSignOff />
      </section>
      <h2>Citované předpisy</h2>
      <PrintSources questions={questions} />
      <Typeset>
        <p className="print-footer">
          {DISCLAIMER_SHORT} Checklist {CHECKLIST_VERSION}, {REPO_URL}. Vyhodnocení vzniklo v
          prohlížeči, odpovědi se nikam neodeslaly.
        </p>
      </Typeset>
    </section>
  );
}
