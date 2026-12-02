import type { ReactElement } from "react";

import type { Level } from "../model.ts";
import { LevelIcon } from "./LevelIcon.tsx";

const LABEL: Readonly<Record<Level, string>> = {
  ok: "V pořádku",
  warn: "Ověřit",
  stop: "Riziko",
};

interface Props {
  readonly level: Level;
}

export function LevelBadge({ level }: Props): ReactElement {
  return (
    <span className={`badge badge-${level}`}>
      <LevelIcon level={level} />
      {LABEL[level]}
    </span>
  );
}
