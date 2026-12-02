/** Kde hledat oficiální výklad. Úřady s checklistem nespolupracují a neschvalují ho. */
export interface OfficialSource {
  readonly title: string;
  readonly publisher: string;
  readonly url: string;
}

export const OFFICIAL_SOURCES: readonly OfficialSource[] = [
  {
    title: "FAQ: AI a právo ve škole",
    publisher: "NPI ČR ve spolupráci s aidoskol.cz, 11/2025; nejde o závazný výklad MŠMT",
    url: "https://digitalizace.rvp.cz/files/2025-faq-ai-a-pravo-ve-skole.pdf",
  },
  {
    title: "Stručný návod na zabezpečení procesů souvisejících s GDPR (2018)",
    publisher: "MŠMT",
    url: "https://msmt.gov.cz/dokumenty-3/strucny-navod-na-zabezpeceni-procesu-souvisejicich-s-gdpr",
  },
  {
    title: "Úřad pro ochranu osobních údajů: dozorový úřad pro GDPR",
    publisher: "ÚOOÚ",
    url: "https://uoou.gov.cz/",
  },
];
