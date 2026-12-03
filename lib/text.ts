import { site } from "./site";

const [maider, joaquin] = site.phones;

/** Rellena los marcadores de los textos con los datos de lib/site.ts. */
export function fill(s: string) {
  return s
    .replaceAll("{email}", site.email)
    .replaceAll("{phoneMaider}", maider.display)
    .replaceAll("{phoneJoaquin}", joaquin.display)
    .replaceAll("{phoneOffice}", site.office.display);
}

export const mailto = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

/** IDs de las secciones de la portada (iguales en los tres idiomas). */
export const ids = {
  how: "como-funciona",
  modules: "modulos",
  automations: "automatizaciones",
  pricing: "como-trabajamos",
  grants: "ayudas",
  about: "quienes-somos",
  contact: "contacto",
} as const;

/** Rutas de las páginas legales (iguales en los tres idiomas). */
export const legalSlugs = { notice: "aviso-legal", privacy: "privacidad", cookies: "cookies" } as const;
export type LegalKey = keyof typeof legalSlugs;
