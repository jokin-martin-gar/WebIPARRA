/**
 * Genera public/og.png (1200×630), la imagen que se ve al compartir la web.
 *
 *   npx tsx scripts/build-og.ts
 *
 * Usa el logotipo blanco de public/brand y la tipografía IBM Plex Sans del proyecto.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";

const ROOT = join(__dirname, "..");
const logo = readFileSync(join(ROOT, "public/brand/iparra-laboral-horizontal-blanco.svg"), "utf8");
const font = readFileSync(join(ROOT, "node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2")).toString("base64");

const html = `<!doctype html><html><head><style>
@font-face{font-family:Plex;font-weight:600;src:url(data:font/woff2;base64,${font}) format("woff2")}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#13294B;font-family:Plex,sans-serif;color:#fff;padding:80px 88px;display:flex;flex-direction:column;justify-content:space-between}
.logo svg{height:64px;width:auto}
h1{font-size:60px;line-height:1.12;font-weight:600;letter-spacing:-0.01em;max-width:820px}
.bar{display:flex;height:6px;width:240px;border-radius:3px;overflow:hidden;margin-bottom:28px}
.bar i{display:block;height:100%}
p{font-size:24px;color:rgba(255,255,255,.72);font-weight:600}
</style></head><body>
<div class="logo">${logo}</div>
<div><div class="bar"><i style="width:80%;background:#fff"></i><i style="width:20%;background:#D06A3A"></i></div>
<h1>El norte laboral de tu empresa</h1></div>
<p>Gestión laboral y automatizaciones para pymes · iparralaboral.eus</p>
</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(ROOT, "public/og.png") });
  await browser.close();
  console.log("public/og.png generado");
})();
