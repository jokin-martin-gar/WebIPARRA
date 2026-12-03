/**
 * CALCULADORA DE AHORRO («¿Cuánto te puede ahorrar?»): tareas, fórmulas, sectores y ejemplos.
 *
 * Solo cifras de AHORRO PARA EL CLIENTE. Aquí no va nunca ninguna tarifa de Iparra.
 * Los textos (nombre de cada tarea, sectores, frases) están en messages/<idioma>.ts → roi.
 *
 * Horas de cada tarea a la semana:
 *   - fixed:      horas fijas, sea cual sea el tamaño de la empresa
 *   - perPerson:  horas por persona × número de personas (con un mínimo `min` si lo hay)
 *   Cada tarea se redondea a 0,1 h; el total es la suma de las tareas marcadas.
 * Resultado:  jornadas al año = horas × 46 / 8      euros al año = horas × coste por hora × 46
 */
export const WEEKS_PER_YEAR = 46;
export const HOURS_PER_DAY = 8;
/** Coste laboral por hora (INE, ETCL 2.º trimestre de 2026: 26,18 €), redondeado. */
export const HOURLY_COST = 26;
export const INE_URL = "https://www.ine.es/dyngs/Prensa/ETCL2T26.htm";

export const people = { min: 1, max: 500, default: 25 };
export const rateLimits = { min: 1, max: 200 };

export type Sector = "industry" | "office" | "health" | "hospitality";
export const sectors: Sector[] = ["industry", "office", "health", "hospitality"];
export const DEFAULT_SECTOR: Sector = "office";

export type TaskKey = "mail" | "staffReports" | "workOrders" | "clientDocs" | "reminders";
export type Task = { key: TaskKey; fixed?: number; perPerson?: number; min?: number; defaults: Sector[] };

export const tasks: Task[] = [
  { key: "mail", fixed: 3, defaults: sectors },
  { key: "staffReports", perPerson: 0.1, min: 1, defaults: sectors },
  { key: "workOrders", perPerson: 0.12, defaults: ["industry"] },
  { key: "clientDocs", perPerson: 0.08, defaults: ["industry", "office"] },
  { key: "reminders", perPerson: 0.05, min: 1, defaults: ["health", "hospitality"] },
];

const round1 = (n: number) => Math.round(n * 10) / 10;

export function taskHours(task: Task, n: number) {
  if (task.fixed !== undefined) return task.fixed;
  return round1(Math.max(task.min ?? 0, (task.perPerson ?? 0) * n));
}

export const defaultTasks = (sector: Sector) => tasks.filter((t) => t.defaults.includes(sector)).map((t) => t.key);

export function estimate(n: number, selected: TaskKey[], rate: number) {
  const rows = tasks.filter((t) => selected.includes(t.key)).map((t) => ({ key: t.key, hours: taskHours(t, n) }));
  const hours = round1(rows.reduce((s, r) => s + r.hours, 0));
  return {
    rows,
    hours,
    days: Math.round((hours * WEEKS_PER_YEAR) / HOURS_PER_DAY),
    euros: Math.round(hours * rate * WEEKS_PER_YEAR),
  };
}

/** Ejemplos que se cargan dentro de la calculadora (con el mismo coste por hora). */
export type RoiExample = { id: "services" | "workshop"; people: number; sector: Sector; tasks: TaskKey[] };
export const roiExamples: RoiExample[] = [
  { id: "services", people: 10, sector: "office", tasks: ["mail", "staffReports"] }, // 3 + 1 = 4 h → 4.784 €
  { id: "workshop", people: 50, sector: "industry", tasks: ["mail", "workOrders", "clientDocs"] }, // 3 + 6 + 4 = 13 h → 15.548 €
];
