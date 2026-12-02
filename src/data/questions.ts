import type { LegalRef, Question } from "../model.ts";
import { czQuestion } from "../typography.ts";
import { ACTS, type ActKey } from "./acts.ts";

function ref(act: ActKey, provision: string): LegalRef {
  return { act: ACTS[act].name, provision, url: ACTS[act].url };
}

const ASK_LEADERSHIP =
  "Než aplikaci použijete, poraďte se s vedením školy nebo s pověřencem pro ochranu osobních údajů.";

const QUESTION_TEXTS: readonly Question[] = [
  {
    id: "approval",
    text: "Schválilo vedení školy používání této aplikace?",
    hint: "Například je na seznamu schválených aplikací, nebo má škola školní licenci či smlouvu.",
    options: [
      {
        id: "yes",
        label: "Ano, je schválená",
        level: "ok",
        advice: "V pořádku. Škola má k aplikaci smlouvu a ví o ní.",
      },
      {
        id: "self",
        label: "Ne, zaregistroval(a) jsem se sám/sama",
        level: "warn",
        advice:
          "Požádejte vedení o schválení. Za data žáků odpovídá škola a s dodavatelem musí mít smlouvu o zpracování.",
      },
      { id: "unknown", label: "Nevím", level: "warn", advice: ASK_LEADERSHIP },
    ],
    explanation: [
      "Za osobní údaje žáků odpovídá škola jako správce, ne jednotlivý učitel. Dodavatel aplikace je zpracovatel a škola s ním musí mít smlouvu o zpracování osobních údajů.",
      "Obchodní podmínky, které odkliknete při registraci, takovou smlouvu nenahrazují. Proto je dobré, aby aplikace měla školní nebo vzdělávací verzi a schválil ji ředitel.",
    ],
    refs: [ref("gdpr", "čl. 24"), ref("gdpr", "čl. 28 odst. 1 a 3"), ref("gdpr", "čl. 30")],
  },
  {
    id: "login",
    text: "Jak se žáci do aplikace přihlašují?",
    options: [
      {
        id: "school",
        label: "Školním účtem, nebo se nepřihlašují vůbec",
        level: "ok",
        advice: "V pořádku. Škola účty spravuje a může je zrušit.",
      },
      {
        id: "private",
        label: "Vlastním e-mailem nebo soukromým účtem (Google, Apple, Facebook…)",
        level: "warn",
        advice:
          "Zkuste přihlášení přes školní účet. Soukromé účty škola nespravuje a data žáků se pak propojují s jejich soukromým profilem.",
      },
      { id: "unknown", label: "Nevím", level: "warn", advice: ASK_LEADERSHIP },
    ],
    explanation: [
      "Školní účet (například Microsoft 365 nebo Google Workspace for Education) škola zakládá, spravuje a po odchodu žáka ruší. Soukromý účet patří žákovi nebo rodičům a škola nad ním nemá kontrolu.",
      "GDPR vyžaduje přiměřené zabezpečení a ochranu údajů už ve výchozím nastavení.",
    ],
    refs: [ref("gdpr", "čl. 25"), ref("gdpr", "čl. 32 odst. 1")],
  },
  {
    id: "data",
    text: "Jaké údaje o žácích aplikace potřebuje?",
    hint: "Vyberte nejcitlivější údaj, který aplikace chce.",
    options: [
      {
        id: "none",
        label: "Žádné, nebo jen přezdívku či kód",
        level: "ok",
        advice: "Výborně, to je nejbezpečnější varianta.",
      },
      {
        id: "basic",
        label: "Jméno, třídu a školní e-mail",
        level: "ok",
        advice: "V pořádku, pokud aplikace nesbírá nic dalšího.",
      },
      {
        id: "extended",
        label: "Navíc fotku, datum narození, adresu nebo telefon",
        level: "warn",
        advice:
          "Zjistěte, jestli tyto údaje musíte vyplnit. Pokud ano, poraďte se s vedením nebo s pověřencem.",
      },
      {
        id: "sensitive",
        label:
          "Zdravotní údaje, údaje o speciálních vzdělávacích potřebách nebo biometrii (obličej, otisk)",
        level: "stop",
        advice:
          "Takovou aplikaci bez posouzení pověřencem nepoužívejte. Jde o zvlášť chráněné údaje.",
      },
    ],
    explanation: [
      "Škola smí zpracovávat jen údaje, které pro daný účel opravdu potřebuje (minimalizace údajů). Do aplikací se nevkládají údaje ze školní matriky nad nutnou míru.",
      "Zdravotní údaje, údaje o podpůrných opatřeních a biometrie jsou zvláštní kategorie osobních údajů. Jejich zpracování je bez výslovného právního důvodu zakázané.",
    ],
    refs: [
      ref("gdpr", "čl. 5 odst. 1 písm. c)"),
      ref("gdpr", "čl. 9"),
      ref("skolskyZakon", "§ 28"),
    ],
  },
  {
    id: "age",
    text: "Splňují všichni žáci minimální věk, který aplikace uvádí v podmínkách?",
    hint: "Hledejte v podmínkách použití (Terms of Service) údaj jako „13+“ nebo „16 let“.",
    options: [
      { id: "yes", label: "Ano", level: "ok", advice: "V pořádku." },
      {
        id: "no",
        label: "Ne",
        level: "stop",
        advice:
          "S mladšími žáky aplikaci nepoužívejte, pokud nemá školní verzi, ve které věkový limit neplatí.",
      },
      {
        id: "unknown",
        label: "Nevím",
        level: "warn",
        advice: "Najděte věkový limit v podmínkách aplikace, než ji žákům zadáte.",
      },
    ],
    explanation: [
      "Mnoho aplikací pro veřejnost zakazuje používání dětem do 13 nebo 16 let. Když je žáci použijí na pokyn školy, porušují podmínky služby a škola nese odpovědnost.",
      "V Česku může dítě samo souhlasit se zpracováním údajů online službou až od 15 let. Mladší potřebují souhlas zákonného zástupce. Nezletilý také může právně jednat jen přiměřeně svému věku a rozumové vyspělosti.",
    ],
    refs: [ref("gdpr", "čl. 8"), ref("zou", "§ 7"), ref("obcanskyZakonik", "§ 31")],
  },
  {
    id: "ads",
    text: "Zobrazuje aplikace žákům reklamu nebo nabídky placeného obsahu?",
    options: [
      { id: "no", label: "Ne", level: "ok", advice: "V pořádku." },
      {
        id: "yes",
        label: "Ano",
        level: "warn",
        advice:
          "Hledejte verzi bez reklam (školní licence) nebo jinou aplikaci. Reklama často znamená sledování a profilování žáků.",
      },
      {
        id: "unknown",
        label: "Nevím",
        level: "warn",
        advice: "Vyzkoušejte aplikaci nejdřív sami pod žákovským účtem.",
      },
    ],
    explanation: [
      "Reklama v aplikaci obvykle znamená, že dodavatel sbírá údaje o chování uživatelů a vytváří z nich profily. Děti si podle GDPR zaslouží zvláštní ochranu, hlavně u marketingu a profilování.",
      "Škola smí údaje žáků použít jen pro vzdělávání, ne pro jiné účely dodavatele.",
    ],
    refs: [
      ref("gdpr", "čl. 5 odst. 1 písm. b)"),
      ref("gdpr", "recitál 38"),
      ref("gdpr", "čl. 21 a 22"),
    ],
  },
  {
    id: "contact",
    text: "Mohou žáci v aplikaci komunikovat s lidmi mimo třídu nebo školu?",
    hint: "Chat, komentáře, veřejné profily nebo sdílení obsahu s kýmkoli.",
    options: [
      { id: "no", label: "Ne, jen se mnou a se spolužáky", level: "ok", advice: "V pořádku." },
      {
        id: "yes",
        label: "Ano",
        level: "stop",
        advice:
          "Takovou funkci vypněte, nebo aplikaci nepoužívejte. Hrozí kontakt s cizími lidmi a kyberšikana.",
      },
      {
        id: "unknown",
        label: "Nevím",
        level: "warn",
        advice: "Ověřte si nastavení soukromí, než aplikaci žákům zadáte.",
      },
    ],
    explanation: [
      "Škola musí dbát na bezpečnost žáků a předcházet rizikovému chování, včetně kyberšikany a kontaktu s cizími lidmi (grooming).",
      "Výchozí nastavení aplikace má být co nejpřísnější: profily žáků neveřejné, sdílení jen v rámci třídy nebo školy.",
    ],
    refs: [
      ref("skolskyZakon", "§ 29 odst. 1"),
      ref("poradenstvi", "§ 7"),
      ref("gdpr", "čl. 25 odst. 2"),
    ],
  },
  {
    id: "permissions",
    text: "Chce aplikace přístup ke kameře, mikrofonu, poloze nebo kontaktům?",
    options: [
      { id: "no", label: "Ne", level: "ok", advice: "V pořádku." },
      {
        id: "needed",
        label: "Ano, a výuka to potřebuje (třeba nahrávání videa)",
        level: "ok",
        advice: "V pořádku. Povolte jen přístup, který potřebujete, a jen po dobu použití.",
      },
      {
        id: "unneeded",
        label: "Ano, ale nevidím k tomu důvod",
        level: "warn",
        advice: "Přístup nepovolujte. Pokud bez něj aplikace nefunguje, poraďte se s vedením.",
      },
    ],
    explanation: [
      "Aplikace má mít přístup jen k tomu, co pro svou funkci opravdu potřebuje. Poloha nebo kontakty v telefonu prozradí o žákovi a jeho rodině víc, než výuka vyžaduje.",
    ],
    refs: [ref("gdpr", "čl. 5 odst. 1 písm. c)"), ref("gdpr", "čl. 25")],
  },
  {
    id: "media",
    text: "Budou žáci do aplikace nahrávat fotky, videa nebo zvukové nahrávky sebe či spolužáků?",
    options: [
      { id: "no", label: "Ne", level: "ok", advice: "V pořádku." },
      {
        id: "yes",
        label: "Ano",
        level: "warn",
        advice:
          "Ověřte, že škola má od rodičů souhlas s pořizováním a zveřejněním podoby. Nahrávky nesdílejte mimo třídu.",
      },
    ],
    explanation: [
      "Zachytit a šířit podobu nebo hlas člověka lze jen s jeho svolením, u dětí se svolením zákonného zástupce. Fotka nebo video žáka je zároveň osobní údaj.",
    ],
    refs: [ref("obcanskyZakonik", "§ 84 a 85"), ref("gdpr", "čl. 6 odst. 1")],
  },
  {
    id: "records",
    text: "Budete do aplikace ukládat hodnocení, omluvenky nebo jiné úřední dokumenty?",
    options: [
      { id: "no", label: "Ne", level: "ok", advice: "V pořádku." },
      {
        id: "yes",
        label: "Ano",
        level: "warn",
        advice:
          "Hodnocení a dokumenty patří do školního informačního systému. Aplikace třetí strany nesmí být jejich jediným úložištěm.",
      },
    ],
    explanation: [
      "Klasifikaci, omluvenky a rozhodnutí musí škola uchovávat v předepsané dokumentaci a spisové službě. Když aplikace skončí nebo zruší účet, data by se ztratila.",
    ],
    refs: [
      ref("skolskyZakon", "§ 28"),
      ref("dokumentaceSkol", "celá vyhláška"),
      ref("archivnictvi", "§ 63 a násl."),
    ],
  },
  {
    id: "parents",
    text: "Vědí rodiče, kterou aplikaci používáte a k čemu?",
    options: [
      { id: "yes", label: "Ano", level: "ok", advice: "V pořádku." },
      {
        id: "no",
        label: "Ne",
        level: "warn",
        advice:
          "Informujte rodiče: název aplikace, k čemu slouží, jaké údaje zpracovává a na koho se obrátit s dotazy.",
      },
    ],
    explanation: [
      "Rodiče mají právo vědět, kdo a proč zpracovává údaje jejich dětí. Informace musí být srozumitelné, a když jsou určené dětem, musí jim děti rozumět.",
    ],
    refs: [ref("gdpr", "čl. 12 a 13"), ref("skolskyZakon", "§ 21")],
  },
  {
    id: "ai",
    text: "Používá aplikace umělou inteligenci?",
    hint: "Chatbot, generování textu nebo obrázků, automatické hodnocení, doporučování.",
    options: [
      { id: "no", label: "Ne", level: "ok", advice: "V pořádku." },
      {
        id: "yes",
        label: "Ano",
        level: "ok",
        advice: "Odpovězte prosím ještě na doplňující otázky k AI.",
      },
    ],
    explanation: [
      "Na AI nástroje platí stejná pravidla jako na jiné aplikace a navíc nařízení o umělé inteligenci (AI Act). Učitelé, kteří AI ve výuce používají, mají mít přiměřenou AI gramotnost.",
    ],
    refs: [ref("aiAct", "čl. 4")],
  },
  {
    id: "aiEmotion",
    text: "Sleduje aplikace náladu, pozornost nebo emoce žáků (například kamerou)?",
    showIf: { questionId: "ai", optionId: "yes" },
    options: [
      { id: "no", label: "Ne", level: "ok", advice: "V pořádku." },
      {
        id: "yes",
        label: "Ano",
        level: "stop",
        advice: "Nepoužívejte. Rozpoznávání emocí ve školách AI Act zakazuje.",
      },
    ],
    explanation: [
      "Systémy AI, které odvozují emoce lidí ve vzdělávacích institucích, jsou od 2. 2. 2025 zakázané (s výjimkou zdravotních a bezpečnostních důvodů).",
    ],
    refs: [ref("aiAct", "čl. 5 odst. 1 písm. f)")],
  },
  {
    id: "aiAssessment",
    text: "Hodnotí AI žáky nebo jejich práci, nebo hlídá podvádění při testech?",
    showIf: { questionId: "ai", optionId: "yes" },
    options: [
      { id: "no", label: "Ne", level: "ok", advice: "V pořádku." },
      {
        id: "yes",
        label: "Ano",
        level: "warn",
        advice:
          "Výsledek AI vždy zkontrolujte a o hodnocení rozhodujte sami. Poraďte se s vedením, jde o vysoce rizikové použití AI.",
      },
    ],
    explanation: [
      "AI pro hodnocení výsledků učení, určení úrovně vzdělávání nebo hlídání podvádění při testech patří mezi vysoce rizikové systémy. Povinnosti škol, které takovou AI používají (lidský dohled, používání podle návodu), platí od 2. 12. 2027.",
      "O hodnocení žáka rozhoduje učitel. Rozhodnutí s právními účinky nesmí vznikat jen automaticky.",
    ],
    refs: [
      ref("aiAct", "příloha III bod 3"),
      ref("aiAct", "čl. 26"),
      ref("gdpr", "čl. 22"),
      ref("skolskyZakon", "§ 51 a 52"),
    ],
  },
  {
    id: "aiPersonal",
    text: "Budou žáci do AI vkládat osobní údaje (své nebo spolužáků)?",
    hint: "Jména, fotky, známky, popis rodinné situace…",
    showIf: { questionId: "ai", optionId: "yes" },
    options: [
      { id: "no", label: "Ne", level: "ok", advice: "V pořádku. Připomeňte to žákům i při práci." },
      {
        id: "yes",
        label: "Ano, nebo to nelze vyloučit",
        level: "warn",
        advice:
          "Vysvětlete žákům, co do AI nepatří. Ověřte s vedením, že dodavatel vstupy nepoužívá k trénování.",
      },
    ],
    explanation: [
      "Co se vloží do AI, může dodavatel uložit nebo použít k trénování modelu. Škola musí zajistit, aby se údaje nepoužívaly k jiným účelům a byly chráněné.",
    ],
    refs: [ref("gdpr", "čl. 5 odst. 1 písm. b) a f)"), ref("gdpr", "čl. 28 odst. 3 písm. a)")],
  },
];

/** Otázky s českou typografií (nezlomitelné mezery), viz `cz` v `typography.ts`. */
export const QUESTIONS: readonly Question[] = QUESTION_TEXTS.map((question) =>
  czQuestion(question),
);
