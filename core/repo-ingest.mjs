/**
 * modulo-explainer · core/repo-ingest.mjs
 * Lee los datos de un repo o de una liga para `node core/cli.mjs <repo-o-liga>`, sin configurar nada:
 * - Acepta `dueño/repo`, `https://github.com/dueño/repo`, una carpeta local (`.` o `/ruta`) o cualquier liga HTTPS.
 * - Saca el nombre, el lema, las estrellas, el lenguaje principal, la licencia y el comando para instalar.
 * - Nunca inventa cifras: las estrellas y los forks solo salen de la API pública de GitHub; en un repo local
 *   se usan datos medidos en la carpeta (archivos en git, commits). Si no hay dato, no se muestra número.
 * - Para un repo local, el dueño y el nombre salen del remote `origin` de git o, si no hay, del campo `repository` del package.json.
 * - Codifica todo en base64url UTF-8 (`?payload=`) para las plantillas 3D de lanzamiento.
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

function cleanText(s, maxLen = 68) {
  if (!s || typeof s !== "string") return "";
  // Quita insignias, ligas de markdown y espacios de más
  const plain = s
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/[`*_#>~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= maxLen) return plain;
  return plain.slice(0, maxLen - 1).trimEnd() + "…";
}

export function encodePayloadBase64Url(obj) {
  const json = JSON.stringify(obj);
  return Buffer.from(json, "utf-8")
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

export function parseGitHubSlug(input) {
  if (!input || typeof input !== "string") return null;
  const trimmed = input.trim().replace(/\.git$/i, "").replace(/\/+$/, "");
  const urlMatch = trimmed.match(/^https?:\/\/(?:www\.)?github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)/i);
  if (urlMatch) return { owner: urlMatch[1], name: urlMatch[2], fullName: `${urlMatch[1]}/${urlMatch[2]}` };
  const slugMatch = trimmed.match(/^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/);
  if (slugMatch && !fs.existsSync(trimmed)) {
    return { owner: slugMatch[1], name: slugMatch[2], fullName: `${slugMatch[1]}/${slugMatch[2]}` };
  }
  return null;
}

function binEntryPath(pkgJson) {
  const bin = pkgJson && pkgJson.bin;
  if (!bin) return null;
  if (typeof bin === "string") return bin;
  if (typeof bin === "object") {
    const own = pkgJson.name && bin[pkgJson.name.replace(/^@[^/]+\//, "")];
    return own || Object.values(bin)[0] || null;
  }
  return null;
}

function inferInstallCommand({ fullName, name, language, pkgJson }) {
  if (pkgJson && typeof pkgJson === "object") {
    // Un repo local con CLI se corre desde el clon: no damos por hecho que el paquete esté publicado en npm.
    const binPath = binEntryPath(pkgJson);
    if (binPath) return `node ${String(binPath).replace(/^\.\//, "")}`;
    if (pkgJson.name && !pkgJson.private) return `npm i ${pkgJson.name}`;
  }
  // Sin dueño en GitHub (carpeta local sin remoto) no hay liga que clonar: no se inventa una.
  if (!String(fullName || "").includes("/")) return `cd ${name}`;
  const lang = (language || "").toLowerCase();
  if (lang === "rust") return `cargo install ${name}`;
  if (lang === "python") return `pip install ${name}`;
  if (lang === "go") return `go install github.com/${fullName}@latest`;
  return `git clone https://github.com/${fullName}`;
}

function countFromGit(abs, args) {
  try {
    const out = execFileSync("git", ["-C", abs, ...args], {
      encoding: "utf-8",
      stdio: ["ignore", "pipe", "ignore"],
      maxBuffer: 64 * 1024 * 1024,
    });
    return out;
  } catch {
    return null;
  }
}

function measureLocalRepository(abs) {
  const filesOut = countFromGit(abs, ["ls-files"]);
  const fileCount = filesOut ? filesOut.split("\n").filter(Boolean).length : null;
  const commitsOut = countFromGit(abs, ["rev-list", "--count", "HEAD"]);
  const commitCount = commitsOut && /^\d+$/.test(commitsOut.trim()) ? Number(commitsOut.trim()) : null;
  return { fileCount: fileCount || null, commitCount: commitCount || null };
}

// ---- Licencia y lenguaje: solo datos reales. Si no se pueden leer, quedan vacíos y la plantilla oculta la etiqueta. ----

const LICENSE_FILE_RE = /^(licen[cs]e|copying)(\.(md|txt|rst))?$/i;

function detectLicenseFromText(txt) {
  const t = String(txt || "");
  if (/GNU AFFERO GENERAL PUBLIC LICENSE/i.test(t)) return "AGPL-3.0";
  if (/GNU LESSER GENERAL PUBLIC LICENSE/i.test(t)) return /Version 2\.1/i.test(t) ? "LGPL-2.1" : "LGPL-3.0";
  if (/GNU GENERAL PUBLIC LICENSE/i.test(t)) return /Version 2/i.test(t) && !/Version 3/i.test(t) ? "GPL-2.0" : "GPL-3.0";
  if (/Apache License[\s\S]{0,60}Version 2\.0/i.test(t)) return "Apache-2.0";
  if (/Mozilla Public License[,\s]*(Version|v\.?)\s*2\.0/i.test(t)) return "MPL-2.0";
  if (/This is free and unencumbered software/i.test(t)) return "Unlicense";
  if (/\bMIT License\b/i.test(t) || /Permission is hereby granted, free of charge/i.test(t)) return "MIT";
  if (/\bISC License\b/i.test(t) || /Permission to use, copy, modify, and\/or distribute/i.test(t)) return "ISC";
  if (/Redistribution and use in source and binary forms/i.test(t)) {
    return /Neither the name/i.test(t) ? "BSD-3-Clause" : "BSD-2-Clause";
  }
  return "";
}

/** Licencia real del repo local: primero el archivo LICENSE, luego el campo `license` del package.json. Si no hay, "". */
export function readLocalLicense(abs, pkgJson = null) {
  try {
    const file = fs.readdirSync(abs).find((f) => LICENSE_FILE_RE.test(f));
    if (file) {
      const found = detectLicenseFromText(fs.readFileSync(path.join(abs, file), "utf-8").slice(0, 20000));
      if (found) return found;
    }
  } catch {}
  if (pkgJson && pkgJson.license) {
    const raw = typeof pkgJson.license === "string" ? pkgJson.license : pkgJson.license.type || "";
    // UNLICENSED en npm significa «sin licencia pública»: no se presenta como licencia.
    if (raw && !/^(UNLICENSED|SEE LICENSE)/i.test(raw)) return cleanText(raw, 14);
  }
  return "";
}

