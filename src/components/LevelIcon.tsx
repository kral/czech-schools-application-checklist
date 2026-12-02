import type { ReactElement } from "react";

import type { Level } from "../model.ts";

/** Každá úroveň má jiný tvar, takže ji rozliší i černobílý tisk. */
const SHAPE: Readonly<Record<Level, string>> = {
  ok: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z",
  warn: "M12 3 22 20.5H2z",
  stop: "M8 2h8l6 6v8l-6 6H8l-6-6V8z",
};

const GLYPH: Readonly<Record<Level, string>> = {
  ok: "M7.5 12.4l3.1 3.1 5.9-6.6",
  warn: "M12 9.5v5M12 17.4v.01",
  stop: "M8.6 8.6l6.8 6.8M15.4 8.6l-6.8 6.8",
};

interface Props {
  readonly level: Level;
}

export function LevelIcon({ level }: Props): ReactElement {
  return (
    <svg
      className="level-icon"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      aria-hidden="true"
      focusable="false"
    >
      <path className="level-icon-shape" d={SHAPE[level]} />
      <path className="level-icon-glyph" d={GLYPH[level]} />
    </svg>
  );
}
