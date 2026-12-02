import type { ReactElement } from "react";

import { type Progress, questionAnchor } from "../progress.ts";

export const RESULT_ID = "vysledek";

interface Props {
  readonly progress: Progress;
}

function ProgressLink({ progress }: Props): ReactElement | null {
  const [next] = progress.missing;
  if (next === undefined) {
    return <a href={`#${RESULT_ID}`}>Zobrazit výsledek</a>;
  }
  if (progress.answered === 0) {
    return null;
  }
  return <a href={`#${questionAnchor(next.question.id)}`}>Pokračovat otázkou {next.number}</a>;
}

/** Lišta s průběhem, která při rolování zůstává nahoře a vede k další otázce nebo k výsledku. */
export function ProgressBar({ progress }: Props): ReactElement {
  const summary = `Zodpovězeno ${progress.answered} z ${progress.total}`;

  return (
    <nav className="progress" aria-label="Průběh vyplnění">
      <div className="progress-row">
        <span className="progress-count">{summary}</span>
        <ProgressLink progress={progress} />
      </div>
      <progress max={progress.total} value={progress.answered} aria-label={summary} />
    </nav>
  );
}
