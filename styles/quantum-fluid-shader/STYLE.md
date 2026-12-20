# 18 · Metal líquido tornasol y campo de ondas en GLSL (`quantum-fluid-shader`)

## ADN visual e intención estética
Pensado para **lanzamientos de modelos de IA de frontera, anuncios de computación cuántica, presentaciones de audio y voz con redes neuronales, y conferencias de investigación de alto nivel**, este estilo combina dinámica de fluidos orgánica en GPU con física matemática de ondas.
En lugar de degradados fijos o tableros de alambre saturados, toda la pantalla respira como una membrana metálica continua calculada en GLSL: un movimiento browniano fraccional con doble deformación de dominio (`fbm(p + fbm(p + t))`) se transforma sin cortes en ondas de interferencia coherentes de dos emisores, que iluminan la tipografía de resultados en vidrio esmerilado que va encima.

Pilares estéticos clave:
- **Normales metálicas de película delgada**: Los gradientes del mapa de alturas por diferencias finitas generan en tiempo real el tornasol de Fresnel y crestas de brillo perlado muy nítidas.
- **Coreografía híbrida fija al pixel**: Los anillos de fase vectoriales en 2D de `stage.ctx` se fijan a las coordenadas UV exactas de los dos emisores de ondas en GLSL (`Ψ₁` y `Ψ₂`).
- **Sobriedad de conferencia editorial**: Mucho espacio vacío, tarjetas de vidrio esmerilado muy limpias y subtítulos serif muy ligeros.

## Paleta y mapeo tornasol
| Token | Hex | Papel en el shader y la interfaz |
| :--- | :--- | :--- |
| **Vacío abisal** | `#050816` | Valles de la superficie de metal líquido y fondos de las tarjetas esmeriladas. |
| **Cian cuántico** | `#00F5D4` | Crestas de ondas constructivas, anillos principales de latencia de razonamiento y barras de diferencia. |
| **Violeta armónico** | `#7B2CBF` | Tornasol de película delgada en las pendientes medias y acentos secundarios de acoplamiento modal. |
| **Magenta de fase** | `#FF007F` | Dispersión de Fresnel en los bordes de mayor curvatura y resaltados del benchmark SWE-Verified. |
| **Perla especular** | `#F8FAFC` | Brillos metálicos Blinn-Phong, titulares principales y subtítulos ligeros. |

## Coreografía del video en 4 actos (20 segundos)
1. **Acto I · Despertar de seda líquida (`0.0s–5.0s`)**
   - Seda líquida FBM con deformación de dominio a pantalla completa (`morph: 0.0 -> 0.14`) se ondula desde la oscuridad de `#050816` con crestas cromáticas cian y magenta.
   - Una revelación centrada fija `"FRONTIER MODEL v4"` con espaciado nítido y una insignia de lanzamiento.
2. **Acto II · Interferencia cuántica de dos fuentes (`5.0s–10.0s`)**
   - `u_params.x` transforma el shader (`0.18 -> 0.96`) en una interferencia concéntrica de ondas de dos fuentes (`sin(d₁ω - t) + sin(d₂ω - t)`).
   - Retículas 2D sincronizadas con los emisores (`Ψ₁ REASONING` y `Ψ₂ MULTIMODAL`) laten con el flujo de tokens en vivo (`128K Context · 340 tok/s`).
3. **Acto III · Resonancia armónica y tarjetas de benchmarks (`10.0s–15.0s`)**
   - Los picos de una red de nodos de onda estacionaria (`morph: 0.72`, con más energía especular) quedan debajo de tres tarjetas flotantes de vidrio con benchmarks (`MMLU-Pro 94.8%`, `SWE-Verified 82.6%`, `GPQA Quantum 91.2%`) y barras de progreso animadas en cian y magenta.
4. **Acto IV · Cierre en un horizonte tornasol sereno (`15.0s–20.0s`)**
   - `u_params.w` calma el campo hasta volverlo una ola amplia y horizontal, como espejo líquido, debajo del cierre `"FRONTIER MODEL v4"` y la etiqueta del endpoint de la API.

## Tipografía, audio y gramática de cine
- **Tipografía**: Sans geométrica nítida (peso `900` para `"FRONTIER MODEL v4"`, con espaciado apretado de `-2.5px`) junto con métricas de latencia en monoespaciada.
- **Subtítulos**: `drawStyledCaptions(stage, t, CAPTIONS, "minimal_whisper", { color: "#F8FAFC" })` con un degradado sutil abajo para que se lean sin esfuerzo.
- **Transiciones**: `drawCutTransition(stage, t, [5.0, 10.0, 15.0], "flash", { color: "#CCFBF1" })` — destellos ópticos limpios en cian perlado.
- **Audio**: pulso ambiental cristalino `"minimal_zen"` con las marcas `"riser"`, `"sub_hit"`, `"ping"`, `"pop"` y `"chime"`.

## Reglas de encuadre para ambos formatos (`16:9` y `9:16`)
- Normaliza las coordenadas del shader con `min(u_resolution.x, u_resolution.y)` y escala `emitterSep` (`0.34` en `16:9`, `0.24` en `9:16`) para que los dos centros de interferencia queden bien dentro de los márgenes seguros en vertical.
- Dibuja las tres tarjetas de vidrio del Acto III en una cuadrícula horizontal de 3 columnas en `16:9` y en una pila vertical compacta de 3 filas en `9:16`, siempre arriba de `H - 335`.
- Nunca tapes `stage.glContainer` con un relleno 2D opaco; usa tarjetas esmeriladas translúcidas `rgba(5, 8, 22, 0.68)` para que los reflejos del líquido brillen por debajo.

## Errores a evitar (prohibido estrictamente)
- **Nunca** llames a las funciones antiguas `stage.drawCaptions` o `stage.drawChapterRail`.
- **Nunca** uses `Math.random()`, `Date.now()` ni ruido de shader que no sea determinista.
- **Nunca** pintes un rectángulo opaco de canvas 2D encima de `stage.glContainer`; deja que el shader tornasol respire detrás de las tarjetas de vidrio translúcidas.
- **Nunca** uses funciones de GLSL que solo existen en WebGL 2 (`tanh`, `round`, límites de ciclo no constantes), porque fallan en la captura sin pantalla con WebGL 1.
- **Nunca** fijes posiciones X en pixeles pensadas solo para horizontal en las etiquetas de los emisores o en las tarjetas de benchmarks sin una variante adaptada para vertical.
- **Nunca** pongas textos o etiquetas a menos de `1.55x` el tamaño de letra en vertical, ni omitas `maxWidth` en `stage.drawText`.
