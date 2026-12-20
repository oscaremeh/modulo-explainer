#!/usr/bin/env node
/**
 * modulo-explainer · scripts/build-readme-assets.mjs
 * Genera:
 * 1. Tarjetas animadas `.webp` de 4 actos (`docs/cards/<id>.webp`).
 * 2. Encabezados de cada categoría (`docs/readme/stations/<categoría>-es-{dark,light}.webp`).
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { startStaticServer, REPO_ROOT } from "../render/server.mjs";
import { launchHeadlessBrowser } from "../render/browser.mjs";
import { loadAllStyles, groupByStation } from "./build-catalog.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const README_ASSETS = path.join(REPO_ROOT, "docs/readme");
const CARDS_DIR = path.join(REPO_ROOT, "docs/cards");
const STATIONS_DIR = path.join(README_ASSETS, "stations");

const STATION_SUBS = {
  "01-product-launch": "Lanzamientos de hardware en 3D, recorridos de apps, precios y metas de crecimiento",
  "02-viral-shorts": "Ganchos al ritmo de la música, hilos de redes, trivias y retos de 30 días",
  "03-ai-tech": "Flujos con IA, antes y después, negocios extra y herramientas para equipos de una persona",
  "04-documentary": "Líneas de tiempo, radar de vuelos, escenas de crimen en 3D y tableros de pistas",
  "05-finance-maps": "Interés compuesto, inflación, mapas con reflector y fronteras que cambian",
  "06-science-3d": "Torres de dinero en 3D, biología celular, hoyos negros y máquinas por dentro",
  "07-courses-books": "Historia ilustrada, ensayos en tinta, la regla 80/20 y fichas de dominó",
  "08-creative-brand": "Vidrio líquido, recortes de papel, tipografía suiza y shaders fluidos",
};

function pngToWebp(inPng, outWebp, width = 0, quality = 90) {
  const py = `
import sys
from PIL import Image
im = Image.open(sys.argv[1]).convert("RGBA")
w = int(sys.argv[3])
if w > 0 and im.width != w:
    h = round(im.height * (w / im.width))
    im = im.resize((w, h), Image.Resampling.LANCZOS)
im.save(sys.argv[2], format="WEBP", quality=int(sys.argv[4]), method=4)
`;
  execFileSync("python3", ["-c", py, inPng, outWebp, String(width), String(quality)]);
}

function framesToAnimatedWebp(framesDir, outWebp, width = 600, durMs = 85) {
  const py = `
import glob, os, sys
from PIL import Image
files = sorted(glob.glob(os.path.join(sys.argv[1], "f_*.jpg")))
tw = int(sys.argv[3])
dur = int(sys.argv[4])
imgs = []
for f in files:
    im = Image.open(f).convert("RGB")
    if tw > 0 and im.width != tw:
        th = round(im.height * (tw / im.width))
        im = im.resize((tw, th), Image.Resampling.LANCZOS)
    imgs.append(im)
imgs[0].save(
    sys.argv[2],
    format="WEBP",
    save_all=True,
    append_images=imgs[1:],
    duration=dur,
    loop=0,
    quality=74,
    method=3,
)
`;
  execFileSync("python3", ["-c", py, framesDir, outWebp, String(width), String(durMs)]);
}

async function renderStyleCard(browser, baseUrl, style, force = false) {
  const outWebp = path.join(CARDS_DIR, `${style.id}.webp`);
  if (!force && fs.existsSync(outWebp) && fs.statSync(outWebp).size > 5000) {
    return;
  }

  const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 0.5 });
  const page = await ctx.newPage();
  const url = `${baseUrl}/styles/${style.id}/demo/index.html?aspect=16:9&capture=1`;
  await page.goto(url, { waitUntil: "networkidle", timeout: 25000 });
  await page.waitForFunction(() => window.READY === true && typeof window.seekTo === "function", null, { timeout: 12000 });

  const dur = await page.evaluate(() => window.DUR || 20);
  const windows = [
    [dur * 0.08, dur * 0.20],
    [dur * 0.32, dur * 0.44],
    [dur * 0.58, dur * 0.70],
    [dur * 0.80, dur * 0.92],
  ];
  const timestamps = [];
  for (const [a, b] of windows) {
    for (let k = 0; k < 10; k++) {
      timestamps.push(a + (k / 9) * (b - a));
    }
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `card-${style.id}-`));
  try {
    for (let i = 0; i < timestamps.length; i++) {
      await page.evaluate((t) => window.seekTo(t), timestamps[i]);
      const buf = await page.screenshot({ type: "jpeg", quality: 86 });
      fs.writeFileSync(path.join(tmpDir, `f_${String(i).padStart(3, "0")}.jpg`), buf);
    }
    framesToAnimatedWebp(tmpDir, outWebp, 600, 85);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
    await ctx.close();
  }
}

async function renderStationBanners(browser, stations) {
  fs.mkdirSync(STATIONS_DIR, { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 88 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();

  for (let idx = 0; idx < stations.length; idx++) {
    const st = stations[idx];
    const num = String(idx + 1).padStart(2, "0");
    const total = String(stations.length).padStart(2, "0");

    for (const lang of ["es"]) {
      for (const theme of ["dark", "light"]) {
        const isDark = theme === "dark";
        const bg = isDark ? "#0C0C0E" : "#F6F5F1";
        const border = isDark ? "rgba(255,255,255,0.10)" : "rgba(20,20,19,0.11)";
        const text = isDark ? "#FAFAFA" : "#141413";
        const muted = isDark ? "#8E8E96" : "#6B6A65";
        const mono = isDark ? "#71717A" : "#8A8881";
        const title = st.titleEn;
        const sub = STATION_SUBS[st.id] || "";
        const countLabel = `${st.styles.length} estilos`;

        const html = `<!DOCTYPE html><html><body style="margin:0;padding:4px;background:transparent;font-family:Inter,-apple-system,'PingFang SC',sans-serif;-webkit-font-smoothing:antialiased;">
          <div style="height:78px;border-radius:10px;background:${bg};border:1px solid ${border};padding:0 26px;display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:baseline;gap:18px;">
              <span style="color:${mono};font-size:13px;font-weight:500;letter-spacing:0.06em;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">${num} / ${total}</span>
              <span style="color:${text};font-size:21px;font-weight:600;letter-spacing:-0.025em;">${title}</span>
              <span style="color:${muted};font-size:13.5px;font-weight:400;">${sub}</span>
            </div>
            <span style="color:${mono};font-size:12.5px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">${countLabel} →</span>
          </div>
        </body></html>`;

        await page.setContent(html, { waitUntil: "load" });
        const tmpPng = path.join(os.tmpdir(), `st-${st.id}-${lang}-${theme}.png`);
        await page.screenshot({ path: tmpPng, omitBackground: true });
        pngToWebp(tmpPng, path.join(STATIONS_DIR, `${st.id}-${lang}-${theme}.webp`), 1600, 92);
        fs.unlinkSync(tmpPng);
      }
    }
  }
  await ctx.close();
}

async function main() {
  const force = process.argv.includes("--force");
  fs.mkdirSync(CARDS_DIR, { recursive: true });
  fs.mkdirSync(STATIONS_DIR, { recursive: true });

  const styles = loadAllStyles();
  const stations = groupByStation(styles);
  const srv = await startStaticServer({ rootDir: REPO_ROOT });
  const browser = await launchHeadlessBrowser();

  try {
    console.log(`Revisando las tarjetas animadas de ${styles.length} estilos...`);
    const concurrency = 4;
    for (let i = 0; i < styles.length; i += concurrency) {
      const batch = styles.slice(i, i + concurrency);
      await Promise.all(batch.map((s) => renderStyleCard(browser, srv.baseUrl, s, force)));
    }

    console.log(`Generando ${stations.length} × 2 encabezados de categoría...`);
    await renderStationBanners(browser, stations);

    console.log("¡Listas todas las imágenes del README!");
  } finally {
    await browser.close();
    await srv.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
