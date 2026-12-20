/**
 * modulo-explainer · tests/forbidden-names.mjs
 * Detecta nombres viejos, patrocinadores y socios de pago sin guardarlos en el código.
 *
 * Solo se guarda el SHA-256 de cada nombre en minúsculas y sin separadores. El texto revisado se
 * parte en tramos (cualquier signo que no sea letra, número, espacio, guion o guion bajo corta) y
 * cada tramo en palabras. Se compara el hash de:
 *   - cada subcadena de cada palabra con la longitud de algún nombre (nombre pegado a otra palabra,
 *     dentro de una URL, en camelCase…);
 *   - cada n-grama de 2 a 3 palabras seguidas del mismo tramo, pegadas (nombre escrito con espacio,
 *     guion o guion bajo en medio, incluida la variante con separador opcional).
 */

import crypto from "node:crypto";

const FORBIDDEN_NAME_HASHES = new Set([
  "ed1c8654943ecc93c2dc33fc7578ce53732b57ff86d164f7ea4930cb8973e15d",
  "18498cb41d857c56cf391c4b589576d25fac2ce344a3509f72b7cd341b09a151",
  "311fefb2997dd6cb00966eb0dd361af96d7c909ab510743b2a5949645b006e91",
  "20b8de453df4c45f085342597498547686a8bd844cea3591ec3f58d33550df96",
  "21d0177ee8848628503491333575eaee17d7dc2f3dc3c59371e85c45940a6549",
  "f61efabda0a8ac6c89fd54daebb1be6498ccdf3f3baeb5d276db946b6a62a8ac",
]);
const FORBIDDEN_NAME_LENGTHS = [6, 7, 8, 11, 14];
const MAX_NGRAM_WORDS = 3;
// Palabras más largas que esto son blobs (base64, hashes) y no se revisan por subcadenas.
const MAX_SCAN_LENGTH = 64;

const sha256 = (s) => crypto.createHash("sha256").update(s).digest("hex");

/** Devuelve el fragmento prohibido encontrado (para el mensaje de error) o `null`. */
export function findForbiddenName(text) {
  const seen = new Set();
  const hit = (candidate) => FORBIDDEN_NAME_HASHES.has(sha256(candidate));
  const spans = String(text).toLowerCase().split(/[^\p{L}\p{N}\s_-]+/u);
  for (const span of spans) {
    const words = span.split(/[\s_-]+/u).filter(Boolean);
    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      if (word.length <= MAX_SCAN_LENGTH && !seen.has(word)) {
        seen.add(word);
        for (const len of FORBIDDEN_NAME_LENGTHS) {
          for (let s = 0; s + len <= word.length; s++) {
            if (hit(word.slice(s, s + len))) return word;
          }
        }
      }
      let joined = word;
      for (let n = 1; n < MAX_NGRAM_WORDS && i + n < words.length; n++) {
        joined += words[i + n];
        if (FORBIDDEN_NAME_LENGTHS.includes(joined.length) && hit(joined)) return words.slice(i, i + n + 1).join(" ");
      }
    }
  }
  return null;
}

export function containsForbiddenName(text) {
  return findForbiddenName(text) !== null;
}
