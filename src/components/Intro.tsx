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
          Odpovězte na pár otázek o aplikaci, kterou chcete se žáky používat. Zabere to 5 až 10
          minut, mějte po ruce podmínky použití aplikace. Na konci dostanete doporučení a PDF pro
          vedení školy nebo pověřence pro ochranu osobních údajů (člověka, který škole radí s
          ochranou osobních údajů).
        </p>
        <p className="small">
          Když odpověď neznáte, zvolte „Nevím“. U každé otázky najdete vysvětlení a odkazy na
          zákony.
        </p>
      </Typeset>
      <PrivacyNote />
      <HeroArt />
    </header>
  );
}