const EXT_LANGUAGE = {
  js: "JavaScript", mjs: "JavaScript", cjs: "JavaScript", jsx: "JavaScript",
  ts: "TypeScript", tsx: "TypeScript", mts: "TypeScript", cts: "TypeScript",
  py: "Python", rs: "Rust", go: "Go", rb: "Ruby", java: "Java", kt: "Kotlin", swift: "Swift",
  c: "C", h: "C", cc: "C++", cpp: "C++", hpp: "C++", cs: "C#", php: "PHP", sh: "Shell",
  lua: "Lua", dart: "Dart", scala: "Scala", ex: "Elixir", exs: "Elixir", zig: "Zig",
  vue: "Vue", svelte: "Svelte",
};
const SKIP_PATH_RE = /(^|\/)(node_modules|vendor|dist|build|\.venv|venv|third_party)\//;

function listFilesWithoutGit(abs, limit = 5000) {
  const out = [];
  const walk = (dir, rel, depth) => {
    if (out.length >= limit || depth > 6) return;
    let entries = [];
    try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const e of entries) {
      if (out.length >= limit) return;
      if (e.name.startsWith(".")) continue;
      const r = rel ? `${rel}/${e.name}` : e.name;
      if (e.isDirectory()) {
        if (!SKIP_PATH_RE.test(`${r}/`)) walk(path.join(dir, e.name), r, depth + 1);
      } else if (e.isFile()) out.push(r);
    }
  };
  walk(abs, "", 0);
  return out;
}

