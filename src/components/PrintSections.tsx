import type { ReactElement } from "react";

import { LEADERSHIP_CHECKS } from "../data/leadership.ts";
import type { Question } from "../model.ts";
import { collectActs, shortRefs } from "../report.ts";

export function PrintLeadership(): ReactElement {
  return (
    <ul className="print-checks">
      {LEADERSHIP_CHECKS.map((check) => (
        <li key={check.text}>
          {check.text} <span className="print-cite">({shortRefs(check.refs)})</span>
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

export function PrintSignOff(): ReactElement {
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
      <p className="print-next">
        Vyplněné a podepsané vyhodnocení založte do dokumentace školy, například k seznamu
        schválených aplikací.
      </p>
    </div>
  );
}

export function PrintSources({
  questions,
}: {
  readonly questions: readonly Question[];
}): ReactElement {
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
