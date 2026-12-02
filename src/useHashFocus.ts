import { useEffect } from "react";

/** Po skoku na kotvu (otázka, výsledek, rozbalovací sekce) ji případně rozbalí a přesune fokus na cíl, aby klávesnice a čtečka pokračovaly odtud. */
function focusHashTarget(): void {
  const id = decodeURIComponent(globalThis.location.hash.slice(1));
  const target = id === "" ? null : document.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
  if (target === null) {
    return;
  }
  if (target instanceof HTMLDetailsElement) {
    target.open = true;
  }
  if (!target.hasAttribute("tabindex")) {
    target.setAttribute("tabindex", "-1");
  }
  target.focus({ preventScroll: true });
}

/** Zapne přesun fokusu při skoku na kotvu. */
export function useHashFocus(): void {
  useEffect(() => {
    globalThis.addEventListener("hashchange", focusHashTarget);
    return (): void => {
      globalThis.removeEventListener("hashchange", focusHashTarget);
    };
  }, []);
}
