/** Srovnání s nizozemským projektem, ze kterého checklist vychází. Ověřeno k LEGAL_AS_OF. */
export const INSPIRATION = {
  name: "Kennisnet app checker",
  url: "https://aanpakibp.kennisnet.nl/?p=3446",
  organization: "Kennisnet",
  organizationUrl: "https://www.kennisnet.nl/",
  intro:
    "Inspirací byl app checker nizozemské organizace Kennisnet. Kennisnet je nadace (stichting) financovaná nizozemským ministerstvem školství (OCW), která školám pomáhá s ICT. Nejde o úřad a na tomto checklistu se nepodílel. Tento checklist je otevřený komunitní projekt, není to oficiální nástroj MŠMT. Srovnání podle stavu k 2. 12. 2026.",
} as const;

export interface ComparisonRow {
  readonly topic: string;
  readonly kennisnet: string;
  readonly ours: string;
}

export const COMPARISON: readonly ComparisonRow[] = [
  {
    topic: "Kdo za ním stojí",
    kennisnet: "Kennisnet, nadace financovaná nizozemským ministerstvem školství",
    ours: "Otevřený komunitní projekt",
  },
  {
    topic: "Rozsah",
    kennisnet: "6 otázek ve 3 částech: orientace, osobní údaje, ukládání dat a přístupy",
    ours: "12 otázek, u aplikací s AI 3 doplňující",
  },
  {
    topic: "Vyhodnocení",
    kennisnet: "U každé otázky: v pořádku, možný rozpor s GDPR, nutné ověřit",
    ours: "U každé otázky: v pořádku, ověřit, riziko. Navíc celkový verdikt (semafor)",
  },
  {
    topic: "Výstup",
    kennisnet: "Přehled k vytištění pro ICT specialistu nebo pověřence",
    ours: "PDF s doporučeními, vysvětlením a citacemi pro vedení nebo pověřence",
  },
  {
    topic: "Právní odkazy",
    kennisnet: "GDPR obecně; na stránce checkeru nejsou citovány konkrétní články",
    ours: "Konkrétní ustanovení českých a unijních předpisů s odkazy na jejich znění",
  },
  {
    topic: "Čím se liší otázky",
    kennisnet: "Ptá se, zda škola aplikaci už používá a jaké s ní mají zkušenosti kolegové",
    ours: "Navíc věková hranice, kontakt s cizími lidmi, fotky a nahrávky, úřední dokumenty a AI Act",
  },
];
