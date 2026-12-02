import type { ReactElement } from "react";

import { AUTHOR, CHECKLIST_VERSION, ISSUES_URL, LEGAL_AS_OF, REPO_URL } from "../config.ts";
import { ACTS } from "../data/acts.ts";
import { DISCLAIMER, DISCLAIMER_TITLE } from "../legal.ts";
import type { LegalRef } from "../model.ts";
import { HOSTING_NOTE } from "../privacy.ts";
import { cz } from "../typography.ts";
import { Inspiration } from "./Inspiration.tsx";
import { LegalRefs } from "./LegalRefs.tsx";
import { Typeset } from "./Typeset.tsx";

const ALL_ACTS: readonly LegalRef[] = Object.values(ACTS).map((act) => ({
  act: cz(act.name),
  provision: "úplné znění",
  url: act.url,
}));

export function SiteFooter(): ReactElement {
  return (
    <footer className="site-footer">
      <details className="why">
        <summary>Použité předpisy</summary>
        <LegalRefs refs={ALL_ACTS} />
      </details>
      <Inspiration />
      <section className="legal" aria-labelledby="legal-title">
        <h2 id="legal-title">{DISCLAIMER_TITLE}</h2>
        {DISCLAIMER.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>
      <Typeset>
        <p className="small">
          Verze checklistu {CHECKLIST_VERSION}, právní stav ke dni {LEGAL_AS_OF}.
        </p>
        <p className="small">
          {HOSTING_NOTE} Že stránka nic neodesílá, si může kdokoli ověřit ve zdrojovém kódu.
          Hlavička Content-Security-Policy navíc prohlížeči zakazuje posílat data na cizí servery a
          na pozadí.
        </p>
        <p className="small">
          Autor: <a href={AUTHOR.url}>{AUTHOR.name}</a>. Návrhy a chyby pište do{" "}
          <a href={ISSUES_URL}>GitHub Issues</a>. Otevřený projekt:{" "}
          <a href={REPO_URL}>zdrojový kód na GitHubu</a>, kód pod licencí MIT, texty pod licencí CC
          BY 4.0.
        </p>
      </Typeset>
    </footer>
  );
}
