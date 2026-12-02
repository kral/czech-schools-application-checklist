import type { ReactElement } from "react";

import { CONTACT_FORM_URL } from "../config.ts";
import { ACTS } from "../data/acts.ts";
import { OFFICIAL_SOURCES } from "../data/official.ts";
import type { LegalRef } from "../model.ts";
import { DATA_NOTICE, DATA_NOTICE_TITLE } from "../privacy.ts";
import { cz } from "../typography.ts";
import { LegalRefs } from "./LegalRefs.tsx";

const NEW_WINDOW = " (otevře se v novém okně)";

export function OfficialSources(): ReactElement {
  return (
    <details className="why">
      <summary>{cz("Kde hledat oficiální výklad")}</summary>
      <p>{cz("Tyto úřady s checklistem nespolupracují a neschvalují ho.")}</p>
      <ul className="refs">
        {OFFICIAL_SOURCES.map((source) => (
          <li key={source.url}>
            <a href={source.url} target="_blank" rel="noreferrer">
              {cz(source.title)}
              <span className="visually-hidden">{NEW_WINDOW}</span>
            </a>
            , {source.publisher}
          </li>
        ))}
      </ul>
    </details>
  );
}

export function DataNotice(): ReactElement {
  return (
    <details className="why">
      <summary>{cz(DATA_NOTICE_TITLE)}</summary>
      {DATA_NOTICE.map((paragraph) => (
        <p key={paragraph}>{cz(paragraph)}</p>
      ))}
      {CONTACT_FORM_URL === "" ? null : (
        <p>
          <a href={CONTACT_FORM_URL} target="_blank" rel="noreferrer">
            {cz("Kontaktní formulář autora")}
            <span className="visually-hidden">{NEW_WINDOW}</span>
          </a>
        </p>
      )}
    </details>
  );
}

const ALL_ACTS: readonly LegalRef[] = Object.values(ACTS).map((act) => ({
  act: cz(act.name),
  provision: act.url.includes("eur-lex")
    ? "znění vyhlášené v Úředním věstníku EU"
    : "aktuální znění v e-Sbírce",
  url: act.url,
}));

export function UsedActs(): ReactElement {
  return (
    <details className="why">
      <summary>Použité předpisy</summary>
      <LegalRefs refs={ALL_ACTS} />
    </details>
  );
}
