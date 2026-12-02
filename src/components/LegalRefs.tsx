import type { ReactElement } from "react";

import type { LegalRef } from "../model.ts";

interface Props {
  readonly refs: readonly LegalRef[];
}

export function LegalRefs({ refs }: Props): ReactElement {
  return (
    <ul className="refs">
      {refs.map((reference) => (
        <li key={`${reference.act}|${reference.provision}`}>
          <a href={reference.url} target="_blank" rel="noreferrer">
            {reference.act}
            <span className="visually-hidden"> (otevře se v novém okně)</span>
          </a>
          , {reference.provision}
        </li>
      ))}
    </ul>
  );
}
