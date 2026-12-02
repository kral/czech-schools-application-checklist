import type { ReactElement } from "react";

import type { AnswerOption } from "../model.ts";
import { LevelBadge } from "./LevelBadge.tsx";

/** Štítek odpovědi; odpověď, která jen odemyká další otázky, nemá zelené „V pořádku“. */
export function OptionBadge({ option }: { readonly option: AnswerOption }): ReactElement {
  if (option.followUp === true) {
    return <span className="badge badge-followup">Další otázky</span>;
  }
  return <LevelBadge level={option.level} />;
}