/** Lenguaje principal según las extensiones de `git ls-files` (o del árbol si no es repo git). Si no hay código, "". */
export function detectLocalLanguage(abs) {
  const listed = countFromGit(abs, ["ls-files"]);
  const files = listed ? listed.split("\n").filter(Boolean) : listFilesWithoutGit(abs);
  const counts = new Map();
  for (const f of files) {
    if (SKIP_PATH_RE.test(f) || /\.min\.js$/i.test(f)) continue;
    const ext = (f.match(/\.([A-Za-z0-9]+)$/) || [])[1];
    const lang = ext && EXT_LANGUAGE[ext.toLowerCase()];
    if (lang) counts.set(lang, (counts.get(lang) || 0) + 1);
  }
  let best = "";
  let bestN = 0;
  for (const [lang, n] of counts) if (n > bestN) { best = lang; bestN = n; }
  return best;
}

function extractFirstParagraphFromReadme(md) {
  if (!md) return "";
  const lines = md.split(/\r?\n/);
  for (const raw of lines) {
    const ln = raw.trim();
    if (!ln) continue;
    if (ln.startsWith("#") || ln.startsWith("!") || ln.startsWith("[!") || ln.startsWith("<") || ln.startsWith("|") || ln.startsWith("```") || ln.startsWith("---")) {
      continue;
    }
    const cleaned = cleanText(ln, 64);
    if (cleaned.length >= 16) return cleaned;
  }
  return "";
}

