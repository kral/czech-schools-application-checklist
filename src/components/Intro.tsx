import type { ReactElement } from "react";

import { SITE_DOMAIN } from "../config.ts";
import { HeroArt } from "./HeroArt.tsx";
import { PrivacyNote } from "./PrivacyNote.tsx";
import { Semaphore } from "./Semaphore.tsx";
import { StaleNotice } from "./StaleNotice.tsx";
import { Typeset } from "./Typeset.tsx";

export function Intro(): ReactElement {
  return (
    <header className="intro">
      <p className="brand">
        <Semaphore show="all" className="brand-mark" />
        Checklist pro učitele
        <span className="brand-domain">{SITE_DOMAIN}</span>
      </p>
      <h1 id="top" tabIndex={-1}>
        Smím tuhle aplikaci použít ve výuce?
      </h1>
      <Typeset>
        <p>
          Odpovězte na pár otázek o aplikaci, kterou chcete se žáky používat. Zabere to 5 až 10
          minut. Na konci dostanete doporučení a PDF pro vedení školy.
        </p>
        <p className="small">
          Odpověď neznáte? Zvolte „Nevím“. Mějte po ruce podmínky použití aplikace.
        </p>
        <p className="inspiration-cta">
          <a href="#inspirace">
            <span className="inspiration-kicker">Inspirace</span>
            <span className="inspiration-text">
              Nizozemský app checker organizace Kennisnet a srovnání s ním (dole na stránce)
            </span>
            <span className="inspiration-arrow" aria-hidden="true">
              ↓
            </span>
          </a>
        </p>
      </Typeset>
      <StaleNotice />
      <PrivacyNote />
      <HeroArt />
    </header>
  );
}
