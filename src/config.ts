import { cz } from "./typography.ts";

/** Datum, ke kterému byly ověřeny citované předpisy. Při revizi textů aktualizujte. */
export const LEGAL_AS_OF = cz("2. 12. 2026");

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
