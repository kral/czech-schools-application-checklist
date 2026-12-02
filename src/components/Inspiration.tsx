import type { ReactElement } from "react";

import { COMPARISON, INSPIRATION } from "../data/inspiration.ts";
import { cz } from "../typography.ts";

export function Inspiration(): ReactElement {
  return (
    <details className="why inspiration" id="inspirace">
      <summary>{cz("Inspirace: nizozemský app checker a srovnání")}</summary>
      <p>{cz(INSPIRATION.intro)}</p>
      <p>
        <a href={INSPIRATION.url} target="_blank" rel="noreferrer">
          {INSPIRATION.name}
          <span className="visually-hidden"> (otevře se v novém okně)</span>
        </a>
        {" · "}
        <a href={INSPIRATION.organizationUrl} target="_blank" rel="noreferrer">
          {INSPIRATION.organization}
          <span className="visually-hidden"> (otevře se v novém okně)</span>
        </a>
      </p>

      <table className="comparison">
        <thead>
          <tr>
            <th scope="col">Oblast</th>
            <th scope="col">{INSPIRATION.name}</th>
            <th scope="col">Tento checklist</th>
          </tr>
        </thead>
        <tbody>
          {COMPARISON.map((row) => (
            <tr key={row.topic}>
              <th scope="row">{cz(row.topic)}</th>
              <td data-label={INSPIRATION.name}>{cz(row.kennisnet)}</td>
              <td data-label="Tento checklist">{cz(row.ours)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="back-to-top">
        <a href="#top">Zpět na začátek checklistu</a>
      </p>
    </details>
  );
}
