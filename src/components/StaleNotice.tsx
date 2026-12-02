import type { ReactElement } from "react";

import { LEGAL_AS_OF, LEGAL_AS_OF_ISO, STALE_AFTER_MONTHS } from "../config.ts";
import { isStale } from "../staleness.ts";
import { cz } from "../typography.ts";

/** Vyhodnoceno jednou při načtení stránky. */
const STALE = isStale(LEGAL_AS_OF_ISO, new Date(), STALE_AFTER_MONTHS);

/** Výrazné upozornění, když texty dlouho nikdo nerevidoval. */
export function StaleNotice(): ReactElement | null {
  if (!STALE) {
    return null;
  }
  return (
    <p className="stale" role="note">
      {cz(
        `Pozor: texty checklistu naposledy revidované ke dni ${LEGAL_AS_OF} jsou starší než ${STALE_AFTER_MONTHS} měsíců. Předpisy se mohly změnit, výsledek berte s rezervou.`,
      )}
    </p>
  );
}
