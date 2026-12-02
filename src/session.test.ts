import { afterEach, describe, expect, it, vi } from "vitest";

import {
  EMPTY_SESSION,
  type KeyValueStore,
  SESSION_KEY,
  browserSession,
  clearSession,
  isEmptySession,
  loadSession,
  saveSession,
} from "./session.ts";

function memoryStore(initial: Record<string, string> = {}): KeyValueStore & {
  readonly data: Map<string, string>;
} {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value);
    },
    removeItem: (key) => {
      data.delete(key);
    },
  };
}

const failingStore: KeyValueStore = {
  getItem: () => {
    throw new Error("blocked");
  },
  setItem: () => {
    throw new Error("blocked");
  },
  removeItem: () => {
    throw new Error("blocked");
  },
};

describe("session storage", () => {
  it("round-trips answers and app name", () => {
    const store = memoryStore();
    const state = { answers: { approval: "yes" }, info: { appName: "Kahoot!" } };
    saveSession(store, state);
    expect(loadSession(store)).toEqual(state);
  });

  it("clears the saved state", () => {
    const store = memoryStore();
    saveSession(store, { answers: { a: "b" }, info: { appName: "" } });
    clearSession(store);
    expect(store.data.size).toBe(0);
    expect(loadSession(store)).toEqual(EMPTY_SESSION);
  });

  it.each([
    ["missing store", undefined],
    ["empty store", memoryStore()],
    ["invalid JSON", memoryStore({ [SESSION_KEY]: "{" })],
    ["non-object JSON", memoryStore({ [SESSION_KEY]: "42" })],
    ["blocked store", failingStore],
  ])("falls back to an empty state: %s", (_label, store) => {
    expect(loadSession(store)).toEqual(EMPTY_SESSION);
  });

  it("drops malformed fields and unknown info keys", () => {
    const store = memoryStore({
      [SESSION_KEY]: JSON.stringify({
        answers: { a: 1 },
        info: { appName: "X", teacher: "Jana" },
      }),
    });
    expect(loadSession(store)).toEqual({ answers: {}, info: { appName: "X" } });
  });

  it("ignores info without an app name", () => {
    const store = memoryStore({ [SESSION_KEY]: JSON.stringify({ answers: {}, info: [] }) });
    expect(loadSession(store).info).toEqual({ appName: "" });
    const other = memoryStore({ [SESSION_KEY]: JSON.stringify({ answers: {}, info: {} }) });
    expect(loadSession(other).info).toEqual({ appName: "" });
  });

  it("does not throw when the store is blocked", () => {
    expect(() => {
      saveSession(failingStore, EMPTY_SESSION);
      clearSession(failingStore);
    }).not.toThrow();
  });
});

describe("browserSession", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns the tab storage when available", () => {
    const store = memoryStore();
    vi.stubGlobal("sessionStorage", store);
    expect(browserSession()).toBe(store);
  });

  it("returns undefined when the browser blocks storage", () => {
    Object.defineProperty(globalThis, "sessionStorage", {
      configurable: true,
      get: () => {
        throw new Error("SecurityError");
      },
    });
    const result = browserSession();
    Reflect.deleteProperty(globalThis, "sessionStorage");
    expect(result).toBeUndefined();
  });
});

describe("isEmptySession", () => {
  it("is empty only without answers and app name", () => {
    expect(isEmptySession(EMPTY_SESSION)).toBe(true);
    expect(isEmptySession({ answers: {}, info: { appName: "  " } })).toBe(true);
    expect(isEmptySession({ answers: { a: "b" }, info: { appName: "" } })).toBe(false);
    expect(isEmptySession({ answers: {}, info: { appName: "X" } })).toBe(false);
  });
});
