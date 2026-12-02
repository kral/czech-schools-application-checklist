/** Ujištění o soukromí. Každé tvrzení je vynucené technicky (CSP, lint), viz README. */
export const PRIVACY_TITLE = "Nic se neodesílá";

export const PRIVACY_POINTS: readonly string[] = [
  "Odpovědi se nikam neodesílají. Drží si je jen tato karta prohlížeče, takže přežijí obnovení stránky. Po zavření karty je prohlížeč zahodí; když zavřenou kartu obnovíte, mohou se vrátit. Na sdíleném počítači proto po dokončení klikněte na „Začít znovu“.",
  "Stránka nepoužívá cookies, analytiku ani sledování a nenačítá nic z cizích serverů.",
  "PDF vzniká přímo ve vašem prohlížeči a ukládáte si ho sami, kam chcete.",
  "Checklist se neptá na údaje o žácích ani na vaše jméno.",
];

export const HOSTING_NOTE =
  "Web běží na hostingu Vercel. Ten jako každý webový server může zaznamenat technické údaje o návštěvě, například IP adresu a čas. Vaše odpovědi k němu nikdy neodcházejí.";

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
