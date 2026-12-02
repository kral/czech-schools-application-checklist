/** Závažnost výsledku jedné odpovědi i celého hodnocení. */
export type Level = "ok" | "warn" | "stop";

/** Odkaz na konkrétní ustanovení předpisu. */
export interface LegalRef {
  /** Název předpisu, např. „Nařízení (EU) 2016/679 (GDPR)“. */
  readonly act: string;
  /** Ustanovení, např. „čl. 8 odst. 1“. */
  readonly provision: string;
  /** Odkaz na úplné znění předpisu. */
  readonly url: string;
}

export interface AnswerOption {
  readonly id: string;
  readonly label: string;
  readonly level: Level;
  /** Co má učitel udělat, když zvolí tuto odpověď. */
  readonly advice: string;
  /** Rada pro PDF, když se běžná rada odkazuje na obrazovku (například „otázky níže“). */
  readonly printAdvice?: string;
  /** Odpověď jen odemyká doplňující otázky; místo „V pořádku“ se ukáže neutrální štítek. */
  readonly followUp?: true;
}

export interface Question {
  readonly id: string;
  readonly text: string;
  /** Krátká nápověda pod otázkou. */
  readonly hint?: string;
  readonly options: readonly AnswerOption[];
  /** Vysvětlení v accordionu: proč se ptáme. Každá položka je jeden odstavec. */
  readonly explanation: readonly string[];
  readonly refs: readonly LegalRef[];
  /** Otázka se zobrazí jen tehdy, když na jinou otázku padla jedna z daných odpovědí. */
  readonly showIf?: { readonly questionId: string; readonly optionIds: readonly string[] };
}

/** Odpovědi: id otázky → id zvolené možnosti. */
export type Answers = Readonly<Record<string, string>>;

export interface AppInfo {
  readonly appName: string;
}
