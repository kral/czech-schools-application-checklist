import type { ReactElement } from "react";

import { PRIVACY_POINTS, PRIVACY_TITLE } from "../privacy.ts";
import { cz } from "../typography.ts";

/** Ujištění o soukromí; na mobilu sbalené, aby první otázka byla blíž. */
export function PrivacyNote(): ReactElement {
  return (
    <details className="privacy">
      <summary>{cz(PRIVACY_TITLE)}</summary>
      <ul>
        {PRIVACY_POINTS.map((point) => (
          <li key={point}>{cz(point)}</li>
        ))}
      </ul>
    </details>
  );
}
