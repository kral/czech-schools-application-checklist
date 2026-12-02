# Smím tuhle aplikaci použít ve výuce?

Jednoduchý webový checklist pro učitele základních a středních škol. Učitel odpoví na zhruba 10 otázek o aplikaci třetí strany, kterou chce používat se žáky. Dostane vyhodnocení ve formě semaforu (zelená, oranžová, červená), konkrétní doporučení a PDF, které může předat vedení školy nebo pověřenci pro ochranu osobních údajů.

U každé otázky je accordion „Proč se ptáme a podle čeho“ s vysvětlením a citacemi předpisů (GDPR, zákon č. 110/2019 Sb., školský zákon, občanský zákoník, AI Act…). Stejné texty jsou i v PDF.

Odpovědi zůstávají jen v prohlížeči (`localStorage`), nic se neodesílá.

## Úprava otázek

- Otázky, možnosti odpovědí, doporučení a vysvětlení: [`src/data/questions.ts`](src/data/questions.ts)
- Seznam předpisů a odkazy na jejich znění: [`src/data/acts.ts`](src/data/acts.ts)
- Datum právního stavu: [`src/config.ts`](src/config.ts) (`LEGAL_AS_OF`)

Každá možnost má úroveň `ok`, `warn` nebo `stop`. Celkový výsledek odpovídá nejzávažnější odpovědi. Otázka s `showIf` se zobrazí jen po určité odpovědi na jinou otázku (třeba doplňující otázky k AI).

Testy kontrolují úplnost dat: každá otázka musí mít vysvětlení, alespoň jeden odkaz na předpis (e-Sbírka nebo EUR-Lex), alespoň jednu odpověď „v pořádku“ a platnou podmínku `showIf`.

## Vývoj

```sh
npm ci
npm run dev        # vývojový server
npm run check      # vše, co spouští CI
```

| Skript                    | Co dělá                                                                                  |
| ------------------------- | ---------------------------------------------------------------------------------------- |
| `format` / `format:check` | oxfmt (řazení importů, `package.json`)                                                   |
| `lint`                    | oxlint, kategorie correctness, suspicious, perf a pedantic jako chyby, `--deny-warnings` |
| `typecheck`               | TypeScript `strict` + `exactOptionalPropertyTypes`, `noUncheckedIndexedAccess` a další   |
| `test`                    | Vitest se 100% pokrytím logiky vyhodnocení a dat                                         |
| `build`                   | produkční build (Vite)                                                                   |

CI (GitHub Actions) spouští všechny kontroly u každého pushe a pull requestu.

## Nasazení

Vercel: framework preset **Vite**, build `npm run build`, výstup `dist`. Žádná další konfigurace není potřeba.

## Upozornění

Checklist je orientační pomůcka. Nenahrazuje posouzení pověřencem pro ochranu osobních údajů ani právní poradenství.
