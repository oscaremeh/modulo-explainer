#!/usr/bin/env node
// modulo-explainer · scripts/build-catalog.mjs
// Genera `styles/INDEX.md` y `skills/modulo-explainer/references/style-catalog.md`
// a partir de `styles/<id>/style.json`.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "../..");

export function loadAllStyles() {
  const stylesDir = path.join(REPO_ROOT, "styles");
  const dirs = fs.readdirSync(stylesDir, { withFileTypes: true }).filter((d) => d.isDirectory());
  const list = [];
  for (const d of dirs) {
    const p = path.join(stylesDir, d.name, "style.json");
    if (!fs.existsSync(p)) continue;
    const meta = JSON.parse(fs.readFileSync(p, "utf-8"));
    list.push(meta);
  }
  list.sort((a, b) => (a.order || 999) - (b.order || 999));
  return list;
}

export function groupByStation(styles) {
  const map = new Map();
  for (const s of styles) {
    if (!map.has(s.station)) {
      map.set(s.station, {
        id: s.station,
        titleEn: s.stationTitleEn,
        titleZh: s.stationTitleZh,
        styles: [],
      });
    }
    map.get(s.station).styles.push(s);
  }
  return Array.from(map.values());
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const styles = loadAllStyles();
  const stations = groupByStation(styles);

  let indexMd = `# Índice de estilos · Más de 100 estilos en 3D y animación, y lanzamientos en 3D\n\n`;
  indexMd += `> **${styles.length} plantillas en ${stations.length} categorías**. Haz videos **horizontales 16:9** y **verticales 9:16** solo con código y **sin pagar por generar imágenes ni video**. Se genera a partir de \`styles/*/style.json\`.\n\n`;

  for (const st of stations) {
    indexMd += `## ${st.id.slice(0, 2)} · ${st.titleEn}\n\n`;
    indexMd += `| # | Id | Estilo | Video de muestra | Ideal para | Música |\n`;
    indexMd += `| :---: | :--- | :--- | :--- | :--- | :--- |\n`;
    for (const s of st.styles) {
      const cells = [
        String(s.order).padStart(2, "0"),
        `[\`${s.id}\`](${s.id}/STYLE.md)`,
        `**${s.titleEn}**`,
        `*${s.demoTitleEn}*`,
        (s.bestForEn || []).slice(0, 2).join(", "),
        `\`${s.bgm}\``,
      ];
      indexMd += `| ${cells.map((cell) => cell.replaceAll("|", "\\|")).join(" | ")} |\n`;
    }
    indexMd += `\n`;
  }

  fs.writeFileSync(path.join(REPO_ROOT, "styles/INDEX.md"), indexMd, "utf-8");
  fs.mkdirSync(path.join(REPO_ROOT, "skills/modulo-explainer/references"), { recursive: true });
  fs.writeFileSync(
    path.join(REPO_ROOT, "skills/modulo-explainer/references/style-catalog.md"),
    indexMd.replace(/\(\.\//g, "(../../../styles/").replace(/\]\(([a-z0-9-]+)\/STYLE\.md\)/g, "](../../../styles/$1/STYLE.md)"),
    "utf-8"
  );

  console.log(`Se generaron styles/INDEX.md y references/style-catalog.md (${styles.length} estilos en ${stations.length} categorías).`);
}
