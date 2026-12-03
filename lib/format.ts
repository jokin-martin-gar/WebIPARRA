import type { Lang } from "./i18n";

/**
 * Formato de números a mano: Intl en es-ES no agrupa los números de 4 cifras
 * ("4784"), y en la web queremos "4.784 €" siempre.
 */
export function num(n: number, lang: Lang) {
  const sep = lang === "en" ? "," : ".";
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, sep);
}

export function eur(n: number, lang: Lang) {
  return lang === "en" ? `€${num(n, lang)}` : `${num(n, lang)} €`;
}

export function rate(n: number, lang: Lang) {
  return lang === "en" ? `€${n}/h` : `${n} €/h`;
}
