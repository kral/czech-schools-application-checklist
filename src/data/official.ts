/** Oficiální materiály, na které checklist odkazuje jako na autoritativní zdroj. */
export interface OfficialSource {
  readonly title: string;
  readonly publisher: string;
  readonly url: string;
}

export const OFFICIAL_SOURCES: readonly OfficialSource[] = [
  {
    title: "FAQ: AI a právo ve škole",
    publisher: "NPI ČR, digitalizace.rvp.cz",
    url: "https://digitalizace.rvp.cz/files/2025-faq-ai-a-pravo-ve-skole.pdf",
  },
  {
    title: "Stručný návod na zabezpečení procesů souvisejících s GDPR",
    publisher: "MŠMT",
    url: "https://msmt.gov.cz/dokumenty-3/strucny-navod-na-zabezpeceni-procesu-souvisejicich-s-gdpr",
  },
  {
    title: "Úřad pro ochranu osobních údajů",
    publisher: "ÚOOÚ",
    url: "https://uoou.gov.cz/",
  },
  {
    title: "Standard konektivity škol a Bezpečná digitální infrastruktura školy",
    publisher: "MŠMT",
    url: "https://www.edu.cz/digitalizujeme/standard-konektivity-skol/",
  },
];
