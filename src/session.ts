import type { Answers, AppInfo } from "./model.ts";

/**
 * Rozpracované odpovědi se drží jen v sessionStorage: přežijí obnovení stránky a prohlížeč je
 * smaže při zavření karty. Nic se neodesílá a localStorage ani cookies se nepoužívají.
 */
export interface KeyValueStore {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  removeItem: (key: string) => void;
}

export interface SessionState {
  readonly answers: Answers;
  readonly info: AppInfo;
}

/** Při změně významu otázek nebo možností zvyšte verzi, staré odpovědi se pak nenačtou. */
export const SESSION_KEY = "czech-schools-application-checklist:v2";

export const EMPTY_SESSION: SessionState = { answers: {}, info: { appName: "" } };

function isStringRecord(value: unknown): value is Record<string, string> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    Object.values(value).every((item) => typeof item === "string")
  );
}

export function isEmptySession(state: SessionState): boolean {
  return Object.keys(state.answers).length === 0 && state.info.appName.trim() === "";
}

/** Úložiště karty, nebo `undefined`, když je prohlížeč zakazuje. */
export function browserSession(): KeyValueStore | undefined {
  try {
    return globalThis.sessionStorage;
  } catch {
    return undefined;
  }
}

export function loadSession(store: KeyValueStore | undefined): SessionState {
  try {
    const raw = store?.getItem(SESSION_KEY) ?? null;
    if (raw === null) {
      return EMPTY_SESSION;
    }
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) {
      return EMPTY_SESSION;
    }
    const { answers, info } = parsed as { answers?: unknown; info?: unknown };
    return {
      answers: isStringRecord(answers) ? answers : {},
      info: { appName: isStringRecord(info) ? (info["appName"] ?? "") : "" },
    };
  } catch {
    return EMPTY_SESSION;
  }
}

export function saveSession(store: KeyValueStore | undefined, state: SessionState): void {
  try {
    store?.setItem(SESSION_KEY, JSON.stringify(state));
  } catch {
    // Plné nebo zakázané úložiště: checklist funguje dál, jen obnovení stránky odpovědi smaže.
  }
}

export function clearSession(store: KeyValueStore | undefined): void {
  try {
    store?.removeItem(SESSION_KEY);
  } catch {
    // Viz saveSession.
  }
}
