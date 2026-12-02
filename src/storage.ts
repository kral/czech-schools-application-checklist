import type { Answers, AppInfo } from "./model.ts";

const KEY = "czech-schools-application-checklist:v1";

export interface SavedState {
  readonly answers: Answers;
  readonly info: AppInfo;
}

export const EMPTY_INFO: AppInfo = { appName: "", appUrl: "", teacher: "", subject: "" };

function isStringRecord(value: unknown): value is Record<string, string> {
  return (
    typeof value === "object" &&
    value !== null &&
    Object.values(value).every((item) => typeof item === "string")
  );
}

/** Rozpracované vyhodnocení zůstává jen v prohlížeči učitele, nikam se neodesílá. */
export function loadState(): SavedState {
  try {
    const raw = globalThis.localStorage.getItem(KEY);
    if (raw === null) {
      return { answers: {}, info: EMPTY_INFO };
    }
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) {
      return { answers: {}, info: EMPTY_INFO };
    }
    const { answers, info } = parsed as { answers?: unknown; info?: unknown };
    return {
      answers: isStringRecord(answers) ? answers : {},
      info: isStringRecord(info) ? { ...EMPTY_INFO, ...info } : EMPTY_INFO,
    };
  } catch {
    return { answers: {}, info: EMPTY_INFO };
  }
}

export function saveState(state: SavedState): void {
  try {
    globalThis.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Úložiště může být zakázané (anonymní režim); aplikace funguje i bez něj.
  }
}

export function clearState(): void {
  try {
    globalThis.localStorage.removeItem(KEY);
  } catch {
    // Viz saveState.
  }
}
