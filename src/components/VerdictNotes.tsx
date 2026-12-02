import type { ReactElement } from "react";

import { type Evaluation, mostlyUnknown, stopCauses, unknownTotal } from "../evaluate.ts";
import { cz } from "../typography.ts";

interface Props {
  readonly evaluation: Extract<Evaluation, { complete: true }>;
}

/** Doplňky verdiktu: proč je červená a zda učitel zatím ví o aplikaci dost. */
export function VerdictNotes({ evaluation }: Props): ReactElement | null {
  const causes = stopCauses(evaluation.answered);
  const [single] = causes;
  const unknown = unknownTotal(evaluation.answered);
  const notes: string[] = [];

  if (causes.length === 1 && single !== undefined) {
    notes.push(
      `Červená je kvůli jediné odpovědi: „${single.question.text}“ (${single.option.label}). Když se tento bod vyřeší, výsledek se změní.`,
    );
  }
  if (mostlyUnknown(evaluation.answered)) {
    notes.push(
      `Zatím toho o aplikaci víte málo: „Nevím“ jste zvolili u ${unknown} z ${evaluation.answered.length} otázek. Nejdřív zjistěte podklady (podmínky použití, nastavení aplikace) a ověřte je u vedení školy. Pak checklist projděte znovu.`,
    );
  }
  if (notes.length === 0) {
    return null;
  }
  return (
    <div className="verdict-notes">
      {notes.map((note) => (
        <p key={note}>{cz(note)}</p>
      ))}
    </div>
  );
}
