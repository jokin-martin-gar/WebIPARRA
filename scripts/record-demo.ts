/**
 * Graba el recorrido por la demo de Iparra con Playwright.
 *
 *   1. En la carpeta de la demo:   npm install && npm run build && npm start   (http://localhost:3000)
 *   2. En esta carpeta:            npm run record      (graba y saca los posters)
 *   3. Después:                    npm run encode      (MP4 + WebM con ffmpeg)
 *
 * Variables opcionales:  DEMO_URL (por defecto http://localhost:3000)
 *
 * - Cada grabación usa un navegador limpio: el estado de la demo vive en localStorage,
 *   así que empieza siempre "reiniciada" (equivale a Ajustes → Reiniciar demo).
 * - 1920×1080, modo claro, castellano.
 * - Se inyecta un cursor visible (Playwright no lo graba) que sigue al ratón y hace
 *   una onda al pulsar.
 * - Se graba una sola toma. Los clips cortos se recortan de ella con las marcas de
 *   tiempo que se guardan en recordings/markers.json.
 */
import { chromium, type Locator, type Page } from "playwright";
import { mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DEMO_URL = (process.env.DEMO_URL ?? "http://localhost:3000").replace(/\/$/, "");
const ROOT = join(__dirname, "..");
const REC = join(ROOT, "recordings");
const POSTERS = join(ROOT, "public/videos");
const W = 1920;
const H = 1080;

type Markers = { start: number; end: number; clips: Record<string, [number, number]> };
const markers: Markers = { start: 0, end: 0, clips: {} };
const posterShots: Record<string, Buffer> = {};
let t0 = 0;
const now = () => (Date.now() - t0) / 1000;

/* ------------------------------------------------------------------ */
/* Cursor inyectado                                                    */
/* ------------------------------------------------------------------ */
const CURSOR_SCRIPT = `
(() => {
  if (window.__iparraCursor) return;
  window.__iparraCursor = true;
  const install = () => {
    const c = document.createElement('div');
    c.id = '__cursor';
    c.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24"><path d="M4 2.5 L4 19.5 L8.6 15.2 L11.6 21.8 L14.4 20.6 L11.4 14.1 L17.8 14.1 Z" fill="#14202E" stroke="#FFFFFF" stroke-width="1.4" stroke-linejoin="round"/></svg>';
    Object.assign(c.style, { position: 'fixed', left: '0', top: '0', zIndex: '2147483647', pointerEvents: 'none', filter: 'drop-shadow(0 1px 2px rgba(0,0,0,.25))', transform: 'translate(-100px,-100px)' });
    document.documentElement.appendChild(c);
    const style = document.createElement('style');
    style.textContent = '@keyframes __ripple{from{transform:translate(-50%,-50%) scale(.3);opacity:.55}to{transform:translate(-50%,-50%) scale(1);opacity:0}}';
    document.documentElement.appendChild(style);
    const saved = JSON.parse(sessionStorage.getItem('__cursorPos') || 'null');
    const place = (x, y) => { c.style.transform = 'translate(' + (x - 4) + 'px,' + (y - 2) + 'px)'; sessionStorage.setItem('__cursorPos', JSON.stringify([x, y])); };
    if (saved) place(saved[0], saved[1]);
    document.addEventListener('mousemove', e => place(e.clientX, e.clientY), true);
    document.addEventListener('mousedown', e => {
      const r = document.createElement('div');
      Object.assign(r.style, { position: 'fixed', left: e.clientX + 'px', top: e.clientY + 'px', width: '44px', height: '44px', borderRadius: '50%', border: '2px solid rgba(208,106,58,.9)', background: 'rgba(208,106,58,.15)', zIndex: '2147483646', pointerEvents: 'none', animation: '__ripple .5s ease-out forwards' });
      document.documentElement.appendChild(r);
      setTimeout(() => r.remove(), 550);
    }, true);
  };
  if (document.documentElement) install(); else document.addEventListener('DOMContentLoaded', install);
})();
`;

/* ------------------------------------------------------------------ */
/* Movimiento natural                                                  */
/* ------------------------------------------------------------------ */
let pos = { x: W / 2, y: H / 2 };
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const pause = (_page: Page, ms: number) => sleep(ms);

/** Mueve el cursor con aceleración suave; la duración es real (no depende de la velocidad de la máquina). */
async function moveTo(page: Page, x: number, y: number, ms = 700) {
  const from = { ...pos };
  const start = Date.now();
  for (;;) {
    const t = Math.min(1, (Date.now() - start) / ms);
    const k = ease(t);
    await page.mouse.move(from.x + (x - from.x) * k, from.y + (y - from.y) * k);
    if (t >= 1) break;
    await sleep(10);
  }
  pos = { x, y };
}

async function center(loc: Locator) {
  await loc.scrollIntoViewIfNeeded();
  const b = await loc.boundingBox();
  if (!b) throw new Error("Elemento sin caja visible");
  return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
}

async function hover(page: Page, loc: Locator, ms = 700) {
  const c = await center(loc);
  await moveTo(page, c.x, c.y, ms);
}

async function click(page: Page, loc: Locator, ms = 700) {
  await hover(page, loc, ms);
  await pause(page, 220);
  await page.mouse.down();
  await pause(page, 90);
  await page.mouse.up();
}

/** Desplazamiento suave con la rueda sobre el punto actual del cursor. */
async function scroll(page: Page, dy: number, ms = 1200) {
  const start = Date.now();
  let done = 0;
  for (;;) {
    const t = Math.min(1, (Date.now() - start) / ms);
    const target = Math.round(dy * ease(t));
    if (target !== done) await page.mouse.wheel(0, target - done);
    done = target;
    if (t >= 1) break;
    await sleep(12);
  }
}

const lap = (label: string) => console.log(`  ${now().toFixed(1).padStart(6)} s · ${label}`);

const nav = (page: Page, name: string) => page.locator("aside").getByRole("link", { name, exact: true }).first();

async function clipStart(page: Page, name: string) {
  markers.clips[name] = [now(), 0];
  posterShots[name] = await page.screenshot();
}
function clipEnd(name: string) {
  markers.clips[name][1] = now();
}

/* ------------------------------------------------------------------ */
/* Guion                                                               */
/* ------------------------------------------------------------------ */
async function script(page: Page) {
  // 1 · Login ------------------------------------------------------------
  lap("1 Login");
  await page.goto(`${DEMO_URL}/`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /Acceder/ }).first().waitFor();
  markers.start = now();
  await pause(page, 1000);
  await hover(page, page.getByText("Siderúrgica Arrigorri").first(), 900);
  await pause(page, 1100);
  await click(page, page.getByRole("button", { name: /Acceder/ }).first(), 800);
  await page.waitForURL("**/inicio");

  // 2 · Inicio: semáforo y alertas -------------------------------------------
  lap("2 Inicio: semáforo y alertas");
  await page.getByText("Atención requerida").first().waitFor();
  await pause(page, 900);
  posterShots.demo = await page.screenshot();
  await hover(page, page.getByText("Atención requerida").first(), 900);
  await pause(page, 900);
  await hover(page, page.getByText("Prevención de riesgos").first(), 700);
  await pause(page, 600);
  await hover(page, page.getByText("Teletrabajo y desconexión").first(), 600);
  await pause(page, 700);
  await moveTo(page, 760, 640, 600);
  await scroll(page, 520, 1400);
  await pause(page, 700);
  await hover(page, page.getByText("2 contratos temporales finalizan este mes").first(), 800);
  await pause(page, 1600);

  // 3 · Asistente: caso de conflicto -------------------------------------------
  lap("3 Asistente: caso de conflicto");
  await page.goto(`${DEMO_URL}/asistente?caso=conflicto-noche`);
  const log = page.getByRole("log");
  await log.waitFor();
  await moveTo(page, 1250, 700, 900);
  // Espera a que termine el análisis (aparece el botón "Generar documento")
  const genDoc = page.getByRole("button", { name: /Generar documento/ });
  await genDoc.waitFor({ timeout: 45_000 });
  lap("  análisis terminado");
  await pause(page, 700);
  // Repasar riesgo, normativa y actuaciones dentro del chat, sin saltos
  const box = (await log.boundingBox())!;
  await moveTo(page, box.x + box.width * 0.6, box.y + box.height * 0.45, 600);
  // Distancia (negativa) desde la parte alta del chat hasta el bloque "1 · Nivel de riesgo"
  const toRisk = await log.evaluate((el) => {
    const risk = el.querySelector("section");
    if (!risk) return -el.scrollTop;
    return risk.getBoundingClientRect().top - el.getBoundingClientRect().top - 16;
  });
  await scroll(page, Math.round(toRisk), 1300);
  await clipStart(page, "asistente"); // clip: riesgo → normativa → actuaciones → documento
  await pause(page, 1300);
  await scroll(page, 400, 1200);
  await pause(page, 1100);
  await scroll(page, 400, 1100);
  await pause(page, 300);
  const firstAction = log.locator('input[type="checkbox"]').first();
  if (await firstAction.isVisible()) {
    await click(page, firstAction, 600);
    await pause(page, 500);
  }
  await click(page, genDoc, 800);
  const dialog = page.getByRole("dialog");
  await dialog.waitFor();
  await pause(page, 700);
  await click(page, dialog.locator("button.group").first(), 700);
  await pause(page, 2400);
  clipEnd("asistente");
  await page.keyboard.press("Escape");
  await pause(page, 500);

  // 4 · Ficha de una persona en Plantilla ----------------------------------------
  lap("4 Ficha de una persona en Plantilla");
  await click(page, nav(page, "Plantilla"), 900);
  await page.waitForURL("**/plantilla");
  await page.getByPlaceholder(/Buscar por nombre/).waitFor();
  await pause(page, 600);
  await clipStart(page, "persona");
  await pause(page, 700);
  const search = page.getByPlaceholder(/Buscar por nombre/);
  await click(page, search, 900);
  await search.pressSequentially("Raquel Martínez", { delay: 85 });
  await pause(page, 900);
  const row = page.locator("tbody tr").first();
  await hover(page, row.getByText("Comité"), 900);
  await pause(page, 1300);
  await hover(page, row.getByText(/Reducción/), 600);
  await pause(page, 1400);
  clipEnd("persona");

  // 5 · Normativa: % de cumplimiento --------------------------------------------
  lap("5 Normativa: % de cumplimiento");
  await click(page, nav(page, "Normativa"), 900);
  await page.waitForURL("**/normativa");
  await page.getByText("78").first().waitFor();
  await pause(page, 900);
  await hover(page, page.getByText(/78\s?%/).first(), 900);
  await pause(page, 1700);
  await scroll(page, 360, 1200);
  await pause(page, 1300);

  // 6 · Simulador: escenario de ampliación ---------------------------------------
  lap("6 Simulador: escenario de ampliación");
  await page.goto(`${DEMO_URL}/simulador?escenario=ampliacion`);
  await page.getByText("Resultado de la simulación", { exact: false }).first().waitFor();
  await pause(page, 1700); // deja terminar el desplazamiento automático
  await clipStart(page, "simulador");
  await hover(page, page.getByText("96 → 118").first(), 900);
  await pause(page, 1300);
  await moveTo(page, 1100, 760, 700);
  await scroll(page, 420, 1300);
  await pause(page, 1200);
  await hover(page, page.getByText("Recomendada").first(), 800);
  await pause(page, 1300);
  await scroll(page, 380, 1200);
  await pause(page, 1100);
  clipEnd("simulador");

  // 7 · Informes: abrir uno ---------------------------------------------------------
  lap("7 Informes: abrir uno");
  await click(page, nav(page, "Informes"), 900);
  await page.waitForURL("**/informes");
  await page.getByText("Absentismo laboral").first().waitFor();
  await pause(page, 700);
  await clipStart(page, "informes");
  await hover(page, page.getByText("Absentismo laboral").first(), 900);
  await pause(page, 800);
  await click(page, page.getByRole("link", { name: /Vista previa/ }).first(), 800);
  await page.waitForURL("**/informes/*");
  await pause(page, 2400);
  await moveTo(page, 1150, 650, 600);
  await scroll(page, 450, 1500);
  await pause(page, 2000);
  clipEnd("informes");

  // 8 · Vuelta al inicio --------------------------------------------------------------
  lap("8 Vuelta al inicio");
  await click(page, nav(page, "Inicio"), 900);
  await page.waitForURL("**/inicio");
  await pause(page, 2200);
  markers.end = now();
}

