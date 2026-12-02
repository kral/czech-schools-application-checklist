import type { ReactElement } from "react";

import { COMPARISON, INSPIRATION, RELATED_TOOLS } from "../data/inspiration.ts";
import { cz } from "../typography.ts";

function RelatedTools(): ReactElement {
  return (
    <>
      <h3 className="related-title">{cz("Současné nástroje Kennisnetu")}</h3>
      <ul className="related-tools">
        {RELATED_TOOLS.map((tool) => (
          <li key={tool.url}>
            <a href={tool.url} target="_blank" rel="noreferrer">
              {tool.name}
              <span className="visually-hidden"> (otevře se v novém okně)</span>
            </a>
            : {cz(tool.description)}
          </li>
        ))}
      </ul>
    </>
  );
}

export function Inspiration(): ReactElement {
  return (
    <details className="why inspiration" id="inspirace">
      <summary>{cz("Inspirace: nizozemský app checker a srovnání")}</summary>
      <p>{cz(INSPIRATION.intro)}</p>
      <p>
        <a href={INSPIRATION.url} target="_blank" rel="noreferrer">
          {INSPIRATION.name} (archiv)
          <span className="visually-hidden"> (otevře se v novém okně)</span>
        </a>
        {" · "}
        <a href={INSPIRATION.organizationUrl} target="_blank" rel="noreferrer">
          {INSPIRATION.organization}
          <span className="visually-hidden"> (otevře se v novém okně)</span>
        </a>
      </p>
      <RelatedTools />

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
