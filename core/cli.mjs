#!/usr/bin/env node
/**
 * modulo-explainer · core/cli.mjs
 * CLI de Módulo Explainer: convierte un repo en un video 3D al instante (`node core/cli.mjs ...`).
 * El paquete no está publicado en npm: clona el repo, corre `npm install` y usa `node core/cli.mjs`.
 *
 * Ejemplos:
 *   node core/cli.mjs oscaremeh/modulo-explainer
 *   node core/cli.mjs https://github.com/oscaremeh/modulo-explainer --style github-3d-skyline
 *   node core/cli.mjs . --aspect both --voice
 *   node core/cli.mjs list
 *   node core/cli.mjs render blackhole-glsl --out out/blackhole.mp4
 *   node core/cli.mjs studio
 */

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { REPO_ROOT, startStaticServer } from "./render/server.mjs";
import { loadAllStyles, groupByStation } from "./scripts/build-catalog.mjs";
import { resolveRepoOrUrlPayload, encodePayloadBase64Url } from "./repo-ingest.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const STYLE_ALIASES = {
  laptop: "laptop-3d-showcase",
  "3d-laptop": "laptop-3d-showcase",
  skyline: "github-3d-skyline",
  "3d-skyline": "github-3d-skyline",
  github: "github-3d-skyline",
  terminal: "cli-terminal-launch",
  cli: "cli-terminal-launch",
};

const LAUNCH_COMPATIBLE_STYLES = new Set([
  "laptop-3d-showcase",
  "github-3d-skyline",
  "cli-terminal-launch",
]);

function printHelp() {
  const styles = loadAllStyles();
  const { version } = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "package.json"), "utf-8"));
  console.log(`
  ◆ Módulo Explainer v${version} — más de 100 estilos en 3D y animación + lanzamientos 3D para desarrolladores, todo con código

  CÓMO SE USA (el paquete no está en npm; desde el repo clonado, con Node >= 20 y npm install):
    git clone https://github.com/oscaremeh/modulo-explainer && cd modulo-explainer && npm install
    node core/cli.mjs . --style skyline --voice

  DE UN REPO O UNA LIGA A UN VIDEO 3D DE LANZAMIENTO:
    node core/cli.mjs <dueño/repo>                        Convierte un repo de GitHub en un MP4 de lanzamiento 3D
    node core/cli.mjs https://github.com/dueño/repo       Liga completa de GitHub -> MP4 1080p (audio a -14 LUFS)
    node core/cli.mjs .                                   Convierte la carpeta actual en un MP4 de lanzamiento
    node core/cli.mjs <repo> --style skyline              Elige: laptop (por defecto) | skyline | cli
    node core/cli.mjs <repo> --aspect both                Saca 16:9 (horizontal) y 9:16 (vertical)
    node core/cli.mjs <repo> --voice                      Agrega voz en off + subtítulos .srt

  COMANDOS DEL ESTUDIO Y DEL MOTOR:
    node core/cli.mjs list                                Muestra las ${styles.length} plantillas (${groupByStation(styles).length} categorías)
    node core/cli.mjs render <id-del-estilo> --out a.mp4   Renderiza cualquiera de las ${styles.length} plantillas o tu propio HTML
    node core/cli.mjs studio [--port 4173]                Abre la galería local y el escenario en vivo
    node core/cli.mjs trailer                             Renderiza el tráiler principal de 24 s a 128 BPM

  OPCIONES:
    --style <id>        Plantilla de lanzamiento: laptop (por defecto) | skyline | cli, o su id: laptop-3d-showcase | github-3d-skyline | cli-terminal-launch
    --aspect <formato>  16:9 (por defecto) | 9:16 | both (los dos)
    --out <video.mp4>   Ruta del MP4 de salida (por defecto: ./out/<nombre>-launch.mp4)
    --webp <vista.webp> Vista previa WebP animada en bucle (opcional)
    --fps <número>      Cuadros por segundo (por defecto: 30)
    --duration <seg>    Cambia la duración del video en segundos
    --voice             Genera voz en off + subtítulos .srt (necesita internet: voz edge-tts)
    --silent            Sin música ni efectos (sin masterizar a -14 LUFS)

  INTERNET: hace falta para la voz (--voice) y para leer repos de GitHub (dueño/repo o liga).
  Una carpeta local sin --voice funciona sin conexión.
`);
}

