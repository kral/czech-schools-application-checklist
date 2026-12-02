import type { ReactElement } from "react";

import { HeroArt } from "./HeroArt.tsx";
import { PrivacyNote } from "./PrivacyNote.tsx";
import { Semaphore } from "./Semaphore.tsx";
import { Typeset } from "./Typeset.tsx";

export function Intro(): ReactElement {
  return (
    <header className="intro">
      <p className="brand">
        <Semaphore show="all" className="brand-mark" />
        Checklist pro učitele
      </p>
      <h1 id="top" tabIndex={-1}>
        Smím tuhle aplikaci použít ve výuce?
      </h1>
      <Typeset>
        <p>
          Krátký checklist pro učitele základních a středních škol. Odpovězte na otázky o aplikaci,
          kterou chcete se žáky používat. Zabere to 5 až 10 minut, mějte po ruce podmínky použití
          aplikace. Na konci dostanete vyhodnocení a doporučení, které si uložíte do PDF a můžete
          předat vedení školy nebo pověřenci pro ochranu osobních údajů (člověk, který má ve škole
          na starosti GDPR).
        </p>
        <p className="small">
          Když odpověď neznáte, zvolte „Nevím“, pokud ji otázka nabízí. U každé otázky najdete
          vysvětlení a odkazy na zákony.
        </p>
      </Typeset>
      <PrivacyNote />
      <HeroArt />
    </header>
  );
}
