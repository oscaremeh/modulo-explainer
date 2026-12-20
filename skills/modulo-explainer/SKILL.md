---
name: modulo-explainer
description: >-
  Crea videos explicativos con más de 100 estilos de animación y 3D (vectorial plano, mapas y documental, pizarra matemática, cortes técnicos en 3D, historia animada, ensayo editorial y más), dibujados solo con código Three.js y Canvas, sin pagar por generar imágenes o video con IA.
  Elige entre 132 plantillas en 8 categorías, entre ellas 32 estilos para lanzamientos de software en 3D, demos de terminal y Shorts.
  Úsala para videos animados explicativos, explicaciones en 3D, documentales sin rostro, motion graphics, mapas, lanzamientos de productos SaaS y videos de proyectos de código abierto.
  Genera MP4 en 1080p, en 16:9 o 9:16, con voz neuronal en español, subtítulos, efectos de sonido, masterización a -14 LUFS y revisión automática de lectura en los dos formatos.
---

# Módulo Explainer (`modulo-explainer`)

Convierte cualquier tema, artículo, repositorio o narración en un **video explicativo MP4 en 1080p (H.264)** con calidad de transmisión. Todo se dibuja con código determinista (`HTML5 + Canvas HiDPI + SVG + Three.js`), así que **no cuesta nada en APIs de imagen o video**.

## Flujo de trabajo en 5 pasos

### Paso 1 · Ubica el motor, elige estilo y formato
1. Encuentra `$EXPLAINER_ROOT` (la carpeta del motor que tiene `core/runtime/stage.js`, `styles/` y `node_modules/three`):
   - Primero revisa `../../` en relación con este `SKILL.md` (copia completa del repositorio). Luego revisa `$HOME/.cache/modulo-explainer`.
   - Si ninguna de las dos tiene `core/runtime/stage.js` y `node_modules/three` (por ejemplo, si instalaste solo la skill con `npx skills add oscaremeh/modulo-explainer`), prepara el motor 3D local una sola vez:

```bash
mkdir -p "$HOME/.cache"
if [ ! -d "$HOME/.cache/modulo-explainer/.git" ]; then
  git clone --depth 1 https://github.com/oscaremeh/modulo-explainer.git "$HOME/.cache/modulo-explainer"
fi
npm --prefix "$HOME/.cache/modulo-explainer" install
```

     Después define `EXPLAINER_ROOT="$HOME/.cache/modulo-explainer"`.
2. Lee [references/style-catalog.md](references/style-catalog.md) o `$EXPLAINER_ROOT/styles/INDEX.md` (o, en Google Antigravity, llama `open_explainer_studio` / `list_explainer_styles` para abrir el panel interactivo del **estudio**).
3. Usa el estilo que te pidan o elige el que mejor le quede al tema entre las **132 plantillas de 8 categorías**: **más de 100 estilos de animación y 3D** y **32 plantillas para lanzamientos de software, terminal y Shorts**. Lee `$EXPLAINER_ROOT/styles/<style-id>/STYLE.md` y revisa `$EXPLAINER_ROOT/styles/<style-id>/demo/index.html`: esa demo es tu nivel mínimo de calidad visual.
   - **Si piden un look que no está en el catálogo**, o algo que el código no puede imitar bien (video real, presentadores humanos o de IA, actuación de personajes, comerciales de producto), dilo con honestidad: este módulo solo dibuja con código. Ofrece el estilo del catálogo que más se parezca y explica qué sí y qué no se va a lograr.
4. Confirma el formato:
   - **`16:9`** (`1920×1080`): el normal para explicaciones horizontales, lanzamientos y clases.
   - **`9:16`** (`1080×1920`): vertical para Shorts, Reels y TikTok.
   - Arma cada escena con `st.isPortrait` y `st.safe` para que los dos formatos funcionen de origen.

### Paso 2 · Escribe un guion que retenga y un plan de tomas
Lee [references/retention-hooks.md](references/retention-hooks.md) y [references/director-playbook.md](references/director-playbook.md):
- **Gancho de 0 a 3.5 s**: Empieza directo con una paradoja visual, un número fuerte o un contraste inesperado. Nunca con una diapositiva de «Bienvenidos».
- **Ritmo**: Cambia el punto de atención o el encuadre cada **3.5 a 5.0 segundos**.
- **Tiempos de la voz**: Corre `core/audio/tts_align.py` *primero*. Es gratis y no pide llave de API (usa `edge-tts` y, sin internet, la voz local de la Mac). Te da la `duration` exacta y los `captions` alineados por palabra, y con eso pones los tiempos de cada escena (`sceneWindow(t, start, end)`).
  - Usa voz en español de México con `--voice es-MX-JorgeNeural` (hombre) o `--voice es-MX-DaliaNeural` (mujer).
  - Instala las dependencias de Python solo dentro del proyecto, en `.venv` (nada global).

