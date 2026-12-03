import { es, type Messages } from "@/messages/es";
import { eu } from "@/messages/eu";
import { en } from "@/messages/en";

export const langs = ["es", "eu", "en"] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = "es";

const dictionaries: Record<Lang, Messages> = { es, eu, en };
export const getMessages = (lang: Lang) => dictionaries[lang];

/** Ruta base de cada idioma: "/" para castellano, "/eu/" y "/en/" para los demás. */
export const home = (lang: Lang) => (lang === "es" ? "/" : `/${lang}/`);
export const path = (lang: Lang, slug: string) => `${home(lang)}${slug.replace(/^\//, "")}${slug && !slug.endsWith("/") ? "/" : ""}`;

export const htmlLang: Record<Lang, string> = { es: "es-ES", eu: "eu-ES", en: "en" };
export const ogLocale: Record<Lang, string> = { es: "es_ES", eu: "eu_ES", en: "en_GB" };
export const isLang = (x: string): x is Lang => (langs as readonly string[]).includes(x);
