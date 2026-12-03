/**
 * PIEZAS DE IPARRA: diagrama de «Elige solo lo que necesitas», ejemplos de combinación y configurador.
 *
 * - families: las tres familias, con su nombre en los tres idiomas.
 * - pieces: cada pieza, su familia, su nombre en los tres idiomas y la regla que aplica el configurador:
 *     plan  → plan mínimo que necesita (Esencial < Avanzado < Integral)
 *     tier  → nivel de automatización (Estándar, Conectada, Integración)
 *   `configOnly: true` = solo aparece en el configurador, no en el diagrama.
 * - combos: los tres ejemplos de combinación (ids de las piezas resaltadas).
 *
 * Aquí no va ningún precio: el configurador solo dice qué plan y qué nivel encajan.
 */
import type { Lang } from "./i18n";

export type FamilyId = "reports" | "app" | "auto";
export type Plan = "Esencial" | "Avanzado" | "Integral";
export type Tier = "Estándar" | "Conectada" | "Integración";
export const PLANS: Plan[] = ["Esencial", "Avanzado", "Integral"];
export const TIERS: Tier[] = ["Estándar", "Conectada", "Integración"];

type L = Record<Lang, string>;

export const families: { id: FamilyId; name: L }[] = [
  // REVISAR EUSKERA (nativo): nombres en eu
  { id: "reports", name: { es: "Informes con plantilla", eu: "Txantiloidun txostenak", en: "Template reports" } },
  { id: "app", name: { es: "App Iparra", eu: "Iparra aplikazioa", en: "Iparra app" } },
  { id: "auto", name: { es: "Automatizaciones", eu: "Automatizazioak", en: "Automations" } },
];

export type Piece = { id: string; family: FamilyId; name: L; plan?: Plan; tier?: Tier; configOnly?: boolean };

// REVISAR EUSKERA (nativo): nombres de las piezas en eu
export const pieces: Piece[] = [
  { id: "absentismo", family: "reports", plan: "Esencial", name: { es: "Absentismo", eu: "Absentismoa", en: "Absenteeism" } },
  { id: "vacaciones", family: "reports", plan: "Esencial", name: { es: "Vacaciones y ausencias", eu: "Oporrak eta absentziak", en: "Holidays and absences" } },
  { id: "plantilla", family: "reports", plan: "Esencial", name: { es: "Plantilla y contratos", eu: "Langileak eta kontratuak", en: "Workforce and contracts" } },
  { id: "coste", family: "reports", plan: "Esencial", name: { es: "Coste laboral", eu: "Lan-kostua", en: "Labour cost" } },
  { id: "terceros", family: "reports", plan: "Esencial", name: { es: "Informes para terceros", eu: "Hirugarrenentzako txostenak", en: "Reports for third parties" } },

  { id: "panel", family: "app", plan: "Esencial", name: { es: "Panel con semáforo", eu: "Semaforodun panela", en: "Dashboard with traffic lights" } },
  { id: "ficha", family: "app", plan: "Esencial", name: { es: "Ficha de cada persona", eu: "Pertsona bakoitzaren fitxa", en: "Employee record" } },
  { id: "asistente", family: "app", plan: "Avanzado", name: { es: "Asistente de incidencias", eu: "Gorabeheren laguntzailea", en: "Incident assistant" } },
  { id: "normativa", family: "app", plan: "Esencial", name: { es: "Normativa y cumplimiento", eu: "Araudia eta betetzea", en: "Regulations and compliance" } },
  { id: "simulador", family: "app", plan: "Integral", name: { es: "Simulador", eu: "Simulagailua", en: "Simulator" } },
  {
    id: "expedientes",
    family: "app",
    plan: "Avanzado",
    configOnly: true,
    name: { es: "Expedientes con plazos legales", eu: "Lege-epeak dituzten espedienteak", en: "Case files with legal deadlines" },
  },
  { id: "centros", family: "app", plan: "Integral", configOnly: true, name: { es: "Varios centros de trabajo", eu: "Hainbat lantoki", en: "Several workplaces" } },

  { id: "correo", family: "auto", tier: "Estándar", name: { es: "Correo resumido", eu: "Posta laburtua", en: "Email summary" } },
  { id: "partes", family: "auto", tier: "Conectada", name: { es: "Partes de trabajo digitales", eu: "Lan-parte digitalak", en: "Digital work orders" } },
  {
    id: "documentos",
    family: "auto",
    tier: "Conectada",
    name: { es: "Documentos archivados por cliente", eu: "Bezeroka artxibatutako dokumentuak", en: "Documents filed by client" },
  },
  { id: "agenda", family: "auto", tier: "Estándar", name: { es: "Agenda y recordatorios", eu: "Agenda eta oroigarriak", en: "Calendar and reminders" } },
  { id: "erp", family: "auto", tier: "Integración", name: { es: "Integración con tu ERP o nóminas", eu: "Zure ERP edo nominekin integrazioa", en: "Integration with your ERP or payroll" } },
];

export const diagramPieces = pieces.filter((p) => !p.configOnly);

/** Ejemplos de combinación: piezas resaltadas (las demás se ven en gris). */
export const combos: { id: "reports" | "mailOrders" | "all"; pieces: string[] }[] = [
  { id: "reports", pieces: pieces.filter((p) => p.family === "reports").map((p) => p.id) },
  { id: "mailOrders", pieces: ["correo", "partes"] },
  { id: "all", pieces: diagramPieces.map((p) => p.id) },
];

/** Reglas del configurador: plan mínimo y automatizaciones por nivel. */
export function summarize(selected: string[]) {
  const chosen = pieces.filter((p) => selected.includes(p.id));
  const planIdx = Math.max(-1, ...chosen.filter((p) => p.plan).map((p) => PLANS.indexOf(p.plan!)));
  const autos = chosen.filter((p) => p.tier);
  const tiers = TIERS.map((tier) => ({ tier, count: autos.filter((p) => p.tier === tier).length })).filter((x) => x.count > 0);
  return { chosen, plan: planIdx >= 0 ? PLANS[planIdx] : null, autoCount: autos.length, tiers };
}
