import { type ChangeEvent, type ReactElement, useCallback } from "react";

import type { AppInfo } from "../model.ts";

interface Props {
  readonly info: AppInfo;
  readonly onChange: (info: AppInfo) => void;
}

/** Název aplikace je nepovinný, slouží jen k označení vyhodnocení v PDF. */
export function InfoForm({ info, onChange }: Props): ReactElement {
  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>): void => {
      onChange({ appName: event.currentTarget.value });
    },
    [onChange],
  );

  return (
    <section className="card">
      <label className="field">
        <span>Název aplikace (nepovinné, objeví se v&nbsp;PDF)</span>
        <input
          type="text"
          name="appName"
          value={info.appName}
          placeholder="např. název kvízové aplikace"
          onChange={handleChange}
        />
      </label>
    </section>
  );
}