/** Reescala las capturas y las guarda en WebP usando el propio navegador (sin ffmpeg). */
async function savePosters(page: Page) {
  for (const [name, png] of Object.entries(posterShots)) {
    const width = name === "demo" ? 1600 : 1280;
    const dataUrl = await page.evaluate(
      async ({ b64, width }) => {
        const img = new Image();
        img.src = `data:image/png;base64,${b64}`;
        await img.decode();
        const cv = document.createElement("canvas");
        cv.width = width;
        cv.height = Math.round((img.height / img.width) * width);
        const ctx = cv.getContext("2d")!;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, cv.width, cv.height);
        return cv.toDataURL("image/webp", 0.8);
      },
      { b64: png.toString("base64"), width },
    );
    const file = name === "demo" ? "demo-poster.webp" : `clip-${name}-poster.webp`;
    writeFileSync(join(POSTERS, file), Buffer.from(dataUrl.split(",")[1], "base64"));
  }
}

async function main() {
  rmSync(REC, { recursive: true, force: true });
  mkdirSync(join(REC, "raw"), { recursive: true });
  mkdirSync(POSTERS, { recursive: true });

  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: W, height: H },
    locale: "es-ES",
    colorScheme: "light",
    reducedMotion: "no-preference",
    recordVideo: { dir: join(REC, "raw"), size: { width: W, height: H } },
  });
  await context.addInitScript(CURSOR_SCRIPT);
  const page = await context.newPage();
  t0 = Date.now();
  try {
    await script(page);
  } finally {
    await context.close(); // cierra y escribe el vídeo
  }

  const raw = readdirSync(join(REC, "raw")).find((f) => f.endsWith(".webm"));
  if (!raw) throw new Error("Playwright no ha generado el vídeo");
  renameSync(join(REC, "raw", raw), join(REC, "demo.webm"));
  writeFileSync(join(REC, "markers.json"), JSON.stringify(markers, null, 2));

  const tool = await browser.newPage();
  await savePosters(tool);
  await browser.close();

  console.log(`Grabación lista: recordings/demo.webm (${(markers.end - markers.start).toFixed(1)} s útiles)`);
  console.log(JSON.parse(readFileSync(join(REC, "markers.json"), "utf8")));
  console.log("Siguiente paso: npm run encode");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
