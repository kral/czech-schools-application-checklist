/** Srovnání s nizozemským projektem, ze kterého checklist vychází. Ověřeno k LEGAL_AS_OF. */
export const INSPIRATION = {
  name: "Kennisnet app checker",
  /** Původní stránka (aanpakibp.kennisnet.nl/appchecker/) už neběží, odkaz vede na archivní kopii. */
  url: "https://web.archive.org/web/20250319054253/https://aanpakibp.kennisnet.nl/appchecker/",
  organization: "Kennisnet",
  organizationUrl: "https://www.kennisnet.nl/",
  intro:
    "Inspirací byl app checker nizozemské organizace Kennisnet. Kennisnet je nadace (stichting) financovaná nizozemským ministerstvem školství (OCW), která školám pomáhá s ICT. Nejde o úřad a na tomto checklistu se nepodílel. Tento checklist je otevřený komunitní projekt, není to oficiální nástroj MŠMT. Původní stránka app checkeru už není dostupná, odkaz vede na její archivní kopii z 19. 3. 2025. Srovnání vychází z této verze. Kennisnet dnes školám nabízí hlavně nástroje pro vedení a správce ICT, ne kvíz pro jednotlivé učitele.",
} as const;

export interface RelatedTool {
  readonly name: string;
  readonly url: string;
  readonly description: string;
}

/** Současné nástroje Kennisnetu pro školy, které na app checker tematicky navazují. */
export const RELATED_TOOLS: readonly RelatedTool[] = [
  {
    name: "Applicatielandschap in kaart",
    url: "https://www.kennisnet.nl/tools/applicatielandschap-in-kaart/",
    description:
      "evidence aplikací školy: které aplikace se používají, na kterých školách a k čemu. Slouží vedení a správcům ICT jako podklad pro posouzení rizik pro soukromí a bezpečnost.",
  },
  {
    name: "FORA (Funderend Onderwijs Referentie Architectuur)",
    url: "https://fora.wikixl.nl/index.php/Hoofdpagina",
    description:
      "referenční architektura pro nizozemské základní a střední školy. Pomáhá zmapovat procesy, informace a aplikace a propojit správu informací s ochranou soukromí a bezpečností.",
  },
];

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
