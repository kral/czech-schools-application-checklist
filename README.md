# Smím tuhle aplikaci použít ve výuce?

**Web: [overappku.cz](https://overappku.cz/)**

Webový checklist pro učitele základních a středních škol. Pomůže rozhodnout, jestli se žáky smějí používat aplikaci třetí strany, například kvízovou aplikaci nebo AI chatbota.

- **12 otázek** (u aplikací s AI ještě 3), zabere to 5 až 10 minut.
- **Semafor** na konci: zelená, oranžová, nebo červená, a co udělat dál.
- **PDF pro vedení školy** s odpověďmi, doporučeními a citacemi předpisů.
- **Proč se ptáme:** u každé otázky je krátké vysvětlení a odkaz na konkrétní ustanovení (GDPR, školský zákon, občanský zákoník, AI Act a další) v e-Sbírce nebo na EUR-Lexu.

> Checklist je bezplatná orientační pomůcka, ne právní poradenství ani oficiální nástroj MŠMT. Výsledek nenahrazuje schválení vedením školy ani posouzení pověřencem pro ochranu osobních údajů. Plné znění upozornění je v patičce webu a v [`src/legal.ts`](src/legal.ts).

## Odpovědi se nikam neodesílají

- Odpovědi zůstávají jen v otevřené kartě prohlížeče (`sessionStorage`). Po zavření karty zmizí.
- Žádné cookies, analytika ani zdroje z cizích serverů.
- Hlídá to technicky hlavička Content-Security-Policy ([`public/_headers`](public/_headers)), pravidla lintu a testy v prohlížeči.

## Inspirace

Checklist vychází z [app checkeru](https://web.archive.org/web/20250319054253/https://aanpakibp.kennisnet.nl/appchecker/) (archivní kopie, původní stránka už neběží) nizozemské nadace [Kennisnet](https://www.kennisnet.nl/), která školám pomáhá s ICT. Dnes Kennisnet nabízí spíš nástroje pro vedení a správce ICT, například [Applicatielandschap in kaart](https://www.kennisnet.nl/tools/applicatielandschap-in-kaart/) (evidence aplikací školy) a referenční architekturu [FORA](https://fora.wikixl.nl/index.php/Hoofdpagina). Kennisnet se na tomto projektu nepodílí. Oproti němu má checklist víc otázek (věk, kontakt s cizími lidmi, fotky, školní dokumentace, AI), celkový verdikt a konkrétní citace českých a unijních předpisů. Podrobné srovnání je na webu.

## Jak přispět

- **Chyba, nejasný text nebo návrh otázky:** založte [issue](https://github.com/kral/czech-schools-application-checklist/issues).
- **Připomínka k právním textům:** issue s odkazem na ustanovení, kterého se týká.
- **Bezpečnostní chyba:** neveřejně, viz [SECURITY.md](SECURITY.md).
- **Kontakt na autora:** [formulář](https://forms.gle/EQU6UAifCUvpZb1q8).

Texty otázek, doporučení a vysvětlení jsou v [`src/data/questions.ts`](src/data/questions.ts), seznam předpisů v [`src/data/acts.ts`](src/data/acts.ts).

## Vývoj

```sh
npm ci
npm run dev     # vývojový server
npm run check   # formát, lint, typy, testy se 100% pokrytím, build (totéž běží v CI)
npm run e2e     # testy v prohlížeči: soukromí, průchod checklistem, přístupnost
```

Pravidla vývoje jsou v [CLAUDE.md](CLAUDE.md). Hlavní z nich:

- Každá otázka musí citovat konkrétní ustanovení.
- Při změně právních textů se aktualizuje `LEGAL_AS_OF` v [`src/config.ts`](src/config.ts) a [CHANGELOG.md](CHANGELOG.md).
- Pravidla lintu, typů a ochrany soukromí se nezmírňují.

Web běží na Cloudflare (Workers se statickými soubory, napojeno na větev `main`): build `npm run build`, výstup `dist`, hlavičky z `public/_headers`. Cloudflare má smlouvu o zpracování osobních údajů ([DPA](https://www.cloudflare.com/cloudflare-customer-dpa/)) i pro bezplatný účet.

## Autor a licence

[Jiří Král](https://www.linkedin.com/in/1jirikral)

- **Kód:** MIT ([LICENSE](LICENSE)).
- **Texty checklistu:** CC BY 4.0 ([LICENSE-CONTENT.md](LICENSE-CONTENT.md)).
- **Knihovny a písma:** licence jsou v [`public/licenses.txt`](public/licenses.txt).

Právní stav k 2. 12. 2026. Texty se revidují aspoň jednou ročně a před 2. 12. 2027, kdy začnou platit povinnosti pro vysoce rizikové systémy AI.
