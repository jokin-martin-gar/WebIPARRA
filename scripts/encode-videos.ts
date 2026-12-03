/**
 * Convierte la grabación en bruto (recordings/demo.webm) en los vídeos de la web.
 *
 *   npm run encode
 *
 * Necesita ffmpeg con libx264 y libvpx-vp9. Lo busca en la variable FFMPEG_PATH o, si
 * no existe, en el PATH (en Windows: `winget install Gyan.FFmpeg`).
 *
 * Salida en public/videos/:
 *   demo.mp4 / demo.webm               vídeo principal, 1600 px, ≤ 90 s   (objetivo < 6 MB)
 *   demo-movil.mp4 / demo-movil.webm   el mismo, versión ligera de 960 px
 *   clip-<módulo>.mp4 / .webm          clips de 8-12 s, 1280 px            (objetivo < 2 MB)
 *
 * Todo sin audio, H.264 con +faststart (CRF 23-26) y VP9.
 */
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(__dirname, "..");
const SRC = join(ROOT, "recordings/demo.webm");
const OUT = join(ROOT, "public/videos");
const FFMPEG = process.env.FFMPEG_PATH || "ffmpeg";
const MAIN_MAX = 90; // s
const CLIP_MAX = 12; // s

if (!existsSync(SRC)) {
  console.error("No existe recordings/demo.webm. Ejecuta antes: npm run record");
  process.exit(1);
}
const markers = JSON.parse(readFileSync(join(ROOT, "recordings/markers.json"), "utf8")) as {
  start: number;
  end: number;
  clips: Record<string, [number, number]>;
};

function ff(args: string[]) {
  const r = spawnSync(FFMPEG, ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: "inherit" });
  if (r.error) throw new Error(`No se ha podido ejecutar ffmpeg (${FFMPEG}): ${r.error.message}`);
  if (r.status !== 0) throw new Error(`ffmpeg terminó con código ${r.status}`);
}

type Job = { name: string; from: number; to: number; width: number; crf264: number; crfVp9: number; speed?: number };

function encode(j: Job) {
  const speed = j.speed ?? 1;
  const vf = [`setpts=PTS/${speed.toFixed(4)}`, `scale=${j.width}:-2:flags=lanczos`, "fps=30", "format=yuv420p"].join(",");
  const cut = ["-ss", j.from.toFixed(2), "-to", j.to.toFixed(2), "-i", SRC];
  ff([...cut, "-an", "-vf", vf, "-c:v", "libx264", "-preset", "slow", "-crf", String(j.crf264), "-profile:v", "high", "-movflags", "+faststart", join(OUT, `${j.name}.mp4`)]);
  ff([...cut, "-an", "-vf", vf, "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", String(j.crfVp9), "-row-mt", "1", "-deadline", "good", "-cpu-used", "2", join(OUT, `${j.name}.webm`)]);
  for (const ext of ["mp4", "webm"]) {
    const mb = statSync(join(OUT, `${j.name}.${ext}`)).size / 1024 / 1024;
    console.log(`  ${`${j.name}.${ext}`.padEnd(24)} ${mb.toFixed(2)} MB`);
  }
}

const len = markers.end - markers.start;
const speed = len > MAIN_MAX ? len / (MAIN_MAX - 2) : 1; // acelera unos pocos % si se pasa de 90 s
console.log(`Vídeo principal: ${len.toFixed(1)} s${speed > 1 ? ` → ${(len / speed).toFixed(1)} s (×${speed.toFixed(3)})` : ""}`);

const jobs: Job[] = [
  { name: "demo", from: markers.start, to: markers.end, width: 1600, crf264: 25, crfVp9: 36, speed },
  { name: "demo-movil", from: markers.start, to: markers.end, width: 960, crf264: 27, crfVp9: 38, speed },
  ...Object.entries(markers.clips).map(([k, [a, b]]) => ({
    name: `clip-${k}`,
    from: Math.max(a, b - CLIP_MAX), // si pasa de 12 s, se queda con el final (donde está el resultado)
    to: b,
    width: 1280,
    crf264: 25,
    crfVp9: 36,
  })),
];

for (const j of jobs) encode(j);

/**
 * Capturas fijas para los módulos sin clip (panel y normativa), en segundos de la grabación en bruto.
 * Si regrabas y cambia el ritmo del recorrido, revisa estos tiempos: el panel debe verse arriba del
 * todo con el semáforo, y la normativa con el porcentaje de cumplimiento.
 */
const STILLS: Record<string, number> = { "still-panel": 10, "still-normativa": 60.5 };
for (const [name, t] of Object.entries(STILLS)) {
  ff(["-ss", String(t), "-i", SRC, "-frames:v", "1", "-vf", "scale=1280:-2:flags=lanczos", "-c:v", "libwebp", "-quality", "80", join(OUT, `${name}.webp`)]);
  console.log(`  ${`${name}.webp`.padEnd(24)} ${(statSync(join(OUT, `${name}.webp`)).size / 1024).toFixed(0)} KB`);
}
// Poster del vídeo principal en 960 px para móvil (el de 1600 px lo genera npm run record).
ff(["-i", join(OUT, "demo-poster.webp"), "-vf", "scale=960:-2:flags=lanczos", "-c:v", "libwebp", "-quality", "72", join(OUT, "demo-poster-960.webp")]);
console.log(`  ${"demo-poster-960.webp".padEnd(24)} ${(statSync(join(OUT, "demo-poster-960.webp")).size / 1024).toFixed(0)} KB`);
console.log("Hecho. Los posters (WebP) los genera npm run record.");
