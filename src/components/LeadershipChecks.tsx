import type { ReactElement } from "react";

import { LEADERSHIP_CHECKS } from "../data/leadership.ts";
import { shortRef } from "../report.ts";
import { cz } from "../typography.ts";

/** Body, které checklist neověřuje a musí je posoudit vedení školy. Na obrazovce u každého verdiktu. */
export function LeadershipChecks(): ReactElement {
  return (
    <div className="leadership">
      <h3>{cz("Co musí před schválením ověřit vedení školy nebo pověřenec")}</h3>
      <ul>
        {LEADERSHIP_CHECKS.map((check) => (
          <li key={check.text}>
            {check.text} <span className="cite">({check.refs.map(shortRef).join("; ")})</span>
          </li>
        ))}
      </ul>
      <p className="small">
        {cz("Tyto body jsou i v PDF, se zaškrtávacími políčky a místem pro podpis.")}
      </p>
    </div>
  );
}
