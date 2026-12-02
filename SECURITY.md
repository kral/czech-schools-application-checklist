# Bezpečnost

## Podporované verze

Podporovaná je jen aktuální verze na větvi `main`, která je nasazená na webu. Starší verze se neopravují.

## Jak nahlásit zranitelnost

Zranitelnost prosím nehlaste ve veřejném issue. Použijte soukromé hlášení na GitHubu: záložka **Security → Report a vulnerability** v tomto repozitáři. Pokud to nejde, napište přes [kontaktní formulář](https://forms.gle/EQU6UAifCUvpZb1q8) a uveďte jen to, že máte bezpečnostní hlášení; podrobnosti si domluvíme.

Projekt je dobrovolný a nemá garantované reakční lhůty. Hlášení se snažím potvrdit do 14 dnů a dát vědět, jestli a kdy se chyba opraví.

## Co je v rozsahu

- Únik odpovědí z prohlížeče (aplikace nesmí nic odesílat ani ukládat mimo `sessionStorage`).
- Obejití nebo oslabení bezpečnostních hlaviček (CSP a další v `public/_headers`).
- Vložení cizího kódu nebo obsahu do stránky či do PDF.

Mimo rozsah jsou chyby v obsahu checklistu a výkladu předpisů. Ty prosím hlaste jako běžné issue.
