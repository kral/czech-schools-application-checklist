/** Ujištění o soukromí. Každé tvrzení je vynucené technicky (CSP, lint), viz README. */
export const PRIVACY_TITLE = "Odpovědi se nikam neodesílají";

export const PRIVACY_POINTS: readonly string[] = [
  "Drží se jen v této kartě prohlížeče a po jejím zavření zmizí. Na sdíleném počítači na konci klikněte na „Začít znovu“.",
  "Stránka nepoužívá cookies, analytiku ani sledování a nenačítá nic z cizích serverů.",
  "PDF vzniká přímo ve vašem prohlížeči a ukládáte si ho sami, kam chcete.",
  "Checklist se neptá na údaje o žácích ani na vaše jméno.",
];

export const HOSTING_NOTE =
  "Web běží na hostingu Vercel. Ten jako každý webový server zaznamenává technické údaje o návštěvě, například IP adresu a čas. Vaše odpovědi k němu nikdy neodcházejí.";

export const DATA_NOTICE_TITLE = "Informace o zpracování osobních údajů";

/** Informace podle čl. 13 GDPR o návštěvě webu. Odpovědi z checklistu se nezpracovávají mimo prohlížeč. */
export const DATA_NOTICE: readonly string[] = [
  "Správcem osobních údajů návštěvníků webu je autor checklistu Jiří Král. Odpovědi z checklistu k němu ani k hostingu neodcházejí.",
  "Hosting Vercel (Vercel Inc., USA) jako zpracovatel zaznamenává při načtení stránky technické údaje, například IP adresu, čas a typ prohlížeče, aby stránku doručil a chránil ji před zneužitím. Právním základem je oprávněný zájem na provozu a zabezpečení webu (čl. 6 odst. 1 písm. f) GDPR). Údaje se mohou předávat do USA na základě rámce EU–USA pro ochranu osobních údajů a uchovávají se jen po dobu nutnou pro provoz podle podmínek Vercelu. Autor je k ničemu jinému nepoužívá.",
  "Pokud autorovi napíšete přes kontaktní formulář, zpracovává vaši zprávu Google (Google Forms) a autor ji použije jen k odpovědi.",
  "Máte právo na přístup k údajům, jejich opravu, výmaz a omezení zpracování a právo vznést námitku. Můžete také podat stížnost u Úřadu pro ochranu osobních údajů (www.uoou.gov.cz).",
];

/**
 * Content Security Policy pro produkci (vercel.json) i `vite preview`. `connect-src 'none'`
 * a `form-action 'none'` znemožní stránce cokoli odeslat.
 */
export const CONTENT_SECURITY_POLICY = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'none'",
  "form-action 'none'",
  "base-uri 'none'",
  "frame-ancestors 'none'",
].join("; ");

export const SECURITY_HEADERS: Readonly<Record<string, string>> = {
  "Content-Security-Policy": CONTENT_SECURITY_POLICY,
  "Referrer-Policy": "no-referrer",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  "X-Content-Type-Options": "nosniff",
};
