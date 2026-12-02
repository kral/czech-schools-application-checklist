import type { ReactElement } from "react";

import { VERDICT, type Evaluation } from "../evaluate.ts";
import { LevelBadge } from "./LevelBadge.tsx";
import { Semaphore } from "./Semaphore.tsx";
import { Typeset } from "./Typeset.tsx";

interface Props {
  readonly evaluation: Evaluation;
  readonly onPrint: () => void;
  readonly onReset: () => void;
}

export function ResultPanel({ evaluation, onPrint, onReset }: Props): ReactElement {
  return (
    <section className="card result" aria-labelledby="result-title" aria-live="polite">
      {evaluation.complete ? (
        <div className={`verdict verdict-${evaluation.level}`}>
          <Semaphore show={evaluation.level} className="verdict-semaphore" />
          <h2 id="result-title">{VERDICT[evaluation.level].title}</h2>
          <p>{VERDICT[evaluation.level].text}</p>
          {evaluation.findings.length === 0 ? null : (
            <ul className="findings">
              {evaluation.findings.map(({ question, option }) => (
                <li key={question.id}>
                  <LevelBadge level={option.level} /> <strong>{question.text}</strong>{" "}
                  {option.advice}
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <div className="verdict verdict-incomplete">
          <Semaphore show="none" className="verdict-semaphore" />
          <h2 id="result-title">Nezodpovězené otázky: {evaluation.missing.length}</h2>
          <p>Vyhodnocení se zobrazí, jakmile odpovíte na všechny otázky.</p>
        </div>
      )}

      <div className="actions">
        <button type="button" className="primary" onClick={onPrint}>
          Uložit jako PDF
        </button>
        <button type="button" onClick={onReset}>
          Začít znovu
        </button>
      </div>
      <Typeset>
        <p className="small">
          PDF obsahuje odpovědi, doporučení, vysvětlení i citace předpisů. V dialogu tisku zvolte
          „Uložit jako PDF“.
        </p>
      </Typeset>
    </section>
  );
}
