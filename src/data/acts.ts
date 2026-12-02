/** Předpisy, na které checklist odkazuje. Platná znění: e-Sbírka a EUR-Lex. */
export const ACTS = {
  gdpr: {
    name: "Nařízení (EU) 2016/679 (GDPR)",
    url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
  },
  aiAct: {
    name: "Nařízení (EU) 2024/1689 (AI Act), ve znění nařízení (EU) 2026/1744",
    url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
  },
  zou: {
    name: "Zákon č. 110/2019 Sb., o zpracování osobních údajů",
    url: "https://e-sbirka.gov.cz/sb/2019/110",
  },
  skolskyZakon: {
    name: "Zákon č. 561/2004 Sb., školský zákon",
    url: "https://e-sbirka.gov.cz/sb/2004/561",
  },
  obcanskyZakonik: {
    name: "Zákon č. 89/2012 Sb., občanský zákoník",
    url: "https://e-sbirka.gov.cz/sb/2012/89",
  },
  archivnictvi: {
    name: "Zákon č. 499/2004 Sb., o archivnictví a spisové službě",
    url: "https://e-sbirka.gov.cz/sb/2004/499",
  },
  dokumentaceSkol: {
    name: "Vyhláška č. 364/2005 Sb., o dokumentaci škol a školní matrice",
    url: "https://e-sbirka.gov.cz/sb/2005/364",
  },
  poradenstvi: {
    name: "Vyhláška č. 72/2005 Sb., o poskytování poradenských služeb",
    url: "https://e-sbirka.gov.cz/sb/2005/72",
  },
} as const;

export type ActKey = keyof typeof ACTS;
