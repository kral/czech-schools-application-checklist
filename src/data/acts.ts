/** Předpisy, na které checklist odkazuje. Platná znění: e-Sbírka a EUR-Lex. */
export const ACTS = {
  gdpr: {
    short: "GDPR",
    name: "Nařízení (EU) 2016/679 (GDPR)",
    url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
  },
  aiAct: {
    short: "AI Act",
    name: "Nařízení (EU) 2024/1689 (AI Act), původní znění; změny viz nařízení (EU) 2026/1744",
    url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
  },
  aiOmnibus: {
    short: "nařízení 2026/1744",
    name: "Nařízení (EU) 2026/1744, kterým se mění AI Act (Digital Omnibus on AI)",
    url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj",
  },
  zou: {
    short: "zákon 110/2019 Sb.",
    name: "Zákon č. 110/2019 Sb., o zpracování osobních údajů",
    url: "https://e-sbirka.gov.cz/sb/2019/110",
  },
  skolskyZakon: {
    short: "školský zákon",
    name: "Zákon č. 561/2004 Sb., o předškolním, základním, středním, vyšším odborném a jiném vzdělávání (školský zákon)",
    url: "https://e-sbirka.gov.cz/sb/2004/561",
  },
  obcanskyZakonik: {
    short: "občanský zákoník",
    name: "Zákon č. 89/2012 Sb., občanský zákoník",
    url: "https://e-sbirka.gov.cz/sb/2012/89",
  },
  archivnictvi: {
    short: "zákon 499/2004 Sb.",
    name: "Zákon č. 499/2004 Sb., o archivnictví a spisové službě a o změně některých zákonů",
    url: "https://e-sbirka.gov.cz/sb/2004/499",
  },
  poradenstvi: {
    short: "vyhláška 72/2005 Sb.",
    name: "Vyhláška č. 72/2005 Sb., o poskytování poradenských služeb ve školách a školských poradenských zařízeních",
    url: "https://e-sbirka.gov.cz/sb/2005/72",
  },
} as const;

export type ActKey = keyof typeof ACTS;