```bash
# Una sola vez: entorno de Python local al proyecto
python3 -m venv "$EXPLAINER_ROOT/.venv"
"$EXPLAINER_ROOT/.venv/bin/pip" install edge-tts numpy scipy pillow

# Voz neuronal gratis ($0, sin llave de API), en español:
"$EXPLAINER_ROOT/.venv/bin/python" "$EXPLAINER_ROOT/core/audio/tts_align.py" \
  --script-file narracion.txt \
  --lang es \
  --voice es-MX-JorgeNeural \
  --out-wav out/voice.wav \
  --out-json out/captions.json \
  --out-srt out/captions.srt
```

### Paso 3 · Escribe el HTML de la escena (determinista)
Crea `<proyecto>/index.html` e importa desde `/core/runtime/stage.js`, `/core/runtime/motion.js`, `/core/runtime/physical-world.js` (`createPhysicalWorld`, `PhysicalMaterials`, `drawMonumentType`, `drawPhysicalCaption`, `drawBoringCorporateSlide`, `drawPaperTearOverlay`, con `ACESFilmicToneMapping` de Three.js y sombras reales `PCFSoftShadowMap`), `/core/runtime/cinema.js`, `/core/runtime/cinema-fx.js`, `/core/runtime/primitives.js`, `/core/runtime/sketch-fx.js`, `/core/runtime/shaders.js` y `/core/runtime/three-helpers.js`:
- **Mundo físico, no tableros**: Sigue la §0 de `director-playbook.md`. Convierte las ideas abstractas en consecuencias físicas en 3D, con luz (torres que atraviesan nubes, tanques de vidrio que se vacían, monolitos en el desierto, palancas al sol), en lugar de cajas oscuras de SaaS con rectángulos brillantes. Alterna mundos de día o de galería con escenas oscuras y dramáticas, y respeta un límite estricto de texto (1 frase o número grande por momento, nada de etiquetas chiquitas amontonadas).
- **Estructura de cine en actos**: Divide cada video en 4 a 6 actos de cámara con `resolveScene(t, SCENES)`, subtítulos hechos a la medida del estilo (`drawStyledCaptions`, nunca una caja genérica) y cortes de cine (`drawCutTransition`).
- **Todo depende solo de `t`**: Nunca llames `Math.random()` ni `Date.now()`. Usa `createRng(seed)` y `noise2D(x, y, seed)` de `motion.js`.
- **Cámara viva, no presentación de diapositivas**: Envuelve cada momento en `st.useCamera({ zoom, x, y, shake, t }, () => { ... })` para que el cuadro siempre respire.
- **Texto registrado**: Dibuja todos los títulos, números, etiquetas y chips con `st.drawText(...)`, `st.drawParagraph(...)` y `st.drawChip(...)`. Así se proyectan y los revisa `readcheck` en automático.
- **Efectos de sonido**: Llena `events: [{ t, sfx, gain }]` con los 14 efectos procedurales que ya trae (`paper_flip`, `marker`, `whoosh`, `pop`, `click`, `keystroke`, `riser`, `sub_drop`, `chime`, `radar_ping`, `data_tick`, `glitch`, `shutter`, `stamp`).

### Paso 4 · Revisión obligatoria de lectura en los dos formatos
Antes de generar el MP4, SIEMPRE corre la revisión visual automática ([dual-aspect-qa.md](references/dual-aspect-qa.md)):

```bash
node "$EXPLAINER_ROOT/core/render/readcheck.mjs" <project-html-or-style> --aspect both
```

- Si sale `passed: false` (texto cortado en las orillas, una etiqueta encimada más de 32% sobre otra, o cuadros en blanco o congelados), corrige las coordenadas en `index.html` y vuelve a correrlo hasta que salga `"passed": true`. Haz como máximo 3 vueltas de corrección automática.

### Paso 5 · Mezcla el audio a `-14 LUFS` y genera el MP4 final en 1080p
Usa el armador de video de un solo comando (o corre `mix_master.py` + `render-video.mjs` por separado; ve [references/audio-tts-guide.md](references/audio-tts-guide.md)):

```bash
node "$EXPLAINER_ROOT/core/build-film.mjs" <project-html-or-style> \
  --aspect 16:9 \
  --fps 30 \
  --out out/explainer-16x9.mp4 \
  --poster out/poster.webp
```

Al final, saca 2 o 3 cuadros PNG representativos con `ffmpeg` y revísalos a ojo para confirmar que se ven bien antes de darle al usuario la ruta del MP4.
- Si el usuario siente que el código no logró el look que quería, dile con claridad qué partes sí se pueden ajustar (colores, ritmo, cámara, tipografía, estilo más cercano del catálogo) y cuáles no se pueden lograr solo con código.
