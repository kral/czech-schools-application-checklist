import type { ReactElement } from "react";

import type { Question } from "../model.ts";
import { LegalRefs } from "./LegalRefs.tsx";

interface Props {
  readonly question: Question;
}

/** Accordion s vysvětlením otázky a citacemi předpisů. */
export function WhyAccordion({ question }: Props): ReactElement {
  return (
    <details className="why">
      <summary>Proč se ptáme a podle čeho</summary>
      {question.explanation.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <LegalRefs refs={question.refs} />
    </details>
  );
}
