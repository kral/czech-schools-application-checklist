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
          </a>
          , {reference.provision}
        </li>
      ))}
    </ul>
  );
}
