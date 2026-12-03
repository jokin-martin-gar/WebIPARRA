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

/** Horas con un decimal como máximo: "2,5" (es/eu) o "2.5" (en); "4" si es entero. */
export function hrs(n: number, lang: Lang) {
  const r = Math.round(n * 10) / 10;
  const s = Number.isInteger(r) ? String(r) : r.toFixed(1);
  return lang === "en" ? s : s.replace(".", ",");
}

export function eur(n: number, lang: Lang) {
  return lang === "en" ? `€${num(n, lang)}` : `${num(n, lang)} €`;
}

export function rateUnit() {
  return "€/h";
}

export function rate(n: number, lang: Lang) {
  return lang === "en" ? `€${n}/h` : `${n} €/h`;
}
