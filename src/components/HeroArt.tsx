import type { ReactElement } from "react";

import { Semaphore } from "./Semaphore.tsx";

const COLUMNS: readonly number[] = [22, 68, 114];
const ROWS: readonly number[] = [44, 90, 136, 182];
/** Dlaždice, na kterou se checklist ptá. */
const ASKED_COLUMN = 68;
const ASKED_ROW = 90;

/** Úvodní ilustrace: telefon s aplikacemi, jedna je s otazníkem, vedle semafor. */
export function HeroArt(): ReactElement {
  return (
    <div className="hero-art" aria-hidden="true">
      <svg className="hero-phone" viewBox="0 0 170 250" width="170" height="250" focusable="false">
        <rect className="hero-phone-body" x="2" y="2" width="166" height="246" rx="26" />
        <rect className="hero-phone-speaker" x="65" y="16" width="40" height="7" rx="3.5" />
        {ROWS.map((row) =>
          COLUMNS.map((column) =>
            column === ASKED_COLUMN && row === ASKED_ROW ? null : (
              <rect
                key={`${column}-${row}`}
                className="hero-tile"
                x={column}
                y={row}
                width="34"
                height="34"
                rx="9"
              />
            ),
          ),
        )}
        <g transform={`translate(${ASKED_COLUMN + 17} ${ASKED_ROW + 17})`}>
          <rect className="hero-tile-asked" x="-23" y="-23" width="46" height="46" rx="12" />
          <path
            className="hero-question-mark"
            d="M-6-5.5a6 6 0 1 1 9 5.2c-2 1.2-3 2.2-3 4.3M0 10.5v.01"
          />
        </g>
      </svg>
      <Semaphore show="all" vertical className="hero-semaphore" />
    </div>
  );
}
