import type { ReactElement } from "react";

import { LEGAL_AS_OF, REPO_URL } from "../config.ts";
import { ACTS } from "../data/acts.ts";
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
      <Typeset>
        <p className="small">
          Právní stav ke dni {LEGAL_AS_OF}. Checklist je orientační pomůcka a nenahrazuje posouzení
          pověřencem pro ochranu osobních údajů ani právní poradenství. Na základní a střední školy
          se nevztahuje zákon o kybernetické bezpečnosti (NIS2), hlavní povinnosti plynou z GDPR a
          školského zákona.
        </p>
        <p className="small">
          {HOSTING_NOTE} Že stránka nic neodesílá, si může kdokoli ověřit ve zdrojovém kódu a v
          hlavičce Content-Security-Policy, která odesílání blokuje.
        </p>
        <p className="small">
          Otevřený projekt: <a href={REPO_URL}>zdrojový kód a připomínky na GitHubu</a>.
        </p>
      </Typeset>
    </footer>
  );
}