function getOpt(args, flag, def = null) {
  const idx = args.indexOf(flag);
  return idx >= 0 && idx + 1 < args.length ? args[idx + 1] : def;
}

function sanitizeSlug(str) {
  return String(str || "launch")
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "") || "launch";
}

async function runList() {
  const styles = loadAllStyles();
  const groups = groupByStation(styles);
  console.log(`\n  ◆ Catálogo de Módulo Explainer — ${styles.length} plantillas en ${groups.length} categorías`);
  console.log("    Más de 100 estilos en 3D y animación + lanzamientos 3D, demos de terminal y videos cortos\n");
  for (const g of groups) {
    console.log(`  [${g.id.slice(0, 2)}] ${g.titleEn} (${g.styles.length})`);
    for (const s of g.styles) {
      console.log(`       • ${s.id.padEnd(26)} ${s.titleEn}  [${(s.tech || []).join(", ")}]`);
    }
    console.log("");
  }
}

async function runStudio(args) {
  const port = Number(getOpt(args, "--port", "4173"));
  const srv = await startStaticServer({ rootDir: process.cwd(), port });
  const docsExists = fs.existsSync(path.join(REPO_ROOT, "docs/index.html"));
  if (path.resolve(process.cwd()) !== path.resolve(REPO_ROOT) && docsExists) {
    await srv.close();
    const repoSrv = await startStaticServer({ rootDir: REPO_ROOT, port });
    console.log(`\n  ◆ Estudio Módulo Explainer abierto en: ${repoSrv.baseUrl}/docs/index.html\n  Presiona Ctrl+C para cerrarlo.\n`);
    return;
  }
  console.log(`\n  ◆ Estudio Módulo Explainer abierto en: ${srv.baseUrl}/docs/index.html\n  Presiona Ctrl+C para cerrarlo.\n`);
}

async function renderTargetWithOptions(targetSpec, { aspect, fps, duration, outMp4, outWebp, withVoice, silent }) {
  if (!silent && !duration) {
    const { buildCompleteFilm } = await import("./build-film.mjs");
    return buildCompleteFilm({
      target: targetSpec,
      aspect,
      fps,
      outMp4,
      outWebp,
      withVoice,
      skipQa: false,
    });
  }
  const { renderExplainer } = await import("./render/render-video.mjs");
  return renderExplainer({
    target: targetSpec,
    aspect,
    fps,
    duration,
    outMp4,
    outWebp,
  });
}

