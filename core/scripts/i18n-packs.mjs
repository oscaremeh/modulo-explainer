// modulo-explainer · scripts/i18n-packs.mjs
// Textos de la galería (`docs/index.html`).
// El proyecto solo se publica en español de México.

export const REPO_URL = "https://github.com/oscaremeh/modulo-explainer";

// Instalación en Mac, todo local (sin instalar nada global).
export const INSTALL_CMD =
  "git clone https://github.com/oscaremeh/modulo-explainer.git ~/modulo-explainer && cd ~/modulo-explainer && npm install && python3 -m venv .venv && .venv/bin/pip install edge-tts numpy scipy pillow && mkdir -p ~/.claude/skills && ln -s ~/modulo-explainer/skills/modulo-explainer ~/.claude/skills/modulo-explainer";

export const LOCALES = [
  { code: "es", label: "🇲🇽 ES", nativeName: "Español", htmlLang: "es-MX" },
];

export const SITE_PACKS = {
  es: {
    pill: "Código abierto (MIT) · Más de 100 estilos · Sin pagar APIs",
    h1: "Haz videos explicativos con <em>más de 100 estilos</em> en 3D y animación, solo con código.",
    desc: "De mapas editoriales y cosmos ilustrados a documentales y clases con fórmulas: 132 plantillas animadas en 3D y 2D, incluidas 32 para lanzamientos de productos, demos de terminal y videos cortos. No pagas por generar imágenes ni video.",
    tabAgent: "Pídeselo a Claude Code",
    tabCli: "Instalar en la Terminal (Mac)",
    agentCmd: `Instala ${REPO_URL} (clónalo, corre npm install y conecta skills/modulo-explainer) y luego lee skills/modulo-explainer/SKILL.md`,
    search: "Busca un estilo",
    categories: "Categorías",
    featuredNav: "✦ Mundos 3D destacados",
    allNav: "Todos los estilos",
    featuredTitle: "✦ Mundos 3D destacados",
    featuredSub: "Sombras reales, vidrio que refleja la luz y transiciones de papel. Haz clic en una tarjeta para verla en vivo.",
    allTitle: "Todos los estilos",
    allSub: "Haz clic en una tarjeta para verla en 16:9 o 9:16 y copiar la instrucción.",
    countSuffix: "estilos",
    liveBadge: "En vivo",
    copyPrompt: "Copiar instrucción",
    copied: "Copiado",
    inspect: "Ampliar",
    trailerPill: "▶ Tráiler",
    soundOn: "Activar sonido",
    soundOff: "Sin sonido",
    stations: {
      "01-product-launch": "Productos y lanzamientos",
      "02-viral-shorts": "Videos cortos virales",
      "03-ai-tech": "IA y tecnología",
      "04-documentary": "Investigaciones y casos",
      "05-finance-maps": "Negocios y mapas",
      "06-science-3d": "Ciencia y mundos 3D",
      "07-courses-books": "Mentalidad y libros",
      "08-creative-brand": "Cine y arte visual",
    },
    showcase: {
      trailer: "▶ Tráiler",
      "wealth-scale-skyscraper": "Torre de dinero",
      "halftone-editorial-map": "Mapas editoriales",
      "domino-chain-3d": "Dominós en el desierto",
      "flat-vector-cosmos": "Cosmos ilustrado",
      "laptop-3d-showcase": "Laptop 3D",
    },
  },
};
