import type { AnswerOption, LegalRef, Question } from "../model.ts";
import { czQuestion } from "../typography.ts";
import { ACTS, type ActKey } from "./acts.ts";

function ref(act: ActKey, provision: string): LegalRef {
  return { act: ACTS[act].name, provision, url: ACTS[act].url };
}

const ASK_LEADERSHIP =
  "Zjistěte to u vedení školy nebo u pověřence pro ochranu osobních údajů, než aplikaci použijete.";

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
      unknown("Zeptejte se vedení školy, zda je aplikace schválená a pro jaké použití."),
    ],
    explanation: [
      "Za údaje žáků odpovídá škola. Učitel s nimi pracuje podle jejích pokynů. Když aplikaci zavede bez vědomí školy, může nést odpovědnost i on sám. Dodavatel aplikace pracuje s údaji za školu, a proto s ním škola musí mít smlouvu o zpracování osobních údajů.",
      "Obchodní podmínky, které odkliknete při registraci, takovou smlouvu nenahrazují. Proto je dobré, aby aplikace měla školní nebo vzdělávací verzi a schválil ji ředitel.",
    ],
    refs: [
      ref("gdpr", "čl. 24"),
      ref("gdpr", "čl. 28 odst. 1 a 3"),
      ref("gdpr", "čl. 29"),
      ref("gdpr", "čl. 30"),
    ],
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
        label: "Žák si zakládá účet sám, například svým e-mailem nebo účtem Google či Apple",
        level: "warn",
        advice:
          "Zkuste přihlášení přes školní účet. Soukromé účty škola nespravuje a data žáků se pak propojují s jejich soukromým profilem.",
      },
      unknown("Zjistěte, zda si žáci zakládají účty sami, nebo je zakládá škola."),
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
          "Údaje o zdraví nebo o speciálních vzdělávacích potřebách, rozpoznávání obličeje či otisku prstu, případně jiné citlivé údaje (například náboženství nebo etnický původ)",
        level: "stop",
        advice:
          "Takovou aplikaci nepoužívejte, dokud pověřenec nepotvrdí, že škola má právní základ a že posoudila, zda je nutné posouzení vlivu (DPIA). Jde zpravidla o zvlášť chráněné údaje.",
      },
      unknown("Projděte registraci nebo nastavení aplikace a zjistěte, na co se ptá."),
    ],
    explanation: [
      "Škola smí používat jen údaje, které pro daný účel opravdu potřebuje. Do aplikací nevkládejte z matriky víc, než je nutné.",
      "Údaje o zdraví a biometrické údaje, podle kterých se dá člověk rozpoznat (například obličej nebo otisk prstu), jsou citlivé. Citlivé jsou často i údaje o speciálních vzdělávacích potřebách, protože vypovídají o zdraví žáka. Citlivé údaje se smějí používat jen ve výjimečných případech, které GDPR vyjmenovává.",
    ],
    refs: [
      ref("gdpr", "čl. 5 odst. 1 písm. c)"),
      ref("gdpr", "čl. 4 body 14 a 15"),
      ref("gdpr", "čl. 9 odst. 1 a 2"),
      ref("gdpr", "čl. 35 odst. 1 a odst. 3 písm. b)"),
      ref("skolskyZakon", "§ 28"),
    ],
  },
  {
    id: "age",
    text: "Splňují všichni žáci minimální věk, který aplikace uvádí v podmínkách?",
    hint: "V podmínkách použití (anglicky Terms of Service) hledejte slova „age“, „13“, „16“ nebo „children“.",
    options: [
      { id: "yes", label: "Ano", level: "ok", advice: OK },
      {
        id: "no",
        label: "Ne",
        level: "stop",
        advice:
          "S mladšími žáky aplikaci nepoužívejte, pokud nemá školní verzi, ve které věkový limit neplatí. Zeptejte se vedení nebo ICT koordinátora.",
      },
      unknown("Najděte věkový limit v podmínkách aplikace, nebo se zeptejte ICT koordinátora."),
    ],
    explanation: [
      "Mnoho aplikací pro veřejnost zakazuje používání dětem do 13 nebo 16 let. Když je žáci použijí na pokyn školy, porušují podmínky služby a odpovědnost může nést škola.",
      "Dítě může samo uzavírat jen takové dohody, které odpovídají jeho věku a vyspělosti. Mladší žáci proto často nemohou podmínky služby sami platně přijmout.",
    ],
    refs: [ref("obcanskyZakonik", "§ 31"), ref("gdpr", "čl. 8 odst. 1")],
  },
  {
    id: "parentalConsent",
    text: "Vyžaduje aplikace u žáků do 18 let souhlas rodičů (zákonných zástupců)?",
    hint: "Také v podmínkách použití, často pod slovy „parental consent“ nebo „under 18“.",
    options: [
      { id: "no", label: "Ne", level: "ok", advice: OK },
      {
        id: "yesHave",
        label: "Ano a škola souhlas rodičů má",
        level: "ok",
        advice: "V pořádku. Souhlas se zpracováním údajů musí jít kdykoli odvolat.",
      },
      {
        id: "yesMissing",
        label: "Ano a souhlas rodičů škola nemá",
        level: "warn",
        advice:
          "Aplikaci zatím nezadávejte. Souhlas rodičů zajistí vedení školy; žák, jehož rodiče nesouhlasí, potřebuje rovnocennou náhradu.",
      },
      unknown("Najděte to v podmínkách aplikace, nebo se zeptejte vedení školy."),
    ],
    explanation: [
      "Pokud aplikace souhlas rodičů vyžaduje, je potřeba za každého žáka. Zajišťuje ho škola, ne učitel sám, proto to řeší vedení. Samotný souhlas žáka nestačí. V Česku může dítě se zpracováním svých údajů online službou souhlasit samo až od 15 let. A když aplikaci zadává škola, neměla by se na souhlas žáka spoléhat ani u starších žáků.",
      "Pokud škola o souhlas žádá, musí být dobrovolný, dá se kdykoli odvolat a žák bez něj nesmí být znevýhodněn.",
    ],
    refs: [ref("zou", "§ 7"), ref("gdpr", "čl. 7 odst. 3 a 4"), ref("gdpr", "čl. 8")],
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
      "Údaje žáků z aplikace se smějí použít jen k účelu, pro který je škola zpracovává, ne pro vlastní účely dodavatele.",
    ],
    refs: [ref("gdpr", "čl. 5 odst. 1 písm. b)"), ref("gdpr", "bod odůvodnění 38")],
  },
  {
    id: "contact",
    text: "Mohou žáci v aplikaci komunikovat s lidmi mimo třídu nebo školu?",
    hint: "Chat, komentáře, veřejné profily žáků nebo zveřejňování jejich prací. Sdílení vašich materiálů se nepočítá.",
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
      "Škola zajišťuje bezpečnost žáků a má vytvářet podmínky pro předcházení rizikovému chování. K němu patří i kyberšikana a nebezpečný kontakt s cizími lidmi (grooming).",
      "Výchozí nastavení aplikace má být co nejpřísnější: profily žáků neveřejné, sdílení jen v rámci třídy nebo školy.",
    ],
    refs: [
      ref("skolskyZakon", "§ 29 odst. 1 a 2"),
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
          "Ověřte u vedení, že škola má pro nahrávky žáků v této aplikaci souhlas rodičů (zákonných zástupců) nebo jiný právní důvod. Nahrávky nesdílejte mimo třídu a po skončení práce je smažte.",
      },
      unknown("Zeptejte se vedení, zda škola má pro nahrávky žáků souhlas rodičů."),
    ],
    explanation: [
      "Fotit, natáčet nebo nahrávat člověka a záznam šířit lze až na výjimky stanovené zákonem jen s jeho svolením. Za dítě ho obvykle dávají rodiče. Chráněný je i hlas.",
      "Fotka nebo nahrávka žáka je zároveň osobní údaj, takže škola k ní potřebuje i důvod podle GDPR.",
    ],
    refs: [
      ref("obcanskyZakonik", "§ 81"),
      ref("obcanskyZakonik", "§ 84 až 90"),
      ref("gdpr", "čl. 6 odst. 1"),
    ],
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
          "Známky a školní záznamy patří do informačního systému, který k tomu škola určila. Jiná aplikace nemá být jejich jediným úložištěm.",
      },
      unknown("Zeptejte se vedení, kde škola vede známky a docházku."),
    ],
    explanation: [
      "Třídní knihu, školní matriku s údaji o výsledcích vzdělávání a další dokumentaci musí škola vést a uchovávat předepsaným způsobem. Když aplikace skončí nebo zruší účet, záznamy by se ztratily.",
    ],
    refs: [
      ref("skolskyZakon", "§ 28 odst. 1 a 2"),
      ref("archivnictvi", "§ 63 odst. 2"),
      ref("archivnictvi", "§ 68"),
    ],
  },
  {
    id: "parents",
    text: "Vědí rodiče (zákonní zástupci), kterou aplikaci používáte a k čemu?",
    options: [
      { id: "yes", label: "Ano", level: "ok", advice: OK },
      {
        id: "no",
        label: "Ne",
        level: "warn",
        advice:
          "Požádejte vedení, ať rodiče informuje: název aplikace, k čemu slouží, jaké údaje zpracovává a na koho se obrátit s dotazy.",
      },
      unknown("Zeptejte se vedení, zda škola rodiče o aplikaci informovala."),
    ],
    explanation: [
      "Rodiče mají právo vědět, kdo a proč zpracovává údaje jejich dětí. Informace musí být srozumitelné, a když jsou určené dětem, musí jim děti rozumět. U zletilých žáků se informují přímo žáci.",
    ],
    refs: [ref("gdpr", "čl. 12 odst. 1"), ref("gdpr", "čl. 13")],
  },
  {
    id: "ai",
    text: "Používá aplikace umělou inteligenci?",
    hint: "Chatbot, generování textu nebo obrázků, automatické hodnocení, doporučování. Při odpovědi „Ano“ nebo „Nevím“ přibudou 3 krátké otázky.",
    options: [
      { id: "no", label: "Ne", level: "ok", advice: OK },
      {
        id: "yes",
        label: "Ano",
        level: "ok",
        followUp: true,
        advice: "Ano, aplikace AI používá. Odpovězte prosím ještě na 3 doplňující otázky níže.",
      },
      {
        ...unknown(
          "Podívejte se na web aplikace nebo se zeptejte ICT koordinátora. AI funkce dnes má mnoho aplikací. Níže přibyly 3 doplňující otázky, odpovězte na ně podle toho, co zjistíte.",
        ),
        printAdvice:
          "Podívejte se na web aplikace nebo se zeptejte ICT koordinátora. AI funkce dnes má mnoho aplikací.",
      },
    ],
    explanation: [
      "AI aplikace často ukládají, co do nich žáci napíšou nebo nahrají, a některé použití AI je ve škole zakázané nebo přísněji regulované. Proto se ptáme na tři další věci.",
      "Na AI platí stejná pravidla jako na jiné aplikace a navíc evropské nařízení o umělé inteligenci (AI Act). Škola má učitele v práci s AI podporovat, například školením.",
    ],
    refs: [ref("aiAct", "čl. 4"), ref("aiOmnibus", "čl. 1 bod 5 (nové znění čl. 4)")],
  },
  {
    id: "aiEmotion",
    text: "Odvozuje aplikace náladu nebo emoce žáků z jejich obličeje, hlasu nebo pohybu (například kamerou)?",
    showIf: AI_FOLLOW_UP,
    options: [
      { id: "no", label: "Ne", level: "ok", advice: OK },
      {
        id: "yes",
        label: "Ano",
        level: "stop",
        advice:
          "Nepoužívejte. Odvozování emocí žáků pomocí AI je ve školách zakázané; výjimka platí jen pro systémy určené z lékařských nebo bezpečnostních důvodů a posouzení pověřencem zákaz neobchází.",
      },
      unknown(
        "Zjistěte to dřív, než aplikaci použijete. Odvozování emocí žáků pomocí AI je ve školách až na výjimky z lékařských nebo bezpečnostních důvodů zakázané.",
      ),
    ],
    explanation: [
      "Uvádět na trh a používat systémy AI, které odvozují emoce lidí ve vzdělávacích institucích, je od 2. 2. 2025 zakázané. Výjimkou jsou systémy určené k použití z lékařských nebo bezpečnostních důvodů.",
      "Zákaz míří na odvozování emocí z biometrických údajů (obličej, hlas, pohyby). Když si žák náladu sám zvolí (například smajlíkem), nejde o odvozování emocí.",
    ],
    refs: [ref("aiAct", "čl. 5 odst. 1 písm. f)"), ref("aiAct", "čl. 3 bod 39")],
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
      unknown("Zjistěte v podmínkách nebo na webu aplikace, zda AI hodnotí práci žáků."),
    ],
    explanation: [
      "Žáka hodnotí vyučující podle pravidel školního řádu. Důležitá rozhodnutí o žákovi nesmí podle GDPR až na výjimky dělat jen počítač bez člověka. To platí už dnes.",
      "AI, která hodnotí výsledky učení, zařazuje žáky podle úrovně nebo hlídá podvádění při testech, může patřit mezi vysoce rizikové systémy. Škola, která ji používá, bude od 2. 12. 2027 muset zajistit dohled člověka a používat ji podle návodu dodavatele. Pro systémy uvedené na trh dříve platí přechodná pravidla.",
    ],
    refs: [
      ref("gdpr", "čl. 22"),
      ref("aiAct", "příloha III bod 3"),
      ref("aiAct", "čl. 26"),
      ref("aiOmnibus", "čl. 1 bod 39 (čl. 111 odst. 2)"),
      ref("aiOmnibus", "čl. 1 bod 40 písm. b) (čl. 113 třetí pododstavec písm. c) bod i))"),
      ref("skolskyZakon", "§ 30 odst. 2, § 51 a 52 (ZŠ), § 69 (SŠ)"),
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
