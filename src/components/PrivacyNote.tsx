import type { ReactElement } from "react";

import { PRIVACY_POINTS, PRIVACY_TITLE } from "../privacy.ts";
import { cz } from "../typography.ts";

export function PrivacyNote(): ReactElement {
  return (
    <section className="privacy" aria-labelledby="privacy-title">
      <h2 id="privacy-title">{cz(PRIVACY_TITLE)}</h2>
      <ul>
        {PRIVACY_POINTS.map((point) => (
          <li key={point}>{cz(point)}</li>
        ))}
      </ul>
    </section>
  );
}
