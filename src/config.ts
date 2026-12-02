import { cz } from "./typography.ts";

/** Datum, ke kterému byly ověřeny citované předpisy. Při revizi textů aktualizujte. */
export const LEGAL_AS_OF_ISO = "2026-12-02";
export const LEGAL_AS_OF = cz("2. 12. 2026");

/** Doména webu. */
export const SITE_DOMAIN = "overappku.cz";

export const REPO_URL = "https://github.com/kral/czech-schools-application-checklist";

/** Verze obsahu checklistu (rok.měsíc). Zvyšte při změně otázek nebo vyhodnocení, viz CHANGELOG.md. */
export const CHECKLIST_VERSION = "2026.12";

export const AUTHOR = {
  name: "Jiří Král",
  url: "https://www.linkedin.com/in/1jirikral",
} as const;

export const ISSUES_URL = `${REPO_URL}/issues`;

/**
 * Kontaktní formulář správce (Google Forms), odkaz mimo web. Odkazem se jen přejde na jinou
 * stránku, nic se neodesílá. Před zveřejněním doplňte; do té doby se odkaz nezobrazí.
 */
export const CONTACT_FORM_URL: string = "https://forms.gle/EQU6UAifCUvpZb1q8";

/** Věta o autorovi do patičky. */
export const AUTHOR_NOTE =
  "Autor pracuje 20 let v IT, není advokát. Texty nepřezkoumal nezávislý advokát. Projekt je bezplatný, bez reklamy a sponzorů; autor nemá obchodní vztah k dodavatelům hodnocených aplikací.";

/** Po této době bez revize web upozorní, že texty mohou být zastaralé. */
export const STALE_AFTER_MONTHS = 12;
