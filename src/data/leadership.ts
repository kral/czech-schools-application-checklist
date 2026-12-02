import type { LegalRef } from "../model.ts";
import { ACTS } from "./acts.ts";

/** Body, které má před schválením ověřit vedení školy nebo pověřenec. Učitel je znát nemusí. */
export interface LeadershipCheck {
  readonly text: string;
  readonly refs: readonly LegalRef[];
}

function gdpr(provision: string): LegalRef {
  return { act: ACTS.gdpr.name, provision, url: ACTS.gdpr.url };
}

export const LEADERSHIP_CHECKS: readonly LeadershipCheck[] = [
  {
    text: "S dodavatelem je uzavřená smlouva o zpracování osobních údajů.",
    refs: [gdpr("čl. 28 odst. 3")],
  },
  {
    text: "Víme, kde jsou data uložena. Pokud odcházejí mimo EU/EHP, je k tomu platný právní základ.",
    refs: [gdpr("čl. 44 až 46")],
  },
  {
    text: "Aplikace je zapsaná v záznamech o činnostech zpracování.",
    refs: [gdpr("čl. 30")],
  },
  {
    text: "Je posouzeno, zda je potřeba posouzení vlivu na ochranu osobních údajů (DPIA), hlavně u citlivých údajů a AI.",
    refs: [gdpr("čl. 35")],
  },
  {
    text: "Je známa doba uložení dat a jejich výmaz po skončení používání.",
    refs: [gdpr("čl. 5 odst. 1 písm. e)"), gdpr("čl. 28 odst. 3 písm. g)")],
  },
  {
    text: "Rodiče a žáci dostali informace o zpracování údajů.",
    refs: [gdpr("čl. 13")],
  },
  {
    text: "Žák, jehož rodiče s aplikací nesouhlasí, má rovnocenné náhradní řešení.",
    refs: [gdpr("čl. 21")],
  },
];
