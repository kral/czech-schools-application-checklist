import type { ReactElement } from "react";

import {
  AUTHOR,
  AUTHOR_NOTE,
  CHECKLIST_VERSION,
  CONTACT_FORM_URL,
  ISSUES_URL,
  LEGAL_AS_OF,
  REPO_URL,
} from "../config.ts";
import { DISCLAIMER, DISCLAIMER_TITLE } from "../legal.ts";
import { HOSTING_NOTE } from "../privacy.ts";
import { DataNotice, OfficialSources, UsedActs } from "./FooterSections.tsx";
import { Inspiration } from "./Inspiration.tsx";
import { Typeset } from "./Typeset.tsx";

export function SiteFooter(): ReactElement {
  return (
    <footer className="site-footer">
      <UsedActs />
      <OfficialSources />
      <Inspiration />
      <DataNotice />
      <section className="legal" aria-labelledby="legal-title">
        <h2 id="legal-title">{DISCLAIMER_TITLE}</h2>
        {DISCLAIMER.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>
      <Typeset>
        <p className="small">
          Verze checklistu {CHECKLIST_VERSION}, právní stav ke dni {LEGAL_AS_OF}. {HOSTING_NOTE}
        </p>
        <p className="small">
          Autor: <a href={AUTHOR.url}>{AUTHOR.name}</a>. {AUTHOR_NOTE} Návrhy a chyby pište do{" "}
          <a href={ISSUES_URL}>GitHub Issues</a>
          {CONTACT_FORM_URL === "" ? null : (
            <>
              {" "}
              nebo přes <a href={CONTACT_FORM_URL}>kontaktní formulář</a>
            </>
          )}
          . Otevřený projekt: <a href={REPO_URL}>zdrojový kód na GitHubu</a>, kód pod licencí MIT,
          texty pod licencí CC BY 4.0. Písma Bricolage Grotesque a Source Sans 3 pod licencí SIL OFL
          1.1 (<a href="/licenses.txt">licence knihoven a písem</a>).
        </p>
      </Typeset>
    </footer>
  );
}
