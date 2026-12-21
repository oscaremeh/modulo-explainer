#!/usr/bin/env node
/**
 * modulo-explainer · scripts/build-readme-gallery.mjs
 * Arma `docs/readme/galeria.jpg`: una sola imagen con TODAS las animaciones del repo.
 * Cada miniatura es un fotograma de su tarjeta (`docs/cards/<id>.webp`) y lleva debajo
 * el nombre de la galería (`titleEn` de `styles/<id>/style.json`), agrupadas por categoría.
 *
 * Rehazla cuando agregues animaciones:  npm run build:readme-gallery
 * (si falta la tarjeta de una animación nueva, primero corre `npm run build:cards`).
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { REPO_ROOT } from "../render/server.mjs";
import { launchHeadlessBrowser } from "../render/browser.mjs";
import { loadAllStyles, groupByStation } from "./build-catalog.mjs";

export const GALLERY_REL = "docs/readme/galeria.jpg";
const OUT = path.join(REPO_ROOT, GALLERY_REL);
const CARDS_DIR = path.join(REPO_ROOT, "docs/cards");
const COLS = 6;
const WIDTH = 1800;
// Fotograma de la tarjeta (0–1): a esta altura la escena ya está completa.
const FRAME_POS = 0.62;

function escapeHtml(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}

/** Saca un fotograma de cada tarjeta animada y lo guarda como JPG en `dir`. */
function extractFrames(ids, dir) {
  const py = `
import os, sys
from PIL import Image
cards, out, pos = sys.argv[1], sys.argv[2], float(sys.argv[3])
for sid in sys.argv[4:]:
    im = Image.open(os.path.join(cards, sid + ".webp"))
    n = getattr(im, "n_frames", 1)
    im.seek(min(n - 1, int(n * pos)))
    im.convert("RGB").save(os.path.join(out, sid + ".jpg"), quality=90)
`;
  execFileSync("python3", ["-c", py, CARDS_DIR, dir, String(FRAME_POS), ...ids]);
}

function buildHtml(stations, total, frameDir) {
  const img = (id) => `data:image/jpeg;base64,${fs.readFileSync(path.join(frameDir, `${id}.jpg`)).toString("base64")}`;
  const sections = stations
    .map(
      (st) => `
    <section>
      <h2>${escapeHtml(st.titleEn)} <span>${st.styles.length}</span></h2>
      <div class="grid">${st.styles
        .map(
          (s) => `
        <figure><img src="${img(s.id)}" alt=""><figcaption>${escapeHtml(s.titleEn)}</figcaption></figure>`,
        )
        .join("")}
      </div>
    </section>`,
    )
    .join("");
  return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; }
  body { width: ${WIDTH}px; background: #0C0C0E; color: #FAFAFA; padding: 56px 48px 40px;
    font-family: Inter, -apple-system, "Helvetica Neue", sans-serif; -webkit-font-smoothing: antialiased; }
  header { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 36px; }
  header h1 { font-size: 64px; font-weight: 700; letter-spacing: -0.03em; }
  header h1 b { color: #D97757; }
  header p { font-size: 24px; color: #8E8E96; }
  section { margin-bottom: 34px; }
  h2 { font-size: 26px; font-weight: 600; margin-bottom: 16px; padding-bottom: 10px;
    border-bottom: 1px solid rgba(255,255,255,0.12); }
  h2 span { color: #8E8E96; font-weight: 500; margin-left: 8px; }
  .grid { display: grid; grid-template-columns: repeat(${COLS}, 1fr); gap: 22px 18px; }
  figure img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 10px; display: block;
    border: 1px solid rgba(255,255,255,0.10); }
  figcaption { margin-top: 9px; font-size: 19px; line-height: 1.25; color: #E4E4E7;
    display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
  footer { margin-top: 8px; font-size: 20px; color: #71717A; text-align: right; }
</style></head><body>
  <header><h1><b>${total}</b> animaciones incluidas</h1><p>Módulo Explainer · galería completa</p></header>
  ${sections}
  <footer>github.com/oscaremeh/modulo-explainer</footer>
</body></html>`;
}

export async function buildReadmeGallery() {
  const styles = loadAllStyles();
  const missing = styles.filter((s) => !fs.existsSync(path.join(CARDS_DIR, `${s.id}.webp`))).map((s) => s.id);
  if (missing.length) {
    throw new Error(`Faltan tarjetas en docs/cards/ (corre npm run build:cards): ${missing.join(", ")}`);
  }
  const stations = groupByStation(styles);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "galeria-readme-"));
  const browser = await launchHeadlessBrowser();
  try {
    extractFrames(styles.map((s) => s.id), tmp);
    const ctx = await browser.newContext({ viewport: { width: WIDTH, height: 1000 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.setContent(buildHtml(stations, styles.length, tmp), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const png = path.join(tmp, "galeria.png");
    await page.screenshot({ path: png, fullPage: true });
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    execFileSync("python3", [
      "-c",
      "import sys\nfrom PIL import Image\nImage.open(sys.argv[1]).convert('RGB').save(sys.argv[2], 'JPEG', quality=82, optimize=True, progressive=True)",
      png,
      OUT,
    ]);
  } finally {
    await browser.close();
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  return { total: styles.length, out: OUT };
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  buildReadmeGallery()
    .then(({ total }) => console.log(`✓ ${GALLERY_REL} lista: ${total} animaciones.`))
    .catch((err) => {
      console.error(err.message || err);
      process.exit(1);
    });
}
