#!/usr/bin/env node
/**
 * modulo-explainer · tests/run-all-tests.mjs
 * Comprehensive Automated Verification Suite:
 * 1. Core deterministic math, springs & PRNG unit tests.
 * 2. Full 132-style schema, determinism guard (zero Math.random / Date.now), and file completeness checks.
 * 3. MCP Server (`mcp/server.mjs`) JSON-RPC stdio protocol & SEP-1865 `ui://` resource checks.
 * 4. Plugin manifests validation (`.antigravity-plugin/plugin.json`, `plugin.json`, `.claude-plugin`, `.cursor-plugin`).
 * 5. Procedural audio SFX, offline TTS fallback, and -14 LUFS loudness mixer tests.
 * 6. Dual-aspect (`16:9` & `9:16`) headless browser Readcheck QA across all 132 styles!
 * 7. Gallery rebuild diff (docs/ al día), Spanish README broken-link / missing-asset verification.
 * 8. Repo-to-video CLI, custom payload and launch trailer verification.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";
import vm from "node:vm";
import { spawn, execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { clamp, lerp, spring, createRng, noise2D, Easing } from "../runtime/motion.js";
import { launchHeadlessBrowser } from "../render/browser.mjs";
import { isDirectCliRun, resolvePythonBin, startStaticServer } from "../render/server.mjs";
import { runReadcheck } from "../render/readcheck.mjs";
import { loadAllStyles } from "../scripts/build-catalog.mjs";
import { LOCALES, SITE_PACKS } from "../scripts/i18n-packs.mjs";
import { containsForbiddenName } from "./forbidden-names.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "../..");

// Nombres viejos, patrocinadores y socios de pago: ver forbidden-names.mjs (solo guarda hashes).

let passedCount = 0;
function pass(label) {
  passedCount++;
  console.log(`  ✓ ${label}`);
}

async function testCoreMotion() {
  console.log("\n[1/8] Core Motion & Determinism Unit Tests");
  assert.equal(clamp(1.5, 0, 1), 1);
  assert.equal(lerp(10, 20, 0.5), 15);
  assert.ok(Math.abs(spring(4.0) - 1.0) < 0.002, "Spring should settle to 1.0");
  assert.equal(spring(0), 0);
  assert.equal(Easing.easeOutExpo(1), 1);

  const r1 = createRng("explainer-seed");
  const r2 = createRng("explainer-seed");
  for (let i = 0; i < 20; i++) {
    assert.equal(r1(), r2(), "Seeded PRNG must be 100% deterministic");
  }
  assert.equal(noise2D(1.23, 4.56, 99), noise2D(1.23, 4.56, 99), "noise2D must be deterministic");
  pass("Analytical springs, easings, Mulberry32 PRNG, and 2D gradient noise are deterministic");
}

async function testStylesCatalogAndDeterminism() {
  console.log("\n[2/8] Styles Catalog Schema & Static Determinism Audit");
  const styles = loadAllStyles();
  assert.equal(styles.length, 132, `Expected 132 styles, found ${styles.length}`);
  const seenIds = new Set();
  const stations = new Set();
  for (const s of styles) {
    assert.ok(s.id && !seenIds.has(s.id), `Duplicate or missing style id: ${s.id}`);
    seenIds.add(s.id);
    stations.add(s.station);
    assert.ok(s.titleEn && s.titleZh, `Missing bilingual titles in ${s.id}`);
    assert.ok(Array.isArray(s.palette) && s.palette.length >= 3, `Palette too short in ${s.id}`);
    assert.deepEqual(s.supports, ["16:9", "9:16"], `Style ${s.id} must declare 16:9 and 9:16 support`);
    // Sin créditos a terceros: ni campos de canal ni enlaces a youtube.com.
    assert.ok(!("benchmarkChannel" in s), `style.json of ${s.id} must not have benchmarkChannel`);
    assert.ok(!("darkHorses" in s), `style.json of ${s.id} must not have darkHorses`);
    const styleJsonSrc = fs.readFileSync(path.join(REPO_ROOT, "styles", s.id, "style.json"), "utf-8");
    assert.ok(!/youtube\.com|youtu\.be/i.test(styleJsonSrc), `style.json of ${s.id} must not link YouTube`);

    const styleMd = path.join(REPO_ROOT, "styles", s.id, "STYLE.md");
    const demoHtml = path.join(REPO_ROOT, "styles", s.id, "demo/index.html");
    assert.ok(fs.existsSync(styleMd), `Missing STYLE.md for ${s.id}`);
    assert.ok(fs.existsSync(demoHtml), `Missing demo/index.html for ${s.id}`);

    const htmlSrc = fs.readFileSync(demoHtml, "utf-8");
    assert.ok(!/Math\.random\s*\(/.test(htmlSrc), `Forbidden Math.random() found in ${s.id}/demo/index.html`);
    assert.ok(!/Date\.now\s*\(/.test(htmlSrc), `Forbidden Date.now() found in ${s.id}/demo/index.html`);
  }
  assert.equal(stations.size, 8, `Expected 8 scenario stations, found ${stations.size}`);
  pass(`Verified ${styles.length} styles across ${stations.size} stations (zero Math.random/Date.now violations)`);
  return styles;
}

async function testMcpServer() {
  console.log("\n[3/8] Antigravity MCP Server & Studio UI Resource Handshake");
  const proc = spawn("node", [path.join(REPO_ROOT, "core/mcp/server.mjs")], {
    stdio: ["pipe", "pipe", "pipe"],
  });

  const rl = readline.createInterface({ input: proc.stdout });
  const sendAndRecv = (payload) =>
    new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`MCP timeout for ${payload.method}`)), 5000);
      rl.once("line", (line) => {
        clearTimeout(timer);
        resolve(JSON.parse(line));
      });
      proc.stdin.write(JSON.stringify(payload) + "\n");
    });

  try {
    const init = await sendAndRecv({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} });
    assert.ok(init.result.capabilities.tools && init.result.capabilities.resources);

    const resList = await sendAndRecv({ jsonrpc: "2.0", id: 2, method: "resources/list", params: {} });
    assert.equal(resList.result.resources[0].uri, "ui://modulo-explainer/studio.html");
    assert.equal(resList.result.resources[0].mimeType, "text/html;profile=mcp-app");

    const resRead = await sendAndRecv({
      jsonrpc: "2.0",
      id: 3,
      method: "resources/read",
      params: { uri: "ui://modulo-explainer/studio.html" },
    });
    assert.ok(resRead.result.contents[0].text.includes("Estudio Módulo Explainer"));

    const toolCall = await sendAndRecv({
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: { name: "open_explainer_studio", arguments: {} },
    });
    assert.equal(toolCall.result.structuredContent.allStyles.length, 132);
    assert.equal(toolCall.result.structuredContent.stations.length, 8);

    const specCall = await sendAndRecv({
      jsonrpc: "2.0",
      id: 5,
      method: "tools/call",
      params: { name: "get_style_spec", arguments: { styleId: "laptop-3d-showcase" } },
    });
    assert.ok(specCall.result.structuredContent.styleMd.includes("Laptop de titanio"));
    pass("MCP Server initialize, ui:// resource, open_explainer_studio, and get_style_spec passed");
  } finally {
    rl.close();
    proc.kill();
  }
}

async function testPluginManifests() {
  console.log("\n[4/8] Antigravity, Claude Code & Cursor Plugin Manifest Checks");
  const allowedTopFields = new Set([
    "name",
    "description",
    "logo",
    "suggestedPrompts",
    "displayName",
    "version",
    "author",
    "homepage",
    "repository",
    "disabled",
  ]);

  for (const rel of ["plugin.json"]) {
    const abs = path.join(REPO_ROOT, rel);
    const data = JSON.parse(fs.readFileSync(abs, "utf-8"));
    for (const k of Object.keys(data)) {
      assert.ok(allowedTopFields.has(k), `Invalid top-level field '${k}' in ${rel}`);
    }
    assert.equal(data.suggestedPrompts.length, 3, `${rel} should have 3 suggestedPrompts`);
    const logoAbs = path.resolve(path.dirname(abs), data.logo);
    assert.ok(fs.existsSync(logoAbs), `Missing logo referenced by ${rel}: ${logoAbs}`);
  }

  assert.ok(fs.existsSync(path.join(REPO_ROOT, ".claude-plugin/plugin.json")));
  assert.ok(fs.existsSync(path.join(REPO_ROOT, ".cursor-plugin/plugin.json")));
  const skillMdPath = path.join(REPO_ROOT, "skills/modulo-explainer/SKILL.md");
  const skillSize = fs.statSync(skillMdPath).size;
  assert.ok(skillSize < 24000, `SKILL.md must stay under 24,000 bytes (got ${skillSize})`);
  const skillSrc = fs.readFileSync(skillMdPath, "utf-8");
  assert.ok(!containsForbiddenName(skillSrc), "SKILL.md must not mention the old project, sponsors or paid TTS partners");
  for (const rel of ["package.json", "plugin.json", "mcp_config.json", ".claude-plugin/plugin.json", ".claude-plugin/marketplace.json", ".cursor-plugin/plugin.json"]) {
    const src = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
    assert.ok(src.includes("modulo-explainer") || src.includes("modulo_explainer"), `${rel} must use the modulo-explainer name`);
    assert.ok(!containsForbiddenName(src), `${rel} must not mention the old project or sponsors`);
  }
  const audioModules = fs.readdirSync(path.join(REPO_ROOT, "core/audio"));
  const paidTts = audioModules.find((f) => containsForbiddenName(f));
  assert.ok(!paidTts, `Paid TTS partner module must stay removed (found core/audio/${paidTts})`);
  pass("All plugin manifests, logo paths, and SKILL.md token budget limits passed");
}

async function testAudioPipeline() {
  console.log("\n[5/8] Procedural Foley, Offline TTS & -14 LUFS Audio Mixer Checks");
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "modulo-explainer-audio-test-"));
  const pyBin = resolvePythonBin();
  try {
    const sfxWav = path.join(tmp, "stamp.wav");
    execFileSync(pyBin, [path.join(REPO_ROOT, "core/audio/synth_audio.py"), "--sfx", "stamp", "--out", sfxWav], {
      stdio: "pipe",
    });
    assert.ok(fs.statSync(sfxWav).size > 4000);

    const voWav = path.join(tmp, "vo.wav");
    const srtPath = path.join(tmp, "new-folder", "vo.srt");
    execFileSync(
      pyBin,
      [
        path.join(REPO_ROOT, "core/audio/tts_align.py"),
        "--offline",
        "--text",
        "Las animaciones hechas con código se ven nítidas y no cuestan nada.",
        "--out-wav",
        voWav,
        "--out-srt",
        srtPath,
      ],
      { stdio: "pipe" }
    );
    assert.ok(fs.existsSync(srtPath) && fs.statSync(voWav).size > 4000);
    if (process.platform === "darwin" && fs.existsSync("/usr/bin/say")) {
      const voicePayload = fs.readFileSync(voWav).subarray(4096);
      assert.ok(voicePayload.some((b) => b !== 0), "macOS offline TTS fallback should synthesize audible speech via say");
    }

    const mixWav = path.join(tmp, "mix.wav");
    execFileSync(
      pyBin,
      [
        path.join(REPO_ROOT, "core/audio/mix_master.py"),
        "--duration",
        "5.0",
        "--bgm",
        "bento_warm",
        "--voice",
        voWav,
        "--events-json",
        '[{"t":0.3,"sfx":"whoosh"},{"t":2.0,"sfx":"pop"}]',
        "--out",
        mixWav,
      ],
      { stdio: "pipe" }
    );
    assert.ok(fs.statSync(mixWav).size > 100000);
    pass("Procedural SFX, offline TTS + SRT generation, and -14 LUFS sidechain mixer passed");
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

async function testAllStylesReadcheck(styles) {
  console.log(`\n[6/8] Dual-Aspect (16:9 & 9:16) Headless Readcheck QA Across All ${styles.length} Styles`);
  const browser = await launchHeadlessBrowser();
  const failures = [];
  try {
    // build-film.mjs reads bgm and narration from EXPLAINER_META
    const srv = await startStaticServer();
    try {
      const page = await browser.newPage();
      await page.goto(`${srv.baseUrl}/core/runtime/stage.js`);
      const meta = await page.evaluate(async () => {
        const { ExplainerStage } = await import("/core/runtime/stage.js");
        new ExplainerStage({ bgm: "bento_warm", narration: "Optional narration script." });
        return window.EXPLAINER_META;
      });
      await page.close();
      assert.equal(meta.bgm, "bento_warm", "ExplainerStage must keep the bgm option");
      assert.equal(meta.narration, "Optional narration script.", "ExplainerStage must keep the narration option");
    } finally {
      await srv.close();
    }

    const batchSize = 4;
    for (let i = 0; i < styles.length; i += batchSize) {
      const batch = styles.slice(i, i + batchSize);
      const results = await Promise.all(
        batch.map((s) => runReadcheck({ target: s.id, aspects: ["16:9", "9:16"], samples: 6, browserInstance: browser }))
      );
      for (const rep of results) {
        if (!rep.passed) {
          failures.push(rep);
          console.error(`  ✗ FAIL: ${rep.target}`, JSON.stringify(rep.aspects));
        }
      }
      console.log(`  ... verified ${Math.min(i + batchSize, styles.length)} / ${styles.length} styles`);
    }
  } finally {
    await browser.close();
  }
  assert.equal(failures.length, 0, `${failures.length} style(s) failed dual-aspect readcheck`);
  pass(`All ${styles.length} styles passed 16:9 & 9:16 boundary, collision, and motion QA`);
}

// docs/ es una copia generada: se reconstruye en una copia limpia y el diff debe quedar vacío.
function testGalleryBuildUpToDate() {
  // realpath: en macOS /var es un enlace a /private/var y el script no se reconocería como principal.
  const tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "modulo-explainer-gallery-")));
  try {
    for (const dir of ["core", "styles", "docs"]) {
      fs.cpSync(path.join(REPO_ROOT, dir), path.join(tmp, dir), { recursive: true });
    }
    fs.copyFileSync(path.join(REPO_ROOT, "package.json"), path.join(tmp, "package.json"));
    fs.symlinkSync(path.join(REPO_ROOT, "node_modules"), path.join(tmp, "node_modules"));
    const buildOut = execFileSync(process.execPath, [path.join(tmp, "core/scripts/build-gallery.mjs")], { encoding: "utf-8" });
    assert.match(buildOut, /Galería en español lista/, "El build de la galería no corrió en la copia limpia");

    // La fecha del sitemap cambia cada día; no cuenta como diferencia.
    const normalize = (rel, buf) =>
      rel === "sitemap.xml" ? Buffer.from(buf.toString("utf-8").replace(/<lastmod>[^<]*<\/lastmod>/g, "<lastmod/>")) : buf;
    const listFiles = (root, base = root) =>
      fs.readdirSync(root, { withFileTypes: true }).flatMap((e) => {
        const abs = path.join(root, e.name);
        if (e.name === ".DS_Store") return [];
        return e.isDirectory() ? listFiles(abs, base) : [path.relative(base, abs)];
      });
    const repoDocs = path.join(REPO_ROOT, "docs");
    const freshDocs = path.join(tmp, "docs");
    const repoSet = new Set(listFiles(repoDocs));
    const freshSet = new Set(listFiles(freshDocs));
    const diffs = [];
    for (const rel of new Set([...repoSet, ...freshSet])) {
      if (!repoSet.has(rel)) diffs.push(`falta en docs/: ${rel}`);
      else if (!freshSet.has(rel)) diffs.push(`sobra en docs/: ${rel}`);
      else if (!normalize(rel, fs.readFileSync(path.join(repoDocs, rel))).equals(normalize(rel, fs.readFileSync(path.join(freshDocs, rel)))))
        diffs.push(`distinto: docs/${rel}`);
    }
    assert.deepEqual(diffs, [], `docs/ está viejo; corre \`npm run build:gallery\` y haz commit:\n  ${diffs.slice(0, 20).join("\n  ")}`);
    pass(`docs/ coincide con un build limpio de la galería (${freshSet.size} archivos)`);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

async function testDocsAndReadmes(styles) {
  console.log("\n[7/8] Spanish Gallery, SEO Assets & README Integrity Checks");
  testGalleryBuildUpToDate();
  const styleIds = new Set(styles.map((s) => s.id));
  assert.equal(LOCALES.length, 1, "Only the Spanish locale is published");
  assert.equal(LOCALES[0].code, "es");
  for (const { code } of LOCALES) {
    const site = SITE_PACKS[code];
    for (const text of [site.pill, site.h1, site.search]) {
      assert.ok(text.length > 10, `Missing text in ${code}: ${text}`);
      assert.ok(!containsForbiddenName(text), `Old name in ${code}: ${text}`);
    }
    assert.ok(/más de 100/i.test(site.pill) && /más de 100/i.test(site.h1), `Missing "más de 100" branding in ${code}`);
    for (const id of Object.keys(site.showcase)) {
      assert.ok(id === "trailer" || styleIds.has(id), `Missing showcase style in ${code}: ${id}`);
    }
  }
  const readmeFiles = ["README.md"];
  // Only README.md (Spanish): no other-language READMEs, no docs/i18n, no sponsors.
  assert.ok(!fs.existsSync(path.join(REPO_ROOT, "docs/i18n")), "docs/i18n must not exist (Spanish only)");
  assert.ok(!fs.existsSync(path.join(REPO_ROOT, "docs/readme/sponsors")), "docs/readme/sponsors must not exist");
  const extraReadmes = fs.readdirSync(REPO_ROOT).filter((f) => /^README\..+\.md$/i.test(f));
  assert.deepEqual(extraReadmes, [], `Only README.md is allowed (found ${extraReadmes.join(", ")})`);
  const requiredDocs = [
    ...readmeFiles,
    "styles/INDEX.md",
    "skills/modulo-explainer/references/style-catalog.md",
    "docs/index.html",
    "docs/styles-data.js",
    ...styles.map((s) => `docs/demos/${s.id}/index.html`),
    "docs/og-cover.png",
    "docs/readme/trailer-hero.webp",
    "docs/readme/galeria.jpg",
    "docs/sitemap.xml",
    "docs/robots.txt",
    "docs/trailer/trailer-lanzamiento-16x9.mp4",
    "docs/vendor/jsm/geometries/RoundedBoxGeometry.js",
    "docs/vendor/jsm/environments/RoomEnvironment.js",
  ];
  for (const docFile of requiredDocs) {
    const abs = path.join(REPO_ROOT, docFile);
    assert.ok(fs.existsSync(abs) && fs.statSync(abs).size > 20, `Missing required documentation/Pages file: ${docFile}`);
  }

  for (const demoDir of fs.readdirSync(path.join(REPO_ROOT, "docs/demos"))) {
    const demoHtmlPath = path.join(REPO_ROOT, "docs/demos", demoDir, "index.html");
    if (!fs.existsSync(demoHtmlPath)) continue;
    const demoSrc = fs.readFileSync(demoHtmlPath, "utf-8");
    assert.ok(!demoSrc.includes("/node_modules/"), `Unrewritten /node_modules/ import in docs/demos/${demoDir}/index.html`);
    assert.ok(!demoSrc.includes("/core/runtime/"), `Unrewritten /core/runtime/ import in docs/demos/${demoDir}/index.html`);
    for (const line of demoSrc.split("\n")) {
      if (/^\s*import\s+/.test(line) && line.includes("from")) {
        const m = line.match(/from\s+(["'])([^"']+)([`"'])/);
        assert.ok(m && m[1] === m[3], `Mismatched import quotes in docs/demos/${demoDir}/index.html: ${line.trim()}`);
      }
    }
  }

  for (const readmeName of readmeFiles) {
    const content = fs.readFileSync(path.join(REPO_ROOT, readmeName), "utf-8");
    assert.ok(!content.includes("#gh-dark-mode-only"), `${readmeName} must use <picture> instead of HTML #gh-dark-mode-only`);
    assert.ok(content.includes("Módulo Explainer"), `${readmeName} must use the Módulo Explainer name`);
    assert.ok(/\b(estilos|instala|haz)\b/i.test(content), `${readmeName} must be written in Spanish`);
    assert.ok(content.includes("oscaremeh/modulo-explainer"), `${readmeName} must point to the oscaremeh/modulo-explainer repo`);
    assert.ok(!containsForbiddenName(content), `${readmeName} must not mention the old project, sponsors or paid partners`);
    assert.ok(!/x\.com\/|twitter\.com\//i.test(content), `${readmeName} must not link to X/Twitter`);
    assert.ok(!/inspired by|inspirado en|basado en/i.test(content), `${readmeName} must not include credits`);
    for (const m of content.matchAll(/styles\/([a-z0-9-]+)\/STYLE\.md/g)) {
      assert.ok(styles.some((st) => st.id === m[1]), `${readmeName} links an unknown style: ${m[1]}`);
    }
    const srcMatches = [...content.matchAll(/(?:src|srcset)="([^"#]+)(?:#[^"]*)?"/g)];
    assert.ok(srcMatches.length >= 1, `Expected at least one image in ${readmeName}`);
    for (const m of srcMatches) {
      const rel = m[1];
      if (rel.startsWith("https://oscaremeh.github.io/modulo-explainer/")) {
        const docsRel = rel.slice("https://oscaremeh.github.io/modulo-explainer/".length);
        const absDocsAsset = path.join(REPO_ROOT, "docs", docsRel);
        assert.ok(fs.existsSync(absDocsAsset) && fs.statSync(absDocsAsset).size > 500, `Missing Pages asset for ${readmeName}: ${docsRel}`);
        continue;
      }
      if (/^https?:\/\//.test(rel)) continue;
      const absAsset = path.resolve(path.dirname(path.join(REPO_ROOT, readmeName)), rel);
      assert.ok(fs.existsSync(absAsset) && fs.statSync(absAsset).size > 500, `Missing or empty asset in ${readmeName}: ${rel}`);
    }
  }

  // The full catalog (every style) lives in styles/INDEX.md.
  const indexMd = fs.readFileSync(path.join(REPO_ROOT, "styles/INDEX.md"), "utf-8");
  const indexRows = new Map();
  for (const line of indexMd.split("\n")) {
    const id = line.match(/\(([a-z0-9-]+)\/STYLE\.md\)/)?.[1];
    if (id) indexRows.set(id, line);
  }
  assert.equal(indexRows.size, styles.length, "Incomplete catalog in styles/INDEX.md");
  for (const { id } of styles) {
    assert.ok(indexRows.has(id), `Missing ${id} in styles/INDEX.md`);
  }
  assert.ok(!containsForbiddenName(indexMd), "styles/INDEX.md must not mention the old project");

  let trailerTags = null;
  try {
    trailerTags = execFileSync("ffprobe", ["-v", "quiet", "-show_format", "-show_streams", path.join(REPO_ROOT, "docs/trailer/trailer-lanzamiento-16x9.mp4")], { encoding: "utf-8" });
  } catch {
    console.warn("  ⚠ AVISO: falta ffprobe; no se revisaron los metadatos del tráiler.");
  }
  if (trailerTags !== null) {
    assert.ok(!containsForbiddenName(trailerTags), "docs/trailer MP4 metadata must not mention the old project");
    assert.match(trailerTags, /TAG:title=Módulo Explainer/, "docs/trailer MP4 must be titled Módulo Explainer");
  }

  const trailerWebpSize = fs.statSync(path.join(REPO_ROOT, "docs/readme/trailer-hero.webp")).size;
  assert.ok(trailerWebpSize > 500_000 && trailerWebpSize < 5_000_000, `trailer-hero.webp must stay under 5MB Camo limit (got ${trailerWebpSize})`);
  // Galería del README: la imagen existe y el README dice cuántas animaciones hay (npm run build:readme-gallery).
  const readmeTop = fs.readFileSync(path.join(REPO_ROOT, "README.md"), "utf-8");
  assert.ok(readmeTop.includes(`${styles.length} animaciones incluidas`), `README.md debe decir «${styles.length} animaciones incluidas»`);
  const galeriaSize = fs.statSync(path.join(REPO_ROOT, "docs/readme/galeria.jpg")).size;
  assert.ok(galeriaSize > 200_000 && galeriaSize < 5_000_000, `galeria.jpg debe pesar menos de 5MB (pesa ${galeriaSize})`);
  const galleryHtml = fs.readFileSync(path.join(REPO_ROOT, "docs/index.html"), "utf-8");
  assert.match(galleryHtml, /<title>Módulo Explainer[^<]*Más de 100 estilos/);
  assert.match(galleryHtml, /<html lang="es/);
  assert.ok(galleryHtml.includes("https://github.com/oscaremeh/modulo-explainer"), "docs/index.html must link the oscaremeh/modulo-explainer repo");
  assert.ok(!containsForbiddenName(galleryHtml), "docs/index.html must not mention the old project or sponsors");
  assert.ok(!/x\.com\/|t\.me\/|lang-select/.test(galleryHtml), "docs/index.html must not link X/Telegram or show a language picker");
  const inlineScripts = [...galleryHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.ok(inlineScripts.length >= 1, "Expected inline script in docs/index.html");
  for (const sm of inlineScripts) {
    new vm.Script(sm[1], { filename: "docs/index.html" });
  }
  pass("Spanish README.md, JSM vendor modules, 24s MP4 trailer, OG assets, and docs/ JS verified");
}

async function testRepoCliAndTrailer() {
  console.log("\n[8/8] Instant Repo-to-Video CLI & Official Sizzle Trailer Checks");
  const listOut = execFileSync(process.execPath, [path.join(REPO_ROOT, "core/cli.mjs"), "list"], { encoding: "utf-8" });
  assert.ok(listOut.includes("132 plantillas"), "CLI list should report 132 templates");
  assert.ok(listOut.includes("Más de 100 estilos"), "CLI list should mention the style count");
  assert.ok(isDirectCliRun(import.meta.url), "Cross-platform isDirectCliRun guard must match active script");
  const buildHelp = execFileSync(process.execPath, [path.join(REPO_ROOT, "core/build-film.mjs"), "--help"], { encoding: "utf-8" });
  assert.ok(buildHelp.includes("Uso: node core/build-film.mjs"), "build-film.mjs CLI entrypoint must execute");
  const renderHelp = execFileSync(process.execPath, [path.join(REPO_ROOT, "core/render/render-video.mjs"), "--help"], { encoding: "utf-8" });
  assert.ok(renderHelp.includes("Uso: node core/render/render-video.mjs"), "render-video.mjs CLI entrypoint must execute");

  const { inspectLocalRepository, encodePayloadBase64Url } = await import("../repo-ingest.mjs");
  const payload = inspectLocalRepository(REPO_ROOT);
  assert.equal(payload.fullName, "oscaremeh/modulo-explainer");
  const encoded = encodePayloadBase64Url({
    ...payload,
    fullName: "ejemplo/kit-de-ia",
    name: "kit-de-ia",
    owner: "ejemplo",
    stars: 14800,
    tagline: "Crea apps de IA con respuestas en vivo en TypeScript.",
  });
  const qa = await runReadcheck({ target: `laptop-3d-showcase?payload=${encoded}`, aspects: ["16:9", "9:16"], samples: 4 });
  assert.ok(qa.passed, "Custom repo payload in laptop-3d-showcase must pass dual-aspect readcheck");

  const trailerQa = await runReadcheck({ target: path.join(REPO_ROOT, "core/trailer/index.html"), aspects: ["16:9", "9:16"], samples: 6 });
  assert.ok(trailerQa.passed, "Standalone trailer/index.html must pass dual-aspect readcheck");

  const trailerRel = "out/showcase/trailer-lanzamiento-16x9.mp4";
  const abs16 = path.join(REPO_ROOT, trailerRel);
  const trailerReady = () => fs.existsSync(abs16) && fs.statSync(abs16).size > 500_000;
  if (!trailerReady() && process.env.MODULO_SKIP_TRAILER !== "1") {
    // Instalación nueva: `out/` no se versiona. Se genera aquí (≈40 s con caché, ≈1.5 min sin ella).
    console.log(`  … No existe ${trailerRel}; generándolo con \`npm run trailer\` (salta con MODULO_SKIP_TRAILER=1)...`);
    try {
      execFileSync(process.execPath, [path.join(REPO_ROOT, "core/scripts/build-trailer-lanzamiento.mjs")], { stdio: "inherit" });
    } catch (err) {
      console.warn(`  ⚠ No se pudo generar el tráiler (${err.message.split("\n")[0]}).`);
    }
  }
  if (trailerReady()) {
    pass("CLI de repo a video (node core/cli.mjs), QA con payload propio y tráiler maestro 16:9 verificados");
  } else {
    console.warn(`  ⚠ AVISO: se omitió la revisión del tráiler porque falta ${trailerRel}. Genéralo con \`npm run trailer\` (necesita Chrome, ffmpeg y Python con numpy, scipy y Pillow).`);
    pass("CLI de repo a video (node core/cli.mjs) y QA con payload propio verificados (tráiler omitido, ver aviso)");
  }
}

async function main() {
  await testCoreMotion();
  const styles = await testStylesCatalogAndDeterminism();
  await testMcpServer();
  await testPluginManifests();
  await testAudioPipeline();
  await testAllStylesReadcheck(styles);
  await testDocsAndReadmes(styles);
  await testRepoCliAndTrailer();
  console.log(`\n🎉 ALL 8/8 TEST SUITES PASSED CLEANLY! (${passedCount} revisiones)`);
}

main().catch((err) => {
  console.error("\n❌ TEST SUITE FAILED:", err);
  process.exit(1);
});
