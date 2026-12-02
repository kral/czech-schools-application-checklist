import type { ReactElement } from "react";

import type { Level } from "../model.ts";

const LABEL: Readonly<Record<Level, string>> = {
  ok: "V pořádku",
  warn: "Ověřit",
  stop: "Riziko",
};

interface Props {
  readonly level: Level;
}

export function LevelBadge({ level }: Props): ReactElement {
  return <span className={`badge badge-${level}`}>{LABEL[level]}</span>;
}
