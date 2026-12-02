import type { LegalRef } from "../model.ts";
import { cz } from "../typography.ts";
import { ACTS } from "./acts.ts";

/** Body, které má před schválením ověřit vedení školy nebo pověřenec. Učitel je znát nemusí. */
export interface LeadershipCheck {
  readonly text: string;
  readonly refs: readonly LegalRef[];
}

function gdpr(provision: string): LegalRef {
  return { act: cz(ACTS.gdpr.name), provision: cz(provision), url: ACTS.gdpr.url };
}

const CHECKS: readonly LeadershipCheck[] = [
  {
    text: "S dodavatelem je uzavřená smlouva o zpracování osobních údajů.",
    refs: [gdpr("čl. 28 odst. 3")],
  },
  {
    text: "Je známo, kde jsou data uložena. Pokud se předávají mimo EU/EHP, jsou splněny podmínky pro předání (rozhodnutí o odpovídající ochraně nebo vhodné záruky).",
    refs: [gdpr("čl. 44 až 49")],
  },
  {
    text: "Zpracování v aplikaci je zapsané v záznamech o činnostech zpracování.",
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
    text: "Rodiče (zákonní zástupci) a žáci dostali informace o zpracování údajů.",
    refs: [gdpr("čl. 13")],
  },
  {
    text: "Žák, jehož zákonní zástupci souhlas nedali nebo ho odvolali, případně vznesli námitku, které škola vyhověla, má rovnocenné náhradní řešení.",
    refs: [gdpr("čl. 7 odst. 3 a 4"), gdpr("čl. 21 odst. 1")],
  },
];

export const LEADERSHIP_CHECKS: readonly LeadershipCheck[] = CHECKS.map((check) => ({
  text: cz(check.text),
  refs: check.refs,
}));
