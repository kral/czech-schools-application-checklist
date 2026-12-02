import type { ReactElement } from "react";

export function Intro(): ReactElement {
  return (
    <header className="intro">
      <h1>Smím tuhle aplikaci použít ve výuce?</h1>
      <p>
        Krátký checklist pro učitele základních a středních škol. Odpovězte na otázky o aplikaci,
        kterou chcete se žáky používat. Dostanete vyhodnocení a doporučení, které si uložíte do PDF
        a můžete předat vedení školy.
      </p>
      <p className="small">
        U každé otázky najdete vysvětlení a odkazy na zákony. Odpovědi zůstávají jen ve vašem
        prohlížeči.
      </p>
    </header>
  );
}
