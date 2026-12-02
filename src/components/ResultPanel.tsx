import { type ReactElement, useCallback, useState } from "react";

import { RESULT_DISCLAIMER, VERDICT, type Evaluation } from "../evaluate.ts";
import { type Progress, questionAnchor, remainingLabel } from "../progress.ts";
import { LeadershipChecks } from "./LeadershipChecks.tsx";
import { LevelBadge } from "./LevelBadge.tsx";
import { RESULT_ID } from "./ProgressBar.tsx";
import { Semaphore } from "./Semaphore.tsx";
import { Typeset } from "./Typeset.tsx";
import { VerdictNotes } from "./VerdictNotes.tsx";

function CompleteVerdict({
  evaluation,
}: {
  readonly evaluation: Extract<Evaluation, { complete: true }>;
}): ReactElement {
  return (
    <div className={`verdict verdict-${evaluation.level}`}>
      <Semaphore show={evaluation.level} className="verdict-semaphore" />
      <h2 id="result-title">{VERDICT[evaluation.level].title}</h2>
      <p>{VERDICT[evaluation.level].text}</p>
      <VerdictNotes evaluation={evaluation} />
      <p className="disclaimer">{RESULT_DISCLAIMER}</p>
      {evaluation.findings.length === 0 ? null : (
        <h3 className="findings-title">Body k řešení: {evaluation.findings.length}</h3>
      )}
      {evaluation.findings.length === 0 ? null : (
        <ul className="findings">
          {evaluation.findings.map(({ question, option }) => (
            <li key={question.id}>
              <LevelBadge level={option.level} />{" "}
              <a href={`#${questionAnchor(question.id)}`}>
                <strong>{question.text}</strong>
              </a>{" "}
              {option.advice}
            </li>
          ))}
        </ul>
      )}
      <LeadershipChecks />
    </div>
  );
}

function IncompleteVerdict({ progress }: { readonly progress: Progress }): ReactElement {
  return (
    <div className="verdict verdict-incomplete">
      <Semaphore show="none" className="verdict-semaphore" />
      <h2 id="result-title">Výsledek uvidíte po zodpovězení všech otázek</h2>
      <p>{remainingLabel(progress.missing.length)}:</p>
      <ul className="missing">
        {progress.missing.map(({ number, question }) => (
          <li key={question.id}>
            <a href={`#${questionAnchor(question.id)}`}>
              {number}. {question.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function focusOnMount(element: HTMLButtonElement | null): void {
  element?.focus();
}

interface ResetProps {
  readonly onReset: () => void;
}

/** Smazání odpovědí je nevratné, proto se potvrzuje druhým kliknutím. Fokus jde na bezpečnější volbu. */
function ResetButton({ onReset }: ResetProps): ReactElement {
  const [confirming, setConfirming] = useState(false);

  const ask = useCallback((): void => {
    setConfirming(true);
  }, []);
  const cancel = useCallback((): void => {
    setConfirming(false);
  }, []);
  const confirm = useCallback((): void => {
    setConfirming(false);
    onReset();
  }, [onReset]);

  if (!confirming) {
    return (
      <button type="button" onClick={ask}>
        Začít znovu
      </button>
    );
  }
  return (
    <div className="actions confirm">
      <span id="reset-question">Smazat všechny odpovědi?</span>
      <button type="button" onClick={cancel} ref={focusOnMount} aria-describedby="reset-question">
        Ne, ponechat
      </button>
      <button type="button" onClick={confirm} aria-describedby="reset-question">
        Ano, smazat
      </button>
    </div>
  );
}

interface Props {
  readonly evaluation: Evaluation;
  readonly progress: Progress;
  readonly onPrint: () => void;
  readonly onReset: () => void;
}

export function ResultPanel({ evaluation, progress, onPrint, onReset }: Props): ReactElement {
  return (
    <section className="card result" id={RESULT_ID} aria-labelledby="result-title" tabIndex={-1}>
      {evaluation.complete ? (
        <CompleteVerdict evaluation={evaluation} />
      ) : (
        <IncompleteVerdict progress={progress} />
      )}
      <output className="visually-hidden">
        {evaluation.complete
          ? `Všechny otázky jsou zodpovězené. Výsledek: ${VERDICT[evaluation.level].title}.`
          : ""}
      </output>

      <div className="actions">
        <button
          type="button"
          className={evaluation.complete ? "primary" : undefined}
          onClick={onPrint}
        >
          {evaluation.complete ? "Uložit jako PDF" : "Uložit rozpracované jako PDF"}
        </button>
        <ResetButton onReset={onReset} />
      </div>
      <Typeset>
        <p className="small">
          PDF obsahuje odpovědi, doporučení a citace předpisů, u bodů k řešení i vysvětlení. V
          dialogu tisku zvolte „Uložit jako PDF“.
        </p>
      </Typeset>
    </section>
  );
}
