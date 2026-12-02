# Smím tuhle aplikaci použít ve výuce?

Jednoduchý webový checklist pro učitele základních a středních škol. Učitel odpoví na 12 otázek (u aplikací s AI na 3 další) o aplikaci třetí strany, kterou chce používat se žáky. Dostane vyhodnocení ve formě semaforu (zelená, oranžová, červená), konkrétní doporučení a PDF, které může předat vedení školy nebo pověřenci pro ochranu osobních údajů.

U každé otázky je accordion „Proč se ptáme a podle čeho“ s vysvětlením a citacemi předpisů (GDPR, zákon č. 110/2019 Sb., školský zákon, občanský zákoník, AI Act…). Stejné texty jsou i v PDF.

## Soukromí: nic se neodesílá

Rozpracované odpovědi drží jen `sessionStorage` dané karty: přežijí obnovení stránky a po zavření karty je prohlížeč zahodí (při obnovení zavřené karty nebo relace se mohou vrátit, proto web na sdíleném počítači radí kliknout na „Začít znovu“). Nově otevřené karty je nevidí. Před zavřením karty s rozpracovanými odpověďmi prohlížeč upozorní. Žádné cookies, analytika ani zdroje z cizích serverů (písma jsou přibalená). Tvrzení jsou vynucená technicky:

- **Content-Security-Policy** (`public/_headers` pro Cloudflare Pages, stejná i ve `vite preview`): `connect-src 'none'`, `form-action 'none'`, `default-src 'none'`. Stránka tak nemůže posílat data na cizí servery ani na pozadí a nic nenačítá odjinud. (Navigaci nebo načtení vlastního souboru s daty v adrese CSP zakázat neumí; to hlídá kód, lint a testy v prohlížeči.)
- **oxlint** zakazuje `localStorage`, `indexedDB`, `fetch`, `XMLHttpRequest`, `WebSocket`, `navigator.sendBeacon` a `document.cookie`.
- **Test** hlídá, že `public/_headers` posílá přesně hlavičky ze `src/privacy.ts`.

Texty ujištění pro učitele jsou v [`src/privacy.ts`](src/privacy.ts).

## Inspirace

Projekt je inspirován [app checkerem](https://aanpakibp.kennisnet.nl/?p=3446) nizozemské organizace [Kennisnet](https://www.kennisnet.nl/). Kennisnet je nadace (stichting) financovaná nizozemským ministerstvem školství (OCW), která školám pomáhá s ICT; není to úřad. Tento checklist je komunitní projekt, ne oficiální nástroj MŠMT.

|               | Kennisnet app checker                                    | Tento checklist                                        |
| ------------- | -------------------------------------------------------- | ------------------------------------------------------ |
| Rozsah        | 6 otázek ve 3 částech                                    | 12 otázek, u AI 3 doplňující                           |
| Vyhodnocení   | v pořádku / možný rozpor s GDPR / ověřit, u každé otázky | totéž + celkový verdikt (semafor)                      |
| Výstup        | přehled k vytištění                                      | PDF s doporučeními, vysvětlením a citacemi             |
| Právní odkazy | obecně GDPR                                              | konkrétní ustanovení českých a unijních předpisů       |
| Otázky navíc  | zkušenosti kolegů, zda škola aplikaci už používá         | věk, kontakt s cizími, fotky, úřední dokumenty, AI Act |

Srovnání na webu je v [`src/data/inspiration.ts`](src/data/inspiration.ts).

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

CI (GitHub Actions) spouští u každého pushe a pull requestu `npm run check` a v druhém jobu testy v prohlížeči (`npm run e2e`, Playwright + axe-core): že stránka nic neodesílá a ukládá jen do `sessionStorage`, že CSP blokuje odesílání, tok vyplnění, obnovení a reset, a přístupnost (WCAG 2.2 AA) na mobilu i desktopu ve světlém i tmavém režimu.

Lokálně: `npx playwright install chromium && npm run e2e`, případně se systémovým Chromem `PW_CHROMIUM_PATH=/usr/bin/google-chrome npm run e2e`.

## Nasazení

Cloudflare Pages (bezplatný účet; smlouva o zpracování osobních údajů, [DPA](https://www.cloudflare.com/cloudflare-customer-dpa/), se vztahuje i na něj):

- propojit s GitHub repozitářem, produkční větev `main`,
- framework preset **Vite**, build `npm run build`, výstup `dist`, verze Node z `.nvmrc`,
- hlavičky CSP se načtou ze souboru `public/_headers`,
- Cloudflare Web Analytics nechat vypnuté.

Vercel se nepoužívá: jeho DPA se vztahuje jen na tarify Pro a Enterprise.

## Upozornění a vyloučení odpovědnosti

Checklist je bezplatná orientační pomůcka. Není to právní poradenství, právní stanovisko, posouzení souladu s GDPR ani jiná odborná služba a není to oficiální materiál MŠMT, ÚOOÚ ani jiného úřadu. Výsledek vychází jen z neověřených odpovědí uživatele a není schválením aplikace. Autor neposkytuje žádné záruky a v rozsahu, který připouštějí právní předpisy, nenese odpovědnost za škodu nebo jinou újmu vzniklou jeho použitím. Plné znění je v [`src/legal.ts`](src/legal.ts) a v patičce webu.

## Autor a licence

Autor: [Jiří Král](https://www.linkedin.com/in/1jirikral). Návrhy, chyby a připomínky k právním textům pište do [Issues](https://github.com/kral/czech-schools-application-checklist/issues).

- Kód: MIT, viz [LICENSE](LICENSE)
- Texty checklistu: CC BY 4.0, viz [LICENSE-CONTENT.md](LICENSE-CONTENT.md)
- Použité knihovny a písma: React (MIT), Bricolage Grotesque a Source Sans 3 (SIL OFL 1.1); texty licencí jsou v příslušných balíčcích v `node_modules`.

Změny obsahu a verze checklistu: [CHANGELOG.md](CHANGELOG.md). Právní texty je potřeba revidovat aspoň dvakrát ročně a k 2. 12. 2027, kdy se začnou uplatňovat povinnosti pro vysoce rizikové systémy AI podle přílohy III.
