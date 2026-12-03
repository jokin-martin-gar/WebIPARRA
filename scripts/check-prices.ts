/**
 * CONTROL DE PRECIOS: la web no puede mostrar ninguna cifra de la tarifa de Iparra.
 *
 *   npm run check:prices
 *
 * Busca «€» (y "euro") en app/, components/, lib/ y messages/. Solo se permiten en las
 * líneas de la lista ALLOWED (coste por hora del INE, ejemplos de ahorro y calculadora).
 * Si aparece uno nuevo, revísalo: si es un ahorro del cliente, añádelo a la lista; si es
 * una tarifa nuestra, quítalo de la web.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = join(__dirname, "..");
const DIRS = ["app", "components", "lib", "messages"];

/** Fragmentos de línea permitidos (todos son ahorro del cliente o coste por hora). */
const ALLOWED = [
  /from "@\/lib\/format"/,
  /\beur\(/,
  /export function (eur|rate)/,
  /return lang === "en" \? `€/,
  /return "€\/h"/,
  /queremos "4\.784 €" siempre/,
  /26,18 €/,
  /€26\.18/,
  /Euros (al año|a year) = horas|Euros a year = hours/,
];

/**
 * Archivos permitidos enteros: lib/grants.ts (importes de ayudas públicas) y lib/roi.ts
 * (fórmulas y ejemplos de ahorro del cliente). Ninguno puede llevar tarifas de Iparra.
 */
const ALLOWED_FILES = [/lib[\\/]grants\.ts$/, /lib[\\/]roi\.ts$/];

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : /\.(tsx?|css|mjs)$/.test(f) ? [p] : [];
  });

const hits: string[] = [];
for (const f of DIRS.flatMap((d) => files(join(ROOT, d))).filter((f) => !ALLOWED_FILES.some((re) => re.test(f)))) {
  readFileSync(f, "utf8")
    .split("\n")
    .forEach((line, i) => {
      if (!/€|\beuros?\b/i.test(line)) return;
      if (ALLOWED.some((re) => re.test(line))) return;
      hits.push(`${relative(ROOT, f)}:${i + 1}  ${line.trim()}`);
    });
}

if (hits.length) {
  console.error("Revisa estas cifras en euros (¿son tarifa de Iparra?):\n" + hits.join("\n"));
  process.exit(1);
}
console.log("Control de precios: OK. Solo aparecen el coste por hora, los ahorros de la calculadora y los importes de las ayudas.");
