import type { ReactElement } from "react";

export function Intro(): ReactElement {
  return (
    <header className="intro">
      <h1 id="top" tabIndex={-1}>
        Smím tuhle aplikaci použít ve výuce?
      </h1>
      <p>
        Krátký checklist pro učitele základních a středních škol. Odpovězte na otázky o aplikaci,
        kterou chcete se žáky používat. Zabere to asi 5 minut. Na konci dostanete vyhodnocení a
        doporučení, které si uložíte do PDF a můžete předat vedení školy nebo pověřenci pro ochranu
        osobních údajů (člověk, který má ve škole na starosti GDPR).
      </p>
      <p className="small">
        Když odpověď neznáte, zvolte „Nevím“, pokud ji otázka nabízí. U každé otázky najdete
        vysvětlení a odkazy na zákony. Odpovědi se průběžně ukládají jen ve vašem prohlížeči, takže
        se k nim můžete vrátit.
      </p>
    </header>
  );
}
