# Cambios

## 0.1.0 · Módulo Explainer

Primera versión.

- Skill para Claude Code (`skills/modulo-explainer/`) que convierte una idea en un video explicativo animado.
- 132 estilos listos (ciencia en caricatura, mapas de noticiero, documental oscuro, cortes en 3D y muchos más), cada uno en `16:9` y `9:16`.
- Motor de video con código (`core/`): Three.js y Canvas, cámara virtual, subtítulos y capítulos; cada render sale igual.
- Revisión visual automática (`readcheck`) para que ningún texto se salga ni se encime.
- Audio: voz con `edge-tts` y subtítulos por palabra, efectos y música generados con código, y volumen final a `-14 LUFS`.
- Video final en MP4 a 1080p con un solo comando (`core/build-film.mjs`).
- Galería web en español (`docs/`) para ver los estilos en vivo y copiar la instrucción.
- Documentación y textos en español de México, con pasos para Mac.
