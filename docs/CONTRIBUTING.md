# Cómo contribuir a Módulo Explainer

Las contribuciones son bienvenidas bajo la **licencia MIT**: estilos visuales nuevos hechos con código, componentes reutilizables para `primitives.js`, efectos de sonido generados con código o arreglos de errores.

## Agregar un estilo visual nuevo

1. Elige una de las 8 categorías (`01-product-launch` a `08-creative-brand`) y crea `styles/<nombre-del-estilo>/`:
   - `style.json`: datos del estilo (`id`, `station`, `order`, `titleEn`, `titleZh`, `taglineEn`, `taglineZh`, `palette`, `bgm`, `bestForEn`, `bestForZh`, `demoTitleEn`, `demoTitleZh`, `duration`, `supports: ["16:9", "9:16"]`, `tech`).
   - `STYLE.md`: guía corta (40 a 65 líneas) del estilo visual y del movimiento, para agentes de código.
   - `demo/index.html`: demo de 12 segundos en 3 partes, hecha con `/core/runtime/stage.js` y siempre igual en cada render.
2. Cumple las **3 reglas de calidad**:
   - **Siempre igual**: nunca uses `Math.random()` ni `Date.now()`. Usa `createRng(seed)` y `noise2D` de `/core/runtime/motion.js`.
   - **Dos formatos**: revisa que se vea bien en `16:9` (`1920×1080`) y en `9:16` (`1080×1920`) con `st.isPortrait` y `st.safe`.
   - **Cero errores en la revisión visual**:
     ```bash
     node core/render/readcheck.mjs <nombre-del-estilo> --aspect both
     ```
3. Vuelve a generar el catálogo y corre las pruebas:
   ```bash
   npm run build:catalog
   npm test
   ```