export function inspectLocalRepository(dirPath) {
  const abs = path.resolve(dirPath);
  // Dueño y versión solo si se pueden leer (remoto de git / package.json); si no, quedan vacíos.
  let owner = "";
  let name = path.basename(abs);
  let tagline = "";
  let version = "";
  let stars = 0;
  let pkgJson = null;

  try {
    const remote = execFileSync("git", ["-C", abs, "remote", "get-url", "origin"], { encoding: "utf-8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    const parsed = parseGitHubSlug(remote.replace(/^git@github\.com:/, "https://github.com/"));
    if (parsed) {
      owner = parsed.owner;
      name = parsed.name;
    }
  } catch {}

  const pkgPath = path.join(abs, "package.json");
  if (fs.existsSync(pkgPath)) {
    try {
      pkgJson = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
      if (pkgJson.name) name = pkgJson.name.replace(/^@[^/]+\//, "") || name;
      if (!owner && pkgJson.repository) {
        const repoUrl = typeof pkgJson.repository === "string" ? pkgJson.repository : (pkgJson.repository.url || "");
        const parsedRepo = parseGitHubSlug(repoUrl.replace(/^git\+/, ""));
        if (parsedRepo) {
          owner = parsedRepo.owner;
          name = parsedRepo.name;
        }
      }
      if (pkgJson.description) tagline = cleanText(pkgJson.description, 64);
      if (pkgJson.version) version = `v${String(pkgJson.version).replace(/^v/, "")}`;
    } catch {}
  }

  const license = readLocalLicense(abs, pkgJson);
  const language = detectLocalLanguage(abs);

  for (const rName of ["README.md", "readme.md", "README.zh-CN.md"]) {
    const rp = path.join(abs, rName);
    if (!tagline && fs.existsSync(rp)) {
      tagline = extractFirstParagraphFromReadme(fs.readFileSync(rp, "utf-8"));
    }
  }

  if (!tagline) tagline = language ? `Herramienta en ${language} hecha para desarrolladores.` : "Herramienta hecha para desarrolladores.";
  const fullName = owner ? `${owner}/${name}` : name;
  const installCmd = inferInstallCommand({ fullName, name, language, pkgJson });
  const { fileCount, commitCount } = measureLocalRepository(abs);

  return buildStructuredPayload({
    owner,
    name,
    fullName,
    tagline,
    stars,
    language,
    license,
    version,
    installCmd,
    fileCount,
    commitCount,
  });
}

export async function fetchGitHubRepository(slugInfo) {
  const { owner, name, fullName } = slugInfo;
  let data = null;
  // Solo las respuestas de la API (REST o `gh api`) traen estrellas y forks reales.
  let fromApi = false;

  // 1. Intenta con la API REST pública de GitHub
  try {
    const headers = {
      Accept: "application/vnd.github+json",
      "User-Agent": "modulo-explainer-cli/3.0",
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }
    const res = await fetch(`https://api.github.com/repos/${owner}/${name}`, {
      headers,
      signal: AbortSignal.timeout(7000),
    });
    if (res.ok) {
      data = await res.json();
      fromApi = true;
    }
  } catch {}

  // 2. Si no, usa `gh api` si hay sesión iniciada en la compu
  if (!data) {
    try {
      const out = execFileSync("gh", ["api", `repos/${owner}/${name}`], {
        encoding: "utf-8",
        stdio: ["ignore", "pipe", "ignore"],
        timeout: 6000,
      });
      data = JSON.parse(out);
      fromApi = true;
    } catch {}
  }

  // 3. Si GitHub limita las consultas, lee las etiquetas OpenGraph de la página
  if (!data) {
    try {
      const htmlRes = await fetch(`https://github.com/${owner}/${name}`, {
        headers: { "User-Agent": "Mozilla/5.0" },
        signal: AbortSignal.timeout(7000),
      });
      if (htmlRes.ok) {
        const html = await htmlRes.text();
        const ogDesc = (html.match(/<meta property="og:description" content="([^"]+)"/i) || [])[1] || "";
        const cleanOg = cleanText(ogDesc.replace(new RegExp(`\\s*-\\s*${owner}/${name}.*$`, "i"), ""), 64);
        data = {
          name,
          full_name: fullName,
          description: cleanOg || `Proyecto de ${owner} en GitHub`,
        };
      }
    } catch {}
  }

  if (!data) {
    data = {
      name,
      full_name: fullName,
      description: `Avanza más rápido con ${fullName}.`,
    };
  }

  // Lenguaje y licencia solo si la API los trae; si no, quedan vacíos y se ocultan.
  const language = cleanText(data.language || "", 16);
  const spdx = data.license && data.license.spdx_id;
  const license = cleanText(spdx && spdx !== "NOASSERTION" ? spdx : "", 14);
  const stars = fromApi ? Number(data.stargazers_count) || 0 : 0;
  const forks = fromApi ? Number(data.forks_count) || 0 : 0;
  const tagline = cleanText(data.description || (language ? `Proyecto en ${language} de ${owner}.` : `Proyecto de ${owner}.`), 64);
  const installCmd = inferInstallCommand({ fullName, name: data.name || name, language, pkgJson: null });

  return buildStructuredPayload({
    owner,
    name: data.name || name,
    fullName: data.full_name || fullName,
    tagline,
    stars,
    language,
    license,
    version: "LATEST",
    installCmd,
    forks,
  });
}

export async function fetchWebsiteMetadata(urlStr) {
  const u = new URL(urlStr);
  const host = u.hostname.replace(/^www\./, "");
  const name = host.split(".")[0];
  let tagline = `Lanzamiento de ${host}`;
  try {
    const res = await fetch(urlStr, {
      headers: { "User-Agent": "Mozilla/5.0 (ModuloExplainerBot/3.0)" },
      signal: AbortSignal.timeout(7000),
    });
    if (res.ok) {
      const html = await res.text();
      const desc =
        (html.match(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i) || [])[1] ||
        (html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i) || [])[1] ||
        (html.match(/<title[^>]*>([^<]+)<\/title>/i) || [])[1] ||
        tagline;
      tagline = cleanText(desc, 64);
    }
  } catch {}

  return buildStructuredPayload({
    owner: host,
    name,
    fullName: host,
    tagline,
    stars: 0,
    language: "",
    license: "",
    version: "LIVE",
    installCmd: `open ${urlStr}`,
  });
}

function formatCount(n) {
  return Number(n).toLocaleString("es-MX");
}

/**
 * Elige la cifra principal de la tarjeta: estrellas reales de GitHub; si no hay,
 * archivos o commits medidos en el repo local. Si no hay ningún dato real, regresa null
 * y las plantillas muestran el lenguaje en vez de un número.
 */
export function pickHeadlineMetric({ stars = 0, fileCount = null, commitCount = null }) {
  if (stars >= 50) return { value: stars, label: "estrellas en GitHub", icon: "★" };
  if (fileCount) return { value: fileCount, label: fileCount === 1 ? "archivo en el repo" : "archivos en el repo", icon: "" };
  if (commitCount) return { value: commitCount, label: commitCount === 1 ? "commit en git" : "commits en git", icon: "" };
  return null;
}

export function buildStructuredPayload({
  owner,
  name,
  fullName,
  tagline,
  stars = 0,
  forks = 0,
  fileCount = null,
  commitCount = null,
  language = "",
  license = "",
  version = "",
  installCmd,
}) {
  language = language || "";
  license = license || "";
  const hasGitHub = fullName.includes("/");
  const cloneCmd = hasGitHub ? `git clone https://github.com/${fullName}` : "";
  const metric = pickHeadlineMetric({ stars, fileCount, commitCount });
  // Si falta la licencia o el lenguaje, la pill o la etiqueta se quita; nunca se rellena con un valor de ejemplo.
  const firstPill = stars >= 50
    ? `★ ${formatCount(stars)} estrellas en GitHub`
    : fileCount
      ? `${formatCount(fileCount)} archivos en el repo`
      : language
        ? `Hecho en ${language}`
        : "";
  const licenseLangPill = license && language ? `${license} · ${language}` : license ? `Licencia ${license}` : language;
  const pills = [firstPill, licenseLangPill, "Listo en 16:9 y 9:16"].filter(Boolean);
  // Datos cortos y reales para las etiquetas flotantes de las plantillas (nada de PR ni cifras de ejemplo).
  const highlights = [
    commitCount >= 2
      ? `${formatCount(commitCount)} COMMITS EN GIT`
      : forks > 0
        ? `${formatCount(forks)} FORKS EN GITHUB`
        : version && version !== "LATEST" && version !== "LIVE"
          ? `VERSIÓN ${version}`
          : `${fullName.toUpperCase()}`,
    [language.toUpperCase(), license ? `LICENCIA ${license.toUpperCase()}` : ""].filter(Boolean).join(" · "),
  ];
  const runsFromClone = /^node\s/.test(installCmd || "");
  const captions = [
    `Conoce ${name}: ${tagline}`,
    language
      ? `Hecho en ${language} para que los desarrolladores avancen rápido.`
      : "Hecho para que los desarrolladores avancen rápido.",
    stars >= 100
      ? `Con ${formatCount(stars)} estrellas de la comunidad en GitHub.`
      : `Código limpio, siempre da el mismo resultado y está listo.`,
    runsFromClone
      ? `Empieza en segundos: clona el repo y corre ${installCmd}.`
      : !hasGitHub && /^cd\s/.test(installCmd || "")
        ? `Empieza en segundos: abre la carpeta ${name}.`
        : `Empieza en segundos: corre ${installCmd}.`,
  ];

  return {
    owner,
    name,
    fullName,
    tagline,
    stars,
    forks,
    fileCount,
    commitCount,
    metric,
    highlights,
    language,
    license,
    version,
    installCmd,
    cloneCmd,
    pills,
    captions,
  };
}

export async function resolveRepoOrUrlPayload(target) {
  if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
    return inspectLocalRepository(target);
  }
  const gh = parseGitHubSlug(target);
  if (gh) {
    return fetchGitHubRepository(gh);
  }
  if (/^https?:\/\//i.test(target)) {
    return fetchWebsiteMetadata(target);
  }
  return null;
}
