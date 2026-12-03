/**
 * Genera el logotipo de Iparra Laboral con el texto convertido a trazos.
 *
 *   npm run logo
 *
 * - Isotipo: copia exacta del de la demo (aguja de brújula, norte cobre #D06A3A,
 *   sur blanco, placa azul marino #13294B con esquinas de 9/40).
 * - Texto: "Iparra Laboral" en IBM Plex Sans SemiBold (600), convertido a trazos
 *   con opentype.js a partir de la fuente de @fontsource (no depende de tener la
 *   fuente instalada).
 *
 * Salida:
 *   public/brand/iparra-isotipo.svg
 *   public/brand/iparra-laboral-horizontal.svg
 *   public/brand/iparra-laboral-horizontal-blanco.svg
 *   public/brand/iparra-laboral-apilado.svg
 *   public/brand/iparra-laboral-apilado-blanco.svg
 *   app/icon.svg (favicon)
 *   components/brand/logo-paths.ts (trazos para el componente React)
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import opentype from "opentype.js";

const root = join(__dirname, "..");
const fontFile = join(root, "node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff");
const buf = readFileSync(fontFile);
const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));

const NAVY = "#13294B";
const COPPER = "#D06A3A";
const TEXT = "Iparra Laboral";

/** Isotipo de 40×40 (idéntico a components/brand/logo.tsx de la demo). */
const markInner = `<rect width="40" height="40" rx="9" fill="${NAVY}"/><rect x="0.5" y="0.5" width="39" height="39" rx="8.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.08"/><path d="M20 6.5 L25.2 20 H14.8 Z" fill="${COPPER}"/><path d="M14.8 20 H25.2 L20 33.5 Z" fill="#FFFFFF" fill-opacity="0.92"/><circle cx="20" cy="20" r="2.1" fill="${NAVY}"/><circle cx="20" cy="20" r="1" fill="#FFFFFF"/>`;

const capHeight = (font.tables.os2 as { sCapHeight?: number }).sCapHeight ?? 698;

/** Devuelve el trazo del texto con la línea base en y=0 y el origen en x=0. */
function textPath(size: number, tracking = -0.005) {
  let x = 0;
  const parts: string[] = [];
  const glyphs = font.stringToGlyphs(TEXT);
  glyphs.forEach((g, i) => {
    parts.push(g.getPath(x, 0, size).toPathData(2));
    const kern = i < glyphs.length - 1 ? font.getKerningValue(g, glyphs[i + 1]) : 0;
    x += ((g.advanceWidth ?? 0) + kern) * (size / font.unitsPerEm) + tracking * size;
  });
  return { d: parts.join(""), width: x - tracking * size, cap: (capHeight / font.unitsPerEm) * size };
}

const round = (n: number) => Math.round(n * 100) / 100;
const svg = (w: number, h: number, body: string, title: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${round(w)} ${round(h)}" width="${round(w)}" height="${round(h)}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`;

// ---------- Horizontal ----------
const h = textPath(21);
const hBase = 20 + h.cap / 2; // centra las mayúsculas con el eje del isotipo
const hX = 52;
const hW = hX + h.width + 1;
const horizontal = (fill: string) =>
  svg(hW, 40, `${markInner}<path transform="translate(${hX} ${round(hBase)})" fill="${fill}" d="${h.d}"/>`, "Iparra Laboral");

// ---------- Apilado ----------
const S_MARK = 64;
const s = textPath(24);
const sW = Math.max(S_MARK, s.width) + 8;
const sBase = S_MARK + 18 + s.cap;
const sH = sBase + 6;
const stacked = (fill: string) =>
  svg(
    sW,
    sH,
    `<g transform="translate(${round((sW - S_MARK) / 2)} 0) scale(${S_MARK / 40})">${markInner}</g><path transform="translate(${round((sW - s.width) / 2)} ${round(sBase)})" fill="${fill}" d="${s.d}"/>`,
    "Iparra Laboral",
  );

const out = (p: string, c: string) => writeFileSync(join(root, p), c, "utf8");
out("public/brand/iparra-isotipo.svg", svg(40, 40, markInner, "Iparra"));
out("app/icon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">${markInner}</svg>\n`);
out("public/brand/iparra-laboral-horizontal.svg", horizontal(NAVY));
out("public/brand/iparra-laboral-horizontal-blanco.svg", horizontal("#FFFFFF"));
out("public/brand/iparra-laboral-apilado.svg", stacked(NAVY));
out("public/brand/iparra-laboral-apilado-blanco.svg", stacked("#FFFFFF"));
out(
  "components/brand/logo-paths.ts",
  `// Generado por scripts/build-logo.ts — no editar a mano.\n` +
    `export const LOGO_TEXT_PATH = ${JSON.stringify(h.d)};\n` +
    `export const LOGO_TEXT_X = ${hX};\n` +
    `export const LOGO_TEXT_BASELINE = ${round(hBase)};\n` +
    `export const LOGO_WIDTH = ${round(hW)};\n`,
);
console.log(`Logo generado. Horizontal ${round(hW)}×40, apilado ${round(sW)}×${round(sH)}.`);
