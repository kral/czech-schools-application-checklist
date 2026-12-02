import { type ChangeEvent, type ReactElement, useCallback } from "react";

import type { AppInfo } from "../model.ts";

interface Props {
  readonly info: AppInfo;
  readonly onChange: (info: AppInfo) => void;
}

const FIELDS: readonly {
  readonly key: keyof AppInfo;
  readonly label: string;
  readonly placeholder: string;
}[] = [
  { key: "appName", label: "Název aplikace", placeholder: "např. Kahoot!" },
  { key: "appUrl", label: "Webová adresa aplikace", placeholder: "https://…" },
  { key: "teacher", label: "Vaše jméno", placeholder: "nepovinné" },
  { key: "subject", label: "Předmět a třída", placeholder: "např. Matematika, 7. A" },
];

export function InfoForm({ info, onChange }: Props): ReactElement {
  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>): void => {
      const { name, value } = event.currentTarget;
      onChange({ ...info, [name]: value });
    },
    [info, onChange],
  );

  return (
    <section className="card" aria-labelledby="info-title">
      <h2 id="info-title">O jakou aplikaci jde?</h2>
      <div className="info-grid">
        {FIELDS.map((field) => (
          <label key={field.key} className="field">
            <span>{field.label}</span>
            <input
              type={field.key === "appUrl" ? "url" : "text"}
              name={field.key}
              value={info[field.key]}
              placeholder={field.placeholder}
              onChange={handleChange}
            />
          </label>
        ))}
      </div>
    </section>
  );
}
