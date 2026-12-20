#!/usr/bin/env node
/**
 * modulo-explainer · core/build-film.mjs
 * One-Command End-to-End Film Pipeline:
 * 1. Runs dual-aspect (or target-aspect) Readcheck QA on the HTML scene.
 * 2. Extracts window.EXPLAINER_META (duration, narration, events, bgm).
 * 3. Generates neural TTS + word-aligned .srt captions (if narration is defined & --with-voice is set)
 *    and mixes procedural Foley SFX + sidechain-ducked BGM to -14 LUFS WAV.
 * 4. Renders deterministic H.264 MP4 + optional animated WebP + static poster.
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { startStaticServer, REPO_ROOT, isDirectCliRun, resolvePythonBin } from "./render/server.mjs";
import { launchHeadlessBrowser, resolveTargetUrl } from "./render/browser.mjs";
import { runReadcheck } from "./render/readcheck.mjs";
import { renderExplainer } from "./render/render-video.mjs";
import { toSpokenText, restoreDisplaySrt } from "./audio/pronunciation.mjs";

export async function buildCompleteFilm({
  target,
  aspect = "16:9",
  fps = 30,
  outMp4,
  outWebp = null,
  outPoster = null,
  withVoice = true,
  bgmOverride = null,
  skipQa = false,
  voice = null,
} = {}) {
  const browser = await launchHeadlessBrowser();
  try {
    if (!skipQa) {
      const qa = await runReadcheck({ target, aspects: [aspect], samples: 6, browserInstance: browser });
      if (!qa.passed) {
        throw new Error(`La revisión (readcheck) falló para ${target} (${aspect}):\n` + JSON.stringify(qa.aspects[aspect].issues, null, 2));
      }
    }

    // Inspect scene metadata
    const resolved = resolveTargetUrl(target, "", REPO_ROOT);
    const srv = await startStaticServer({ rootDir: REPO_ROOT, extraMount: resolved.extraMount });
    let meta;
    try {
      const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
      const page = await ctx.newPage();
      const extraQ = resolved.extraQuery ? `&${resolved.extraQuery}` : "";
      await page.goto(`${srv.baseUrl}${resolved.urlPath}?aspect=${encodeURIComponent(aspect)}&capture=1${extraQ}`, {
        waitUntil: "networkidle",
      });
      await page.waitForFunction(() => window.READY === true, null, { timeout: 12000 });
      meta = await page.evaluate(() => ({
        ...(window.EXPLAINER_META || {}),
        duration: window.DUR || (window.EXPLAINER_META && window.EXPLAINER_META.duration) || 12,
        events: window.EV || (window.EXPLAINER_META && window.EXPLAINER_META.events) || [],
      }));
      await ctx.close();
    } finally {
      await srv.close();
    }

    const tmpWork = fs.mkdtempSync(path.join(os.tmpdir(), "explainer-film-"));
    let mixWav = null;
    try {
      let voiceWav = null;
      let voiceUsed = null;
      if (withVoice && meta.narration) {
        voiceWav = path.join(tmpWork, "voice.wav");
        const outSrt = outMp4 ? outMp4.replace(/\.mp4$/i, ".srt") : path.join(tmpWork, "captions.srt");
        const pyBin = resolvePythonBin();
        // La voz sale del idioma del texto narrado (--lang auto): muchas plantillas narran en inglés
        // y la voz es-MX las leía mal. Si la escena fija meta.lang, o el usuario pasa una voz
        // (opción `voice` / --voice, o meta.voice), se respeta.
        const explicitVoice = voice || (typeof meta.voice === "string" && meta.voice.trim()) || null;
        const ttsArgs = [
          path.join(REPO_ROOT, "core/audio/tts_align.py"),
          "--text",
          // Lo que se oye: grafías fonéticas para es-MX («Expléiner», «desarrolladores»).
          toSpokenText(meta.narration),
          "--lang",
          meta.lang || "auto",
          "--out-wav",
          voiceWav,
          "--out-srt",
          outSrt,
        ];
        if (explicitVoice) ttsArgs.push("--voice", explicitVoice);
        const ttsOut = execFileSync(pyBin, ttsArgs, { stdio: ["ignore", "pipe", "pipe"] }).toString();
        // Lo que se lee: el .srt sale de las palabras del TTS, así que se regresa a la forma escrita
        // («Módulo Explainer») para que los subtítulos coincidan con la pantalla.
        if (fs.existsSync(outSrt)) {
          fs.writeFileSync(outSrt, restoreDisplaySrt(fs.readFileSync(outSrt, "utf-8")));
        }
        try {
          voiceUsed = JSON.parse(ttsOut.trim().split("\n").pop());
        } catch {
          voiceUsed = null;
        }
      }

      if (outMp4) {
        mixWav = path.join(tmpWork, "mix.wav");
        const eventsPath = path.join(tmpWork, "events.json");
        fs.writeFileSync(eventsPath, JSON.stringify(meta.events || []));
        const mixArgs = [
          path.join(REPO_ROOT, "core/audio/mix_master.py"),
          "--duration",
          String(meta.duration),
          "--bgm",
          bgmOverride || meta.bgm || "editorial_pulse",
          "--events-json",
          eventsPath,
          "--out",
          mixWav,
        ];
        if (voiceWav && fs.existsSync(voiceWav)) {
          mixArgs.push("--voice", voiceWav);
        }
        execFileSync(resolvePythonBin(), mixArgs, { stdio: "pipe" });
      }

      const res = await renderExplainer({
        target,
        aspect,
        fps,
        duration: meta.duration,
        outMp4,
        outWebp,
        outPoster,
        audioPath: mixWav,
        browserInstance: browser,
      });

      const voiceInfo = voiceUsed ? { engine: voiceUsed.engine, voice: voiceUsed.voice, lang: voiceUsed.lang } : null;
      return { ok: true, id: meta.id, duration: meta.duration, aspect, outMp4, outWebp, outPoster, voice: voiceInfo };
    } finally {
      fs.rmSync(tmpWork, { recursive: true, force: true });
    }
  } finally {
    await browser.close();
  }
}

if (isDirectCliRun(import.meta.url)) {
  const args = process.argv.slice(2);
  if (!args.length || args.includes("--help")) {
    console.log(`Uso: node core/build-film.mjs <estilo-o-html> --out <video.mp4> [--aspect 16:9|9:16] [--fps 30] [--no-voice] [--voice <voz-edge-tts>] [--webp <vista.webp>] [--poster <portada.webp>]`);
    process.exit(0);
  }
  const getOpt = (f, d = null) => {
    const i = args.indexOf(f);
    return i >= 0 && i + 1 < args.length ? args[i + 1] : d;
  };
  const protegida = path.join(REPO_ROOT, "muestras") + path.sep;
  for (const f of ["--out", "--webp", "--poster"]) {
    const v = getOpt(f);
    if (v && path.resolve(v).startsWith(protegida) && !process.env.MODULO_ACTUALIZAR_MUESTRAS) {
      console.error(`No escribo en muestras/ (${v}). Usa salida/ o define MODULO_ACTUALIZAR_MUESTRAS=1 si de verdad quieres reemplazar las muestras.`);
      process.exit(2);
    }
  }
  buildCompleteFilm({
    target: args[0],
    aspect: getOpt("--aspect", "16:9"),
    fps: Number(getOpt("--fps", "30")),
    outMp4: getOpt("--out"),
    outWebp: getOpt("--webp"),
    outPoster: getOpt("--poster"),
    withVoice: !args.includes("--no-voice"),
    bgmOverride: getOpt("--bgm"),
    skipQa: args.includes("--skip-qa"),
    voice: getOpt("--voice"),
  })
    .then((r) => console.log(JSON.stringify(r)))
    .catch((e) => {
      console.error("No se pudo armar el video:", e.message);
      process.exit(1);
    });
}