async function main() {
  const args = process.argv.slice(2);
  if (!args.length || args[0] === "--help" || args[0] === "-h" || args[0] === "help") {
    printHelp();
    return;
  }

  const sub = args[0];

  if (sub === "list" || sub === "ls") {
    await runList();
    return;
  }

  if (sub === "studio" || sub === "serve" || sub === "preview") {
    await runStudio(args.slice(1));
    return;
  }

  if (sub === "trailer") {
    const trailerScript = path.join(REPO_ROOT, "core/scripts/build-trailer-lanzamiento.mjs");
    const res = spawnSync(process.execPath, [trailerScript, ...args.slice(1)], { stdio: "inherit" });
    process.exit(res.status ?? 0);
  }

  const fps = Number(getOpt(args, "--fps", "30"));
  const durationOpt = getOpt(args, "--duration");
  const duration = durationOpt ? Number(durationOpt) : null;
  const aspectArg = getOpt(args, "--aspect", "16:9");
  const outArg = getOpt(args, "--out", null);
  const webpArg = getOpt(args, "--webp", null);
  const withVoice = args.includes("--voice") || args.includes("--with-voice");
  const silent = args.includes("--silent") || args.includes("--no-audio");

  // Subcomando `render <estilo-o-html>`
  if (sub === "render") {
    const target = args[1];
    if (!target) {
      console.error("Uso: node core/cli.mjs render <id-del-estilo-o-html> [--out out/video.mp4]");
      process.exit(1);
    }
    const aspects = aspectArg === "both" ? ["16:9", "9:16"] : [aspectArg];
    for (const asp of aspects) {
      const suf = asp === "9:16" ? "9x16" : "16x9";
      const outMp4 =
        aspects.length > 1 && outArg
          ? outArg.replace(/\.mp4$/i, `-${suf}.mp4`)
          : outArg || path.resolve(process.cwd(), "out", `${sanitizeSlug(target)}-${suf}.mp4`);
      console.log(`  ◆ Renderizando ${target} (${asp}) -> ${outMp4}`);
      await renderTargetWithOptions(target, { aspect: asp, fps, duration, outMp4, outWebp: webpArg, withVoice, silent });
      console.log(`  ✓ Guardado: ${outMp4}`);
    }
    return;
  }

  // Revisa si `sub` es el id de un estilo incluido (cuando no es repo ni liga)
  const directStylePath = path.join(REPO_ROOT, "styles", sub, "demo", "index.html");
  if (fs.existsSync(directStylePath) && !sub.includes("/") && sub !== ".") {
    const aspects = aspectArg === "both" ? ["16:9", "9:16"] : [aspectArg];
    for (const asp of aspects) {
      const suf = asp === "9:16" ? "9x16" : "16x9";
      const outMp4 =
        aspects.length > 1 && outArg
          ? outArg.replace(/\.mp4$/i, `-${suf}.mp4`)
          : outArg || path.resolve(process.cwd(), "out", `${sub}-${suf}.mp4`);
      console.log(`  ◆ Renderizando la plantilla ${sub} (${asp}) -> ${outMp4}`);
      await renderTargetWithOptions(sub, { aspect: asp, fps, duration, outMp4, outWebp: webpArg, withVoice, silent });
      console.log(`  ✓ Guardado: ${outMp4}`);
    }
    return;
  }

  // Repo / carpeta / liga -> video 3D de lanzamiento personalizado
  const rawStyle = getOpt(args, "--style", "laptop-3d-showcase");
  const chosenStyle = STYLE_ALIASES[rawStyle] || rawStyle;
  const templateId = LAUNCH_COMPATIBLE_STYLES.has(chosenStyle) ? chosenStyle : "laptop-3d-showcase";

  const payload = await resolveRepoOrUrlPayload(sub);
  if (!payload) {
    console.error(`No se encontró el repo, la liga o la plantilla: "${sub}". Corre "node core/cli.mjs --help" para ver cómo se usa.`);
    process.exit(1);
  }

  const encoded = encodePayloadBase64Url(payload);
  const targetWithPayload = `${templateId}?payload=${encoded}`;
  const aspects = aspectArg === "both" ? ["16:9", "9:16"] : [aspectArg];

  const { version: cliVersion } = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "package.json"), "utf-8"));
  console.log(`\n  ◆ Módulo Explainer v${cliVersion} — de repo a video al instante`);
  console.log(`    Repo        ${payload.fullName}${payload.stars ? ` (★ ${payload.stars.toLocaleString("es-MX")})` : ""} · ${payload.language} · ${payload.license}`);
  console.log(`    Lema        ${payload.tagline}`);
  console.log(`    Plantilla   ${templateId}`);
  console.log(`    Audio       ${silent ? "MP4 sin sonido" : withVoice ? "Voz en off + efectos + master a -14 LUFS" : "Música + efectos de sonido (-14 LUFS)"}`);

  for (const asp of aspects) {
    const suf = asp === "9:16" ? "9x16" : "16x9";
    const defaultName = aspects.length > 1 ? `${sanitizeSlug(payload.name)}-launch-${suf}.mp4` : `${sanitizeSlug(payload.name)}-launch.mp4`;
    const outMp4 =
      aspects.length > 1 && outArg
        ? outArg.replace(/\.mp4$/i, `-${suf}.mp4`)
        : outArg || path.resolve(process.cwd(), "out", defaultName);

    console.log(`    Renderizando ${asp} -> ${outMp4} ...`);
    await renderTargetWithOptions(targetWithPayload, {
      aspect: asp,
      fps,
      duration,
      outMp4,
      outWebp: webpArg,
      withVoice,
      silent,
    });
    console.log(`  ✓ MP4 listo para publicar: ${outMp4}\n`);
  }
}

main().catch((err) => {
  console.error("Error de modulo-explainer:", err.message || err);
  process.exit(1);
});
