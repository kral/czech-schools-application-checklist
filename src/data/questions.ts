import type { AnswerOption, LegalRef, Question } from "../model.ts";
import { czQuestion } from "../typography.ts";
import { ACTS, type ActKey } from "./acts.ts";

function ref(act: ActKey, provision: string): LegalRef {
  return { act: ACTS[act].name, provision, url: ACTS[act].url };
}

const ASK_LEADERSHIP =
  "Než aplikaci použijete, poraďte se s vedením školy nebo s pověřencem pro ochranu osobních údajů.";

/** „Nevím“ je vždy „Ověřit“: nevědomost nesmí vést k zelené ani k tipování „Ne“. */
function unknown(advice: string = ASK_LEADERSHIP): AnswerOption {
  return { id: "unknown", label: "Nevím", level: "warn", advice };
}

const OK = "V pořádku.";

const AI_FOLLOW_UP = { questionId: "ai", optionIds: ["yes", "unknown"] } as const;

const QUESTION_TEXTS: readonly Question[] = [
  {
    id: "approval",
    text: "Schválilo vedení školy tuto aplikaci pro práci se žáky?",
    hint: "Například je na školním seznamu schválených aplikací. Samotná zakoupená licence nestačí.",
    options: [
      {
        id: "yes",
        label: "Ano, je schválená",
        level: "ok",
        advice: "V pořádku. Ověřte, že schválení platí i pro váš ročník a způsob použití.",
      },
      {
        id: "self",
        label: "Ne, zaregistroval(a) jsem se sám/sama",
        level: "warn",
        advice:
          "Požádejte vedení o schválení. Za data žáků odpovídá škola a s dodavatelem musí mít smlouvu o zpracování.",
      },
      unknown(),
    ],
    explanation: [
      "Za osobní údaje žáků odpovídá škola jako správce, ne jednotlivý učitel. Dodavatel aplikace má být v roli zpracovatele a škola s ním musí mít smlouvu o zpracování osobních údajů.",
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
        label: "Školním účtem, nebo účty žákům zakládá škola",
        level: "ok",
        advice: "V pořádku. Škola účty spravuje a může je zrušit.",
      },
      {
        id: "none",
        label: "Nepřihlašují se vůbec",
        level: "ok",
        advice: "V pořádku. Bez účtu aplikace o žácích obvykle ví nejméně.",
      },
      {
        id: "private",
        label: "Vlastním e-mailem nebo soukromým účtem (Google, Apple, Facebook…)",
        level: "warn",
        advice:
          "Zkuste přihlášení přes školní účet. Soukromé účty škola nespravuje a data žáků se pak propojují s jejich soukromým profilem.",
      },
      unknown(),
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
        label: "Také fotku, datum narození, adresu nebo telefon",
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
      unknown("Projděte registraci nebo nastavení aplikace a zjistěte, na co se ptá."),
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
    text: "Splňují všichni žáci věkové podmínky aplikace?",
    hint: "Hledejte v podmínkách použití minimální věk („13+“, „16 let“) a také, zda do 18 let vyžadují souhlas rodičů.",
    options: [
      { id: "yes", label: "Ano", level: "ok", advice: OK },
      {
        id: "no",
        label: "Ne",
        level: "stop",
        advice:
          "S mladšími žáky aplikaci nepoužívejte, pokud nemá školní verzi, ve které věkový limit neplatí.",
      },
      unknown("Najděte věkové podmínky v podmínkách aplikace, než ji žákům zadáte."),
    ],
    explanation: [
      "Mnoho aplikací pro veřejnost zakazuje používání dětem do 13 nebo 16 let, jiné do 18 let vyžadují souhlas rodičů. Když je žáci použijí na pokyn školy, porušují podmínky služby a odpovědnost může nést škola.",
      "V Česku může dítě samo souhlasit se zpracováním údajů online službou až od 15 let. Když aplikaci zadává škola, souhlas žáka obvykle nestačí a není ani vhodným důvodem zpracování, proto ji má schválit vedení.",
    ],
    refs: [ref("gdpr", "čl. 8"), ref("zou", "§ 7"), ref("obcanskyZakonik", "§ 31")],
  },
  {
    id: "ads",
    text: "Zobrazuje aplikace žákům reklamu nebo nabídky placeného obsahu?",
    options: [
      { id: "no", label: "Ne", level: "ok", advice: OK },
      {
        id: "yes",
        label: "Ano",
        level: "warn",
        advice:
          "Hledejte verzi bez reklam (školní licence) nebo jinou aplikaci. Reklama často znamená sledování a profilování žáků.",
      },
      unknown("Vyzkoušejte aplikaci nejdřív sami pod žákovským účtem."),
    ],
    explanation: [
      "Reklama v aplikaci obvykle znamená, že dodavatel sbírá údaje o chování uživatelů a vytváří z nich profily. Děti si podle GDPR zaslouží zvláštní ochranu, hlavně u marketingu a profilování.",
      "Škola smí údaje žáků použít jen pro vzdělávání, ne pro jiné účely dodavatele.",
    ],
    refs: [ref("gdpr", "čl. 5 odst. 1 písm. b)"), ref("gdpr", "recitál 38")],
  },
  {
    id: "contact",
    text: "Mohou žáci v aplikaci komunikovat s lidmi mimo třídu nebo školu?",
    hint: "Chat, komentáře, veřejné profily nebo sdílení obsahu s kýmkoli.",
    options: [
      { id: "no", label: "Ne, jen se mnou a se spolužáky", level: "ok", advice: OK },
      {
        id: "limit",
        label: "Ano, ale umím to vypnout nebo omezit na třídu",
        level: "warn",
        advice: "Funkci vypněte nebo omezte dřív, než aplikaci žákům zadáte.",
      },
      {
        id: "yes",
        label: "Ano a vypnout to nejde",
        level: "stop",
        advice: "Aplikaci se žáky nepoužívejte. Hrozí kontakt s cizími lidmi a kyberšikana.",
      },
      unknown("Ověřte si nastavení soukromí, než aplikaci žákům zadáte."),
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
      { id: "no", label: "Ne", level: "ok", advice: OK },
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
      unknown("Nainstalujte si aplikaci a podívejte se, o jaká oprávnění žádá."),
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
      { id: "no", label: "Ne", level: "ok", advice: OK },
      {
        id: "yes",
        label: "Ano",
        level: "warn",
        advice:
          "Ověřte u vedení, že škola má pro nahrávky žáků v této aplikaci souhlas rodičů nebo jiný právní důvod. Nahrávky nesdílejte mimo třídu a po skončení práce je smažte.",
      },
    ],
    explanation: [
      "Pořídit a šířit podobu, hlas nebo záznam ze soukromí člověka lze jen s jeho svolením, u dětí se svolením zákonného zástupce. Fotka nebo nahrávka žáka je zároveň osobní údaj, takže škola potřebuje i důvod zpracování podle GDPR.",
    ],
    refs: [ref("obcanskyZakonik", "§ 84 až 86"), ref("gdpr", "čl. 6 odst. 1")],
  },
  {
    id: "records",
    text: "Budete v aplikaci vést známky, docházku, omluvenky nebo jiné školní záznamy?",
    hint: "Body v kvízu nebo procvičování se nepočítají.",
    options: [
      { id: "no", label: "Ne", level: "ok", advice: OK },
      {
        id: "yes",
        label: "Ano",
        level: "warn",
        advice:
          "Známky a školní záznamy patří do školního informačního systému. Aplikace třetí strany nesmí být jejich jediným úložištěm.",
      },
    ],
    explanation: [
      "Klasifikaci, třídní knihu a další dokumentaci musí škola vést a uchovávat předepsaným způsobem. Když aplikace skončí nebo zruší účet, záznamy by se ztratily.",
    ],
    refs: [ref("skolskyZakon", "§ 28 odst. 1"), ref("archivnictvi", "§ 63 a násl.")],
  },
  {
    id: "parents",
    text: "Vědí rodiče (u zletilých žáků žáci sami), kterou aplikaci používáte a k čemu?",
    options: [
      { id: "yes", label: "Ano", level: "ok", advice: OK },
      {
        id: "no",
        label: "Ne",
        level: "warn",
        advice:
          "Informujte rodiče: název aplikace, k čemu slouží, jaké údaje zpracovává a na koho se obrátit s dotazy.",
      },
      unknown("Zeptejte se vedení, zda škola rodiče o aplikaci informovala."),
    ],
    explanation: [
      "Rodiče mají právo vědět, kdo a proč zpracovává údaje jejich dětí. Informace musí být srozumitelné, a když jsou určené dětem, musí jim děti rozumět.",
    ],
    refs: [ref("gdpr", "čl. 12 odst. 1"), ref("gdpr", "čl. 13")],
  },
  {
    id: "ai",
    text: "Používá aplikace umělou inteligenci?",
    hint: "Chatbot, generování textu nebo obrázků, automatické hodnocení, doporučování.",
    options: [
      { id: "no", label: "Ne", level: "ok", advice: OK },
      {
        id: "yes",
        label: "Ano",
        level: "ok",
        advice: "Odpovězte prosím ještě na doplňující otázky k AI.",
      },
      unknown(
        "Podívejte se na web aplikace nebo se zeptejte ICT koordinátora. AI funkce dnes má většina aplikací. Odpovězte i na doplňující otázky k AI.",
      ),
    ],
    explanation: [
      "Na AI nástroje platí stejná pravidla jako na jiné aplikace a navíc nařízení o umělé inteligenci (AI Act). Škola má učitele v práci s AI podporovat, například školením.",
    ],
    refs: [ref("aiAct", "čl. 4"), ref("aiOmnibus", "čl. 1 (nové znění čl. 4)")],
  },
  {
    id: "aiEmotion",
    text: "Sleduje aplikace náladu, pozornost nebo emoce žáků (například kamerou)?",
    showIf: AI_FOLLOW_UP,
    options: [
      { id: "no", label: "Ne", level: "ok", advice: OK },
      {
        id: "yes",
        label: "Ano",
        level: "stop",
        advice: "Nepoužívejte. Rozpoznávání emocí ve školách AI Act zakazuje.",
      },
      unknown(
        "Zjistěte to dřív, než aplikaci použijete. Sledování emocí žáků je ve školách zakázané.",
      ),
    ],
    explanation: [
      "Systémy AI, které odvozují emoce lidí ve vzdělávacích institucích, jsou od 2. 2. 2025 zakázané (s výjimkou zdravotních a bezpečnostních důvodů).",
    ],
    refs: [ref("aiAct", "čl. 5 odst. 1 písm. f)")],
  },
  {
    id: "aiAssessment",
    text: "Hodnotí AI žáky nebo jejich práci, nebo hlídá podvádění při testech?",
    hint: "Automatické vyhodnocení kvízu s pevnými odpověďmi se nepočítá.",
    showIf: AI_FOLLOW_UP,
    options: [
      { id: "no", label: "Ne", level: "ok", advice: OK },
      {
        id: "yes",
        label: "Ano",
        level: "warn",
        advice:
          "Výsledek AI vždy zkontrolujte a o hodnocení rozhodujte sami. Poraďte se s vedením, může jít o vysoce rizikové použití AI.",
      },
      unknown(),
    ],
    explanation: [
      "O hodnocení žáka rozhoduje učitel. Rozhodnutí s právními účinky nesmí vznikat jen automaticky, to platí podle GDPR už dnes.",
      "AI pro hodnocení výsledků učení, určení úrovně vzdělávání nebo hlídání podvádění při testech může patřit mezi vysoce rizikové systémy. Povinnosti škol, které takovou AI používají (lidský dohled, používání podle návodu), platí od 2. 12. 2027.",
    ],
    refs: [
      ref("gdpr", "čl. 22"),
      ref("aiAct", "příloha III bod 3"),
      ref("aiAct", "čl. 26"),
      ref("aiOmnibus", "odklad povinností pro přílohu III"),
      ref("skolskyZakon", "§ 51 a 52 (ZŠ), § 69 (SŠ)"),
    ],
  },
  {
    id: "aiPersonal",
    text: "Budou žáci do AI vkládat osobní údaje (své nebo spolužáků)?",
    hint: "Jména, fotky, známky, popis rodinné situace…",
    showIf: AI_FOLLOW_UP,
    options: [
      { id: "no", label: "Ne", level: "ok", advice: "V pořádku. Připomeňte to žákům i při práci." },
      {
        id: "yes",
        label: "Ano, nebo to nelze vyloučit",
        level: "warn",
        advice:
          "Vysvětlete žákům, co do AI nepatří. Ověřte s vedením, že dodavatel vstupy nepoužívá k trénování.",
      },
      unknown("Počítejte s tím, že to vyloučit nelze, a vysvětlete žákům, co do AI nepatří."),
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
