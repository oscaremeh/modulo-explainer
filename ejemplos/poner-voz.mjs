#!/usr/bin/env node
/**
 * Pone la voz en español (audio/voz.wav o audio/voz.m4a) a un video ya renderizado.
 *
 * Uso:
 *   node ejemplos/poner-voz.mjs ejemplos/<x>/index.html [salida/<x>.mp4]
 *
 * Si no das el MP4, usa salida/<x>.mp4 (lo que deja build-film con --out salida/<x>.mp4).
 * Nunca escribe dentro de muestras/: ahí están las copias que van en el repo.
 *
 * Lee del HTML la duración, la música (meta.bgm) y los efectos (EV),
 * mezcla música + efectos + voz con core/audio/mix_master.py
 * y reemplaza la pista de audio del MP4 (el video no se vuelve a codificar).
 *
 * mix_master.py mete la voz 0.25 s tarde. Los tiempos de la escena salen de
 * subtitulos.json sin ese retraso, así que aquí se corre todo 0.25 s
 * (efectos y duración) y luego se recortan esos 0.25 s del inicio de la mezcla.
 * Así voz, subtítulos y efectos quedan en el mismo tiempo que la imagen.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [html, mp4Arg] = process.argv.slice(2);
if (!html) {
  console.log("Uso: node ejemplos/poner-voz.mjs ejemplos/<x>/index.html [salida/<x>.mp4]");
  process.exit(1);
}
const htmlAbs = path.resolve(html);
const mp4 = mp4Arg || path.relative(process.cwd(), path.join(RAIZ, "salida", `${path.basename(path.dirname(htmlAbs))}.mp4`));
const mp4Abs = path.resolve(mp4);

// muestras/ guarda las copias del repo: no se sobrescriben nunca.
function realOrSelf(p) {
  // Resuelve enlaces simbólicos subiendo hasta la primera carpeta que exista.
  let actual = p;
  const resto = [];
  while (!fs.existsSync(actual) && path.dirname(actual) !== actual) {
    resto.unshift(path.basename(actual));
    actual = path.dirname(actual);
  }
  return path.join(fs.realpathSync(actual), ...resto);
}
const MUESTRAS = realOrSelf(path.join(RAIZ, "muestras"));
const relMuestras = path.relative(MUESTRAS, realOrSelf(mp4Abs));
if (relMuestras === "" || (!relMuestras.startsWith("..") && !path.isAbsolute(relMuestras))) {
  console.error(
    `No escribo en muestras/: ahí están las copias que van en el repo y no se sobrescriben.\n` +
      `Usa salida/, por ejemplo: node ejemplos/poner-voz.mjs ${html} salida/${path.basename(mp4Abs)}`
  );
  process.exit(1);
}
if (!fs.existsSync(mp4Abs)) {
  console.error(
    `No encuentro el video: ${mp4}\nPrimero hazlo con: node core/build-film.mjs ${html} --fps 30 --out ${mp4}`
  );
  process.exit(1);
}
// Usa audio/voz.wav; si no está, audio/voz.m4a (la copia ligera que va en el repo).
const carpetaAudio = path.join(path.dirname(htmlAbs), "audio");
const voz = ["voz.wav", "voz.m4a"].map((f) => path.join(carpetaAudio, f)).find((f) => fs.existsSync(f));
if (!voz) throw new Error(`No encuentro la voz: ${path.join(carpetaAudio, "voz.wav")} ni voz.m4a`);

const { startStaticServer } = await import(pathToFileURL(path.join(RAIZ, "core/render/server.mjs")).href);
const { launchHeadlessBrowser } = await import(pathToFileURL(path.join(RAIZ, "core/render/browser.mjs")).href);

const srv = await startStaticServer({ rootDir: RAIZ });
const navegador = await launchHeadlessBrowser();
let meta;
try {
  const pagina = await (await navegador.newContext()).newPage();
  const rel = path.relative(RAIZ, htmlAbs).split(path.sep).join("/");
  await pagina.goto(`${srv.baseUrl}/${rel}?capture=1`, { waitUntil: "networkidle" });
  await pagina.waitForFunction(() => window.READY === true, null, { timeout: 20000 });
  meta = await pagina.evaluate(() => ({
    duracion: window.DUR || window.EXPLAINER_META?.duration,
    bgm: window.EXPLAINER_META?.bgm || "editorial_pulse",
    eventos: window.EV || window.EXPLAINER_META?.events || [],
  }));
} finally {
  await navegador.close();
  await srv.close();
}

const python = process.env.EXPLAINER_PYTHON
  || (fs.existsSync(path.join(RAIZ, ".venv/bin/python")) ? path.join(RAIZ, ".venv/bin/python") : "python3");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "poner-voz-"));
const eventos = path.join(tmp, "eventos.json");
const mezcla = path.join(tmp, "mezcla.wav");
const salida = path.join(tmp, "final.mp4");
const RETRASO_VOZ = 0.25;
fs.writeFileSync(eventos, JSON.stringify(meta.eventos.map((e) => ({ ...e, t: e.t + RETRASO_VOZ }))));

function correr(cmd, args) {
  const r = spawnSync(cmd, args, { stdio: "inherit" });
  if (r.status !== 0) throw new Error(`Falló: ${cmd} ${args.join(" ")}`);
}

correr(python, [
  path.join(RAIZ, "core/audio/mix_master.py"),
  "--duration", String(meta.duracion + RETRASO_VOZ),
  "--bgm", meta.bgm,
  "--events-json", eventos,
  "--voice", voz,
  "--out", mezcla,
]);
correr("ffmpeg", [
  "-y", "-loglevel", "error", "-i", mp4Abs, "-ss", String(RETRASO_VOZ), "-i", mezcla,
  "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
  "-shortest", "-movflags", "+faststart", salida,
]);
fs.copyFileSync(salida, mp4Abs);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`Listo: ${mp4} ahora lleva voz + música + efectos (${meta.duracion} s, música ${meta.bgm}).`);
