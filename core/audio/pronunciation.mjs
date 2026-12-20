/**
 * modulo-explainer · core/audio/pronunciation.mjs
 * Separa el texto que se OYE (lo que recibe la voz es-MX) del texto que se LEE (pantalla y .srt).
 *
 * - toSpokenText(): ajusta palabras que la voz es-MX pronuncia mal («Explainer», «developers»).
 * - restoreDisplayText(): regresa las grafías fonéticas a la forma escrita dentro del .srt,
 *   porque el .srt se arma con las palabras que devuelve el TTS.
 */

// [patrón en el texto escrito, cómo se manda a la voz]
// Comandos de terminal (`node core/cli.mjs …`, `npm …`, `git clone …`): la voz no los deletrea.
// El comando llega hasta el punto final de la oración (punto + fin o + mayúscula), una coma o un punto y coma.
const CMD_END = String.raw`(?=\.?\s*$|\.\s+[A-ZÁÉÍÓÚÑ¿¡]|[,;])`;
const CMD = String.raw`\x60?(?:node|npm|npx|pnpm|yarn|bun|python3?|pip3?|bash|git|cd)\s[^\x60\n,;]*?\x60?` + CMD_END;
const SPOKEN_RULES = [
  [new RegExp(String.raw`\by corre\s+` + CMD, "g"), "y lo corres con un comando"],
  [new RegExp(String.raw`\bcorre\s+` + CMD, "g"), "córrelo con un comando"],
  [new RegExp(String.raw`\x60?node core/cli\.mjs[^\x60\n,;]*?\x60?` + CMD_END, "g"), "un comando"],
  [/\bm[oó]dulo[-_ ]explainer\b/gi, "Módulo Expléiner"],
  [/\bExplainers?\b/g, "Expléiner"],
  [/\bexplainers?\b/g, "expléiner"],
  [/\bdevelopers?\b/gi, "desarrolladores"],
];

// [grafía fonética que aparece en el .srt, cómo debe leerse en pantalla]
const DISPLAY_RULES = [
  [/Módulo Expléiner/g, "Módulo Explainer"],
  [/Expléiner/g, "Explainer"],
  [/expléiner/g, "explainer"],
];

export function toSpokenText(text) {
  let out = String(text || "");
  for (const [re, rep] of SPOKEN_RULES) out = out.replace(re, rep);
  return out;
}

export function restoreDisplayText(text) {
  let out = String(text || "");
  for (const [re, rep] of DISPLAY_RULES) out = out.replace(re, rep);
  return out;
}

/**
 * Arregla un .srt hecho con las palabras del TTS:
 * - regresa las grafías fonéticas a la forma escrita («Módulo Explainer»);
 * - vuelve a pegar rutas que el TTS parte en palabras («core / cli . mjs» → «core/cli.mjs»),
 *   aunque el corte caiga entre dos subtítulos.
 */
export function restoreDisplaySrt(srt) {
  const blocks = String(srt || "")
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((b) => b.split("\n"))
    .filter((lines) => lines.length >= 3 && /-->/.test(lines[1]))
    .map((lines) => {
      const [start, end] = lines[1].split(/\s*-->\s*/);
      return { start, end, text: lines.slice(2).join(" ").trim() };
    });
  if (!blocks.length) return restoreDisplayText(srt);

  for (let i = 0; i < blocks.length - 1; i++) {
    while (/(?:^|\s)[/.]$/.test(blocks[i].text) && blocks[i + 1] && blocks[i + 1].text) {
      const next = blocks[i + 1];
      const [first, ...rest] = next.text.split(/\s+/);
      blocks[i].text = `${blocks[i].text}${first}`;
      next.text = rest.join(" ");
      if (!next.text) {
        blocks[i].end = next.end;
        blocks.splice(i + 1, 1);
      }
    }
  }

  const joinPath = (t) => t.replace(/(\w) ([/.]) (?=\w)/g, "$1$2").replace(/(\w) ([/.])(?=\w)/g, "$1$2");
  return (
    blocks
      .map((b, i) => `${i + 1}\n${b.start} --> ${b.end}\n${restoreDisplayText(joinPath(b.text))}\n`)
      .join("\n")
  );
}
