/**
 * PIEZAS DE IPARRA: diagrama de «Elige solo lo que necesitas», ejemplos de combinación y configurador.
 *
 * - families: las dos familias (App Iparra y Automatizaciones), con su nombre en los tres idiomas.
 *   Los informes con plantilla son un módulo más de App Iparra.
 * - pieces: cada pieza, su familia, su nombre en los tres idiomas y la regla que aplica el configurador:
 *     plan  → plan mínimo que necesita (Esencial < Avanzado < Integral)
 *     tier  → nivel de automatización (Estándar, Conectada, Integración)
 *   `configOnly: true` = solo aparece en el configurador, no en el diagrama.
 *   `detail` / `note` = explicación y nota corta que se ven bajo el nombre en el diagrama.
 * - combos: los tres ejemplos de combinación (ids de las piezas resaltadas).
 *
 * Aquí no va ningún precio: el configurador solo dice qué plan y qué nivel encajan.
 */
import type { Lang } from "./i18n";

export type FamilyId = "app" | "auto";
export type Plan = "Esencial" | "Avanzado" | "Integral";
export type Tier = "Estándar" | "Conectada" | "Integración";
export const PLANS: Plan[] = ["Esencial", "Avanzado", "Integral"];
export const TIERS: Tier[] = ["Estándar", "Conectada", "Integración"];

type L = Record<Lang, string>;

export const families: { id: FamilyId; name: L }[] = [
  // REVISAR EUSKERA (nativo): nombres en eu
  { id: "app", name: { es: "App Iparra", eu: "Iparra aplikazioa", en: "Iparra app" } },
  { id: "auto", name: { es: "Automatizaciones", eu: "Automatizazioak", en: "Automations" } },
];

export type Piece = { id: string; family: FamilyId; name: L; plan?: Plan; tier?: Tier; configOnly?: boolean; detail?: L; note?: L };

// REVISAR EUSKERA (nativo): nombres de las piezas en eu
export const pieces: Piece[] = [
  // Primer módulo de App Iparra: se puede empezar solo con informes.
  {
    id: "informes",
    family: "app",
    plan: "Esencial",
    name: { es: "Informes con plantilla", eu: "Txantiloidun txostenak", en: "Template reports" },
    detail: {
      es: "Absentismo, vacaciones y ausencias, plantilla y contratos, coste laboral e informes para terceros.",
      eu: "Absentismoa, oporrak eta absentziak, langileak eta kontratuak, lan-kostua eta hirugarrenentzako txostenak.", // REVISAR EUSKERA (nativo)
      en: "Absenteeism, holidays and absences, workforce and contracts, labour cost and reports for third parties.",
    },
    note: {
      es: "Puedes empezar solo con este módulo",
      eu: "Modulu honekin bakarrik has zaitezke", // REVISAR EUSKERA (nativo)
      en: "You can start with just this module",
    },
  },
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
  { id: "reports", pieces: ["informes"] },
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
