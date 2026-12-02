# Pravidla vývoje

- Před každým commitem musí projít `npm run check` (formát, lint, typy, testy se 100% pokrytím, build). Stejné kontroly běží v CI.
- Pravidla oxlintu, volby TypeScriptu ani prahy pokrytí se nezmírňují. Komentáře `oxlint-disable`, `@ts-ignore` a `@ts-expect-error` se nepoužívají.
- Komponenty mají jen pojmenované exporty a explicitní návratový typ `ReactElement`.
- Texty pro učitele jsou česky, krátké a bez právnického žargonu. Každá otázka musí citovat konkrétní ustanovení předpisu s odkazem na e-Sbírku nebo EUR-Lex.
- Při změně právních textů aktualizujte `LEGAL_AS_OF` v `src/config.ts`.
- Soukromí: aplikace ukládá jen do `sessionStorage` přes `src/session.ts` (žádné `localStorage`, cookies, IndexedDB) a nic neodesílá (žádné `fetch`, analytika, zdroje z cizích domén). Hlídá to oxlint a CSP v `public/_headers` (Cloudflare Pages); ty se nezmírňují. Hlavičky se mění jen v `src/privacy.ts` a `public/_headers` současně.
