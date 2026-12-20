# CLAUDE.md · Módulo Explainer

Motor para hacer videos explicativos con código (Three.js + Canvas + SVG) y skill para Claude Code. Todo lo que ve el usuario va en español de México y las instrucciones son para Mac.

## Estructura

- `skills/modulo-explainer/SKILL.md`: flujo de la skill (empieza aquí). Guías extra en `skills/modulo-explainer/references/`.
- `core/runtime/`: motor del navegador (`stage.js` con `ExplainerStage`, `motion.js`, `primitives.js`, `three-helpers.js`…).
- `core/render/`: servidor local, revisión visual (`readcheck.mjs`) y captura a MP4 (`render-video.mjs`).
- `core/audio/`: voz y subtítulos (`tts_align.py`), efectos y música (`synth_audio.py`), mezcla final (`mix_master.py`).
- `core/build-film.mjs`: arma el video completo (revisión + voz + audio + MP4) con un comando.
- `core/scripts/`: generan el catálogo y la galería. `core/tests/run-all-tests.mjs`: pruebas.
- `styles/<id>/`: 132 estilos (`style.json`, `STYLE.md`, `demo/index.html`). Índice en `styles/INDEX.md`.
- `ejemplos/<nombre>/index.html`: videos de ejemplo. Los renders van en `salida/` (`muestras/` solo trae los ejemplos ya hechos para verlos).
- `docs/`: galería web (se genera; `docs/runtime` y `docs/demos` son copias de `core/runtime` y de las demos de `styles/`).

## Comandos

```bash
npm install                      # dependencias locales (nada global)
npm run serve                    # vista previa y galería en vivo
node core/render/readcheck.mjs <estilo-o-html> --aspect both    # revisión visual en 16:9 y 9:16
node core/build-film.mjs <estilo-o-html> --aspect 16:9 --out salida/video.mp4   # video final
npm run build:catalog            # después de agregar o cambiar un estilo
npm run build:gallery            # regenera docs/
npm test                         # todas las pruebas
```

Python va solo en el `.venv` del proyecto:

```bash
python3 -m venv .venv && .venv/bin/pip install edge-tts numpy scipy pillow
```

## Reglas del motor

1. **Siempre igual (determinista)**: lo que se dibuja depende solo de `t` (segundos). Nunca uses `Math.random()` ni `Date.now()`; usa `createRng(seed)` y `noise2D` de `core/runtime/motion.js`.
2. **Dos formatos**: cada escena se adapta a `16:9` (1920×1080) y `9:16` (1080×1920) con `st.isPortrait` y `st.safe`.
3. **Revisión obligatoria**: después de tocar `core/runtime` o una demo, corre `node core/render/readcheck.mjs <estilo-o-html> --aspect both` y `npm test`.

## Convenciones

- Nombre del producto: **Módulo Explainer**. Skill, paquete npm y comando: `modulo-explainer`.
- Repo: https://github.com/oscaremeh/modulo-explainer
- Nada pagado ni instalado de forma global.
