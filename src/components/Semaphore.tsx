import type { ReactElement } from "react";

import type { Level } from "../model.ts";

/** Pořadí světel jako na skutečném semaforu: červená, oranžová, zelená. */
const LAMPS: readonly Level[] = ["stop", "warn", "ok"];

/** Symbol uvnitř světla, aby význam nenesla jen barva. Kresleno kolem bodu 0,0. */
const GLYPH: Readonly<Record<Level, string>> = {
  ok: "M-7 1l4.5 4.5 9-10",
  warn: "M0-8v8.5M0 7v.01",
  stop: "M-6-6l12 12M6-6l-12 12",
};

const FIRST = 26;
const STEP = 40;
const LENGTH = 132;
const THICKNESS = 52;

interface Props {
  /** Které světlo svítí. „all“ rozsvítí všechna (logo), „none“ žádné (nevyplněno). */
  readonly show: Level | "all" | "none";
  readonly vertical?: boolean;
  readonly className?: string;
}

/** Semafor se třemi světly. Je jen dekorativní, výsledek vždy říká i text vedle něj. */
export function Semaphore({ show, vertical = false, className = "" }: Props): ReactElement {
  const width = vertical ? THICKNESS : LENGTH;
  const height = vertical ? LENGTH : THICKNESS;

  return (
    <svg
      className={`semaphore ${className}`.trim()}
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      aria-hidden="true"
      focusable="false"
    >
      <rect
        className="semaphore-housing"
        x="1.5"
        y="1.5"
        width={width - 3}
        height={height - 3}
        rx={THICKNESS / 2 - 1.5}
      />
      {LAMPS.map((lamp, index) => {
        const along = FIRST + STEP * index;
        const lit = show === "all" || show === lamp;
        return (
          <g
            key={lamp}
            className={lit ? `lamp lamp-${lamp} lamp-lit` : `lamp lamp-${lamp}`}
            transform={vertical ? `translate(26 ${along})` : `translate(${along} 26)`}
          >
            <circle r="16" />
            <path d={GLYPH[lamp]} />
          </g>
        );
      })}
    </svg>
  );
}
