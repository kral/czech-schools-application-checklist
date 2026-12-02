import { ACTS } from "./data/acts.ts";
import type { LegalRef } from "./model.ts";

/** Předpis s ustanoveními, která PDF cituje; v pořadí prvního výskytu. */
export interface CitedAct {
  readonly act: string;
  readonly url: string;
  readonly provisions: readonly string[];
}

export function collectActs(refs: readonly LegalRef[]): CitedAct[] {
  const byUrl = new Map<string, { act: string; provisions: string[] }>();
  for (const reference of refs) {
    const entry = byUrl.get(reference.url) ?? { act: reference.act, provisions: [] };
    if (!entry.provisions.includes(reference.provision)) {
      entry.provisions.push(reference.provision);
    }
    byUrl.set(reference.url, entry);
  }
  return [...byUrl].map(([url, { act, provisions }]) => ({ act, url, provisions }));
}

const SHORT_BY_URL = new Map<string, string>(
  Object.values(ACTS).map((act) => [act.url, act.short]),
);

/** Krátká citace do textu PDF, např. „GDPR čl. 24“; plné znění je v seznamu předpisů na konci. */
export function shortRef(reference: LegalRef): string {
  return `${SHORT_BY_URL.get(reference.url) ?? reference.act} ${reference.provision}`;
}

/** Citace seskupené podle předpisu: „GDPR čl. 5 odst. 1 písm. e) a čl. 28 odst. 3 písm. g)“. */
export function shortRefs(refs: readonly LegalRef[]): string {
  return collectActs(refs)
    .map((act) => `${SHORT_BY_URL.get(act.url) ?? act.act} ${act.provisions.join(" a ")}`)
    .join("; ");
}
