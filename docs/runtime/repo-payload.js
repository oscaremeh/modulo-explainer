/**
 * modulo-explainer · core/runtime/repo-payload.js
 * Decodes live repository / product metadata from `?payload=<base64url>` or `postMessage`
 * so flagship launch styles can turn ANY GitHub repo or URL into a personalized 3D launch film in real time.
 */

function trimClean(str, maxLen = 60) {
  if (!str || typeof str !== "string") return "";
  const cleaned = str.replace(/\s+/g, " ").trim();
  if (cleaned.length <= maxLen) return cleaned;
  return cleaned.slice(0, maxLen - 1).trimEnd() + "…";
}

function decodeBase64UrlJson(raw) {
  if (!raw) return null;
  try {
    const b64 = raw.replace(/-/g, "+").replace(/_/g, "/");
    const pad = b64.length % 4 === 0 ? "" : "=".repeat(4 - (b64.length % 4));
    const bin = atob(b64 + pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const txt = new TextDecoder("utf-8").decode(bytes);
    return JSON.parse(txt);
  } catch {
    try {
      return JSON.parse(decodeURIComponent(raw));
    } catch {
      return null;
    }
  }
}

function toCount(v) {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? Math.round(n) : null;
}

function fmtCount(n) {
  return Number(n).toLocaleString("es-MX");
}

/**
 * Cifra principal de la tarjeta. Nunca inventa: estrellas reales (≥ 50) de la API de GitHub,
 * o archivos / commits medidos en el repo local. Sin dato real → null (la plantilla muestra texto).
 */
export function pickRepoMetric({ stars, fileCount, commitCount }) {
  if (stars && stars >= 50) return { value: stars, label: "estrellas en GitHub", icon: "★" };
  if (fileCount) return { value: fileCount, label: fileCount === 1 ? "archivo en el repo" : "archivos en el repo", icon: "" };
  if (commitCount) return { value: commitCount, label: commitCount === 1 ? "commit en git" : "commits en git", icon: "" };
  return null;
}

export function normalizeRepoPayload(raw, defaults = {}) {
  if (!raw || typeof raw !== "object") return { ...defaults, isCustom: false };
  // Dueño, versión, lenguaje y licencia: solo lo que trae el payload (nada de los valores de ejemplo de la plantilla).
  const owner = trimClean(raw.owner || "", 22);
  const name = trimClean(raw.name || defaults.name || "modulo-explainer", 24);
  const fullName = trimClean(raw.fullName || (owner ? `${owner}/${name}` : name), 36);
  const hasGitHub = fullName.includes("/");
  // Sin dato de estrellas → 0 (no se muestra). Nunca se rellena con una cifra de ejemplo.
  const starsNum = toCount(raw.stars) || 0;
  const forks = toCount(raw.forks) || 0;
  const fileCount = toCount(raw.fileCount);
  const commitCount = toCount(raw.commitCount);
  // Lenguaje y licencia: solo lo que trae el payload. Si faltan, quedan vacíos y la plantilla oculta la etiqueta.
  const language = trimClean(raw.language || "", 16);
  const license = trimClean(raw.license || "", 14);
  const licenseLang = license && language ? `Licencia ${license} · ${language}` : license ? `Licencia ${license}` : language;
  const tagline = trimClean(
    raw.tagline || raw.description || defaults.tagline || "Videos de lanzamiento hechos con código, a 60 fps.",
    64
  );
  const installCmd = trimClean(
    raw.installCmd || (hasGitHub ? `git clone https://github.com/${fullName}` : `cd ${name}`),
    54
  );
  const cloneCmd = trimClean(
    raw.cloneCmd || (hasGitHub ? `git clone https://github.com/${fullName}` : ""),
    56
  );
  const version = trimClean(raw.version || "", 12);
  const metric = raw.metric && toCount(raw.metric.value)
    ? { value: toCount(raw.metric.value), label: trimClean(String(raw.metric.label || ""), 28), icon: raw.metric.icon === "★" ? "★" : "" }
    : pickRepoMetric({ stars: starsNum, fileCount, commitCount });
  // Una etiqueta vacía ("") significa «sin dato»: la plantilla no la dibuja.
  const highlights = Array.isArray(raw.highlights) && raw.highlights.length >= 1
    ? [0, 1].map((i) => trimClean(String(raw.highlights[i] || ""), 44))
    : [
        commitCount >= 2 ? `${fmtCount(commitCount)} COMMITS EN GIT` : forks > 0 ? `${fmtCount(forks)} FORKS EN GITHUB` : version && version !== "LATEST" && version !== "LIVE" ? `VERSIÓN ${version}` : fullName.toUpperCase(),
        [language.toUpperCase(), license ? `LICENCIA ${license.toUpperCase()}` : ""].filter(Boolean).join(" · "),
      ];
  const pills = (Array.isArray(raw.pills) && raw.pills.length >= 1
    ? raw.pills.slice(0, 3).map((p) => trimClean(String(p || ""), 26))
    : [
        starsNum >= 50 ? `★ ${fmtCount(starsNum)} estrellas` : fileCount ? `${fmtCount(fileCount)} archivos en el repo` : language ? `Hecho en ${language}` : "",
        licenseLang,
        "Listo en 16:9 y 9:16",
      ]).filter(Boolean);

  const runsFromClone = /^node\s/.test(installCmd);
  const captions = Array.isArray(raw.captions) && raw.captions.length === 4
    ? raw.captions.map((c) => trimClean(String(c), 92))
    : [
        `Conoce ${name}: ${tagline}`,
        language
          ? `Hecho en ${language} para que los desarrolladores avancen rápido.`
          : "Hecho para que los desarrolladores avancen rápido.",
        starsNum >= 100
          ? `Con ${fmtCount(starsNum)} estrellas de la comunidad en GitHub.`
          : license
            ? `Código abierto con licencia ${license}: rápido, claro y sin complicaciones.`
            : "Código limpio, siempre da el mismo resultado y está listo.",
        runsFromClone
          ? `Empieza en segundos: clona el repo y corre ${installCmd}.`
          : !hasGitHub && /^cd\s/.test(installCmd)
            ? `Empieza en segundos: abre la carpeta ${name}.`
            : `Empieza en segundos: corre ${installCmd}.`,
      ];

  return {
    ...defaults,
    isCustom: true,
    owner,
    name,
    fullName,
    stars: starsNum,
    forks,
    fileCount,
    commitCount,
    metric,
    highlights,
    language,
    license,
    version,
    tagline,
    installCmd,
    cloneCmd,
    pills,
    captions,
  };
}

export function bindRepoPayload(stage, defaults = {}, onChange = null) {
  const params = new URLSearchParams(window.location.search);
  const initialRaw = decodeBase64UrlJson(params.get("payload"));
  let state = normalizeRepoPayload(initialRaw, defaults);

  const applyToStage = (nextState) => {
    state = nextState;
    if (state.isCustom && stage && Array.isArray(stage.captions) && stage.captions.length === 4) {
      for (let i = 0; i < 4; i++) {
        stage.captions[i].text = state.captions[i];
      }
      if (stage.meta) {
        stage.meta.title = `${state.fullName} — ${state.tagline}`;
        stage.meta.narration = state.captions.join(" ");
      }
    }
    if (typeof onChange === "function") onChange(state);
  };

  applyToStage(state);

  window.addEventListener("message", (ev) => {
    const msg = ev && ev.data;
    if (!msg || msg.type !== "EXPLAINER_REPO_PAYLOAD") return;
    const next = msg.payload ? normalizeRepoPayload(msg.payload, defaults) : { ...defaults, isCustom: false };
    applyToStage(next);
  });

  return () => state;
}
