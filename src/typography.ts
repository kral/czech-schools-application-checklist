import type { Question } from "./model.ts";

const NBSP = " ";

/** Jednopísmenné předložky a spojky nesmějí zůstat na konci řádku. */
const SINGLE_LETTER = /(?<=^|[\s(„])([aikosuvz]) (?=\S)/giu;
/** Zkratky, které patří k následujícímu číslu nebo slovu: „§ 7“, „čl. 8“, „č. 110/2019“. */
const ABBREVIATION = /(?<!\p{L})(§|čl\.|odst\.|písm\.|č\.|např\.|tj\.|tzv\.) (?=\S)/giu;
/** Číslo a jednotka nebo zkratka za ním: „110/2019 Sb.“, „15 let“, „50 %“. */
const NUMBER_UNIT = /(\d) (?=Sb\.|let|rok|měsíc|dn|%|Kč)/gu;
/** Řadové číslovky a data: „2. 12. 2026“. */
const ORDINAL = /(\d\.) (?=\d)/gu;

/**
 * Česká typografie pro texty na obrazovce i v PDF: nezlomitelné mezery, uvozovky „ “,
 * pomlčka – a trojtečka …. Smysl textu nemění a opakované použití už nic nezmění.
 */
export function cz(text: string): string {
  return text
    .replaceAll("...", "…")
    .replaceAll(/"([^"]+)"/gu, "„$1“")
    .replaceAll(/\s[-–]\s/gu, `${NBSP}– `)
    .replaceAll(SINGLE_LETTER, `$1${NBSP}`)
    .replaceAll(ABBREVIATION, `$1${NBSP}`)
    .replaceAll(NUMBER_UNIT, `$1${NBSP}`)
    .replaceAll(ORDINAL, `$1${NBSP}`);
}

/** Otázka se všemi texty upravenými přes `cz`. Identifikátory a odkazy zůstávají. */
export function czQuestion(question: Question): Question {
  return {
    ...question,
    text: cz(question.text),
    ...(question.hint === undefined ? {} : { hint: cz(question.hint) }),
    options: question.options.map((option) => ({
      ...option,
      label: cz(option.label),
      advice: cz(option.advice),
      ...(option.printAdvice === undefined ? {} : { printAdvice: cz(option.printAdvice) }),
    })),
    explanation: question.explanation.map((paragraph) => cz(paragraph)),
    refs: question.refs.map((reference) => ({
      ...reference,
      act: cz(reference.act),
      provision: cz(reference.provision),
    })),
  };
}
