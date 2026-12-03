/**
 * EJEMPLOS DE AHORRO ("¿Cuánto te puede ahorrar?") Y CALCULADORA
 *
 * Solo cifras de AHORRO PARA EL CLIENTE. Aquí no va nunca ninguna tarifa de Iparra.
 * Los textos de cada tarea están en messages/<idioma>.ts → roi.tasks.<key>.
 */
export const WEEKS_PER_YEAR = 46;
/** Coste laboral por hora efectiva (INE, ETCL 2.º trimestre de 2026: 26,18 €), redondeado. */
export const HOURLY_COST = 26;
/** Estimación prudente para el tiempo de dirección. */
export const HOURLY_COST_MANAGEMENT = 40;
export const INE_URL = "https://www.ine.es/dyngs/Prensa/ETCL2T26.htm";

export type RoiTask = { key: "mail" | "staffReports" | "workOrders" | "orderDocs" | "managementMail"; hours: number; rate: number };
export type RoiExample = { id: "services" | "workshop"; tasks: RoiTask[] };

export const roiExamples: RoiExample[] = [
  {
    id: "services",
    tasks: [
      { key: "mail", hours: 3, rate: HOURLY_COST },
      { key: "staffReports", hours: 1, rate: HOURLY_COST },
    ],
  },
  {
    id: "workshop",
    tasks: [
      { key: "workOrders", hours: 6, rate: HOURLY_COST },
      { key: "orderDocs", hours: 4, rate: HOURLY_COST },
      { key: "managementMail", hours: 3, rate: HOURLY_COST_MANAGEMENT },
    ],
  },
];

export const yearly = (hours: number, rate: number) => hours * rate * WEEKS_PER_YEAR;
export const exampleHours = (e: RoiExample) => e.tasks.reduce((s, t) => s + t.hours, 0);
export const exampleTotal = (e: RoiExample) => e.tasks.reduce((s, t) => s + yearly(t.hours, t.rate), 0);
/** Redondeo "≈" a centenas, como en los ejemplos (4.784 → 4.800; 17.480 → 17.500). */
export const roundHundreds = (n: number) => Math.round(n / 100) * 100;

/** Calculadora: límites de los deslizadores. */
export const calculator = { hours: { min: 1, max: 20, default: 4 }, rate: { min: 20, max: 60, default: HOURLY_COST } };
