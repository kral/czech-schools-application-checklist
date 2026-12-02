import { cz } from "./typography.ts";

/**
 * Výslovné vyloučení odpovědnosti. Zobrazuje se v patičce webu (vždy rozbalené) a na konci PDF.
 * Úplné vyloučení odpovědnosti české právo nepřipouští (např. § 2898 občanského zákoníku), proto
 * „v rozsahu, který připouštějí právní předpisy“.
 */
export const DISCLAIMER_TITLE = "Upozornění a vyloučení odpovědnosti";

const DISCLAIMER_TEXTS: readonly string[] = [
  "Checklist je bezplatná orientační pomůcka. Není to právní poradenství, právní stanovisko, posouzení souladu s GDPR ani jiná odborná služba. Není to ani oficiální materiál MŠMT, Úřadu pro ochranu osobních údajů nebo jiného úřadu.",
  "Výsledek vychází jen z odpovědí uživatele, které nikdo neověřuje. Není schválením aplikace a nezakládá žádné právo ani nárok. Za rozhodnutí o použití aplikace a za zpracování osobních údajů žáků odpovídá škola jako správce.",
  "Autor neposkytuje žádné záruky za úplnost, správnost ani aktuálnost obsahu a v rozsahu, který připouštějí právní předpisy, nenese odpovědnost za jakoukoli škodu nebo jinou újmu vzniklou použitím checklistu, jeho výsledku nebo PDF. Web používáte na vlastní odpovědnost.",
];

export const DISCLAIMER: readonly string[] = DISCLAIMER_TEXTS.map((text) => cz(text));

/** Zkrácená verze pro patičku PDF. */
export const DISCLAIMER_SHORT = cz(
  "Toto vyhodnocení není právní poradenství ani schválení aplikace a nebylo ověřeno. Autor checklistu v rozsahu, který připouštějí právní předpisy, nenese odpovědnost za škodu vzniklou jeho použitím.",
);
