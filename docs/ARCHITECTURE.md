# Arquitectura técnica (`ARCHITECTURE.md`)

Módulo Explainer crea videos explicativos en MP4 a 1080p, siempre iguales para el mismo código, y vistas previas web a 60 fps. Todo se hace con código (`HTML5 + Canvas HiDPI + SVG + Three.js`), **sin pagar APIs de generación de imagen o video**.

```text
Guion / tema / audio
   │
   ├──► 1. HTML de la escena (`window.seekTo(t)` con `ExplainerStage`)
   │       ├─ Dos formatos: `16:9` (1920×1080) y `9:16` (1080×1920)
   │       ├─ Cámara virtual (`pan`, `zoom`, `rotate`, `shake`)
   │       └─ Registro automático de textos en pantalla (`__EXPLAINER_READCHECK__`)
   │
   ├──► 2. Revisión visual (`core/render/readcheck.mjs`)
   │       ├─ Que ningún texto se salga del cuadro ni se encime con otro
   │       └─ Que la imagen tenga luz y movimiento entre cuadros
   │
   ├──► 3. Voz y audio (`core/audio/`)
   │       ├─ `tts_align.py`: voz con `edge-tts` y tiempos por palabra (`.srt` + `captions.json`), con respaldo sin internet
   │       ├─ `synth_audio.py`: 14 efectos de sonido y 6 fondos musicales generados con código (48 kHz estéreo, NumPy/SciPy)
   │       └─ `mix_master.py`: baja la música cuando habla la voz (-9 dB) y deja el volumen final en `-14 LUFS` con FFmpeg
   │
   └──► 4. Captura cuadro por cuadro (`core/render/render-video.mjs`)
           └─ Chrome sin ventana (`playwright-core`) llama `seekTo(i / fps)` ──► MP4 H.264 con FFmpeg + WebP animado + portada
```

---

## Regla del tiempo

Cada escena o demo de estilo es un documento HTML (módulo ES) que usa `ExplainerStage`:

```js
import { ExplainerStage } from "/core/runtime/stage.js";

const stage = new ExplainerStage({
  id: "mi-video",
  title: "Cómo funcionan las bases de datos vectoriales",
  duration: 15,
  fps: 30,
  bgm: "bento_warm",
  narration: "Guion opcional para la voz y los subtítulos automáticos.",
  chapters: [{ title: "01 · Embeddings", start: 0, end: 5 }],
  captions: [{ start: 0.2, end: 4.8, text: "Cada frase se vuelve un punto en un espacio de muchas dimensiones." }],
  events: [{ t: 0.3, sfx: "whoosh" }, { t: 2.1, sfx: "pop" }],
});

stage.start((t, st) => {
  // Dibuja solo en función de `t` (segundos). ¡Nunca uses Math.random() ni Date.now()!
});
```

### Por qué `render(t)` es mejor que grabar la pantalla

Grabar la pantalla en tiempo real pierde cuadros cuando la computadora se satura y se desfasa de la voz. Aquí Chrome avanza con `window.seekTo(cuadro / fps)`, un cuadro a la vez. Así, aun las escenas 3D pesadas o con 500 partículas salen a **30 o 60 fps exactos**, sin saltos, sin importar la carga de la máquina.

---

## Comandos principales

```bash
# 1. Abrir la vista previa local (con barra de tiempo y cambio 16:9 <-> 9:16)
npm run serve

# 2. Revisar un estilo o un HTML propio en los dos formatos
node core/render/readcheck.mjs halftone-editorial-map --aspect both

# 3. Hacer el video completo (voz, efectos, -14 LUFS, MP4 + vista WebP) con un solo comando
node core/build-film.mjs halftone-editorial-map --out out/halftone-demo.mp4 --webp out/halftone.webp --poster out/halftone-poster.webp

# 4. Correr todas las pruebas del repositorio
npm test
```
