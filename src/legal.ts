import { cz } from "./typography.ts";

/**
 * Výslovné upozornění a vyloučení odpovědnosti. Zobrazuje se v patičce webu (vždy rozbalené)
 * a na konci PDF. Jednostranné oznámení o vyloučení povinnosti k náhradě újmy se podle § 2896
 * občanského zákoníku nebere v úvahu, může ale platit jako varování před nebezpečím, proto je
 * text psaný jako varování. Za bezplatnou informaci se podle § 2950 odpovídá jen při vědomém
 * způsobení škody, proto text zdůrazňuje bezplatnost, obecnost a výzvu k ověření.
 */
export const DISCLAIMER_TITLE = "Upozornění a vyloučení odpovědnosti";

const DISCLAIMER_TEXTS: readonly string[] = [
  "Checklist je bezplatná orientační pomůcka. Není to právní poradenství, právní stanovisko, posouzení souladu s GDPR ani jiná odborná služba. Není to ani oficiální materiál MŠMT, Úřadu pro ochranu osobních údajů nebo jiného úřadu.",
  "Výsledek vychází jen z odpovědí uživatele, které nikdo neověřuje. Není schválením aplikace a nezakládá žádné právo ani nárok. Za rozhodnutí o použití aplikace a za zpracování osobních údajů žáků odpovídá škola jako správce.",
  "Checklist poskytuje autor zdarma jako obecnou informaci, ne jako radu pro konkrétní případ. Může obsahovat chyby a nemusí být aktuální; úplnost, správnost ani aktuálnost autor nezaručuje. Než se podle výsledku rozhodnete, ověřte si ho u vedení školy, pověřence nebo právníka.",
  "Web a PDF používáte na vlastní odpovědnost. Autor nenese odpovědnost za škodu ani jinou újmu vzniklou jejich použitím, s výjimkou případů, kdy to právní předpisy vyloučit nedovolují.",
];

export const DISCLAIMER: readonly string[] = DISCLAIMER_TEXTS.map((text) => cz(text));

/** Zkrácená verze pro patičku PDF. */
export const DISCLAIMER_SHORT = cz(
  "Toto vyhodnocení je bezplatná orientační pomůcka, není právní poradenství ani schválení aplikace a nikdo je neověřil. Před rozhodnutím si je ověřte; používáte je na vlastní odpovědnost a autor nenese odpovědnost za škodu vzniklou jeho použitím, s výjimkou případů, kdy to právní předpisy vyloučit nedovolují.",
);
