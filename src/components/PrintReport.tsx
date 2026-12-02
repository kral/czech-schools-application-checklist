import type { ReactElement } from "react";

import { CHECKLIST_VERSION, LEGAL_AS_OF, REPO_URL, SITE_DOMAIN } from "../config.ts";
import type { Evaluation } from "../evaluate.ts";
import { DISCLAIMER_SHORT } from "../legal.ts";
import type { Answers, AppInfo, Question } from "../model.ts";
import { PrintLeadership, PrintSignOff, PrintSources } from "./PrintSections.tsx";
import { PrintAnswers, PrintVerdict } from "./PrintVerdict.tsx";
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
          {DISCLAIMER_SHORT} Checklist {CHECKLIST_VERSION}, {SITE_DOMAIN}, zdrojový kód {REPO_URL}.
          Vyhodnocení vzniklo v prohlížeči, odpovědi se nikam neodeslaly.
        </p>
      </Typeset>
    </section>
  );
}
