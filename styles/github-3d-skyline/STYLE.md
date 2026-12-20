# 04 · Ciudad de commits en Three.js y lanzamiento de repo (`github-3d-skyline`)

## ADN visual e identidad del medio
Hecho para **lanzamientos de repositorios open source, versiones mayores de CLI/SDK y videos de anuncio de GitHub Trending**, `github-3d-skyline` convierte el famoso mapa de calor de contribuciones en una **metrópolis ciberarquitectónica viva de 16×7 en Three.js (`112` torres iluminadas)**.

Cada rascacielos de commits se genera de forma determinista con `createRng(20261204)`, sin nada de variación aleatoria. Lleva una placa de neón luminosa en la punta y está montado sobre una base color pizarra de medianoche (`#060D14`) con niebla de profundidad exponencial. Un dron virtual a baja altura recorre el cañón esmeralda antes de que un monolito dorado de lanzamiento viral (`#FACC15`) se dispare `4×` por encima del horizonte mientras las estrellas de GitHub suben de `0` a `30,000 ★`.

## Paleta de colores y materiales
- **Pizarra ciber de medianoche (`#060D14`)**: cielo profundo, niebla exponencial (`density: 0.034`) y marco oscuro de la ventana de terminal.
- **Esmeralda de commits (`#10B981`)**: cuerpo PBR principal de los rascacielos (`metalness: 0.48, roughness: 0.26`), acentos de la cuadrícula y bordes del CLI.
- **Corona menta neón (`#34D399`)**: agujas de commits con mucha actividad, placas de luz en las azoteas, líneas guía y tinte de los cortes con destello.
- **Oro de lanzamiento viral (`#FACC15`)**: el monolito de ruptura `v2.0`, el anillo de onda expansiva en el suelo y la tarjeta de cifras (estrellas reales de GitHub o, si no hay, archivos/commits medidos en el repo; nunca un número de ejemplo).
- **Hielo de terminal (`#E2E8F0`)**: textos de comandos en monoespaciado nítido, insignias de PR y bloques de títulos.

## Coreografía de cámara y movimiento en 4 actos (20 s)
1. **Acto I · Erupción del horizonte esmeralda de 16×7 (`0.0s–5.0s`)**
   - Las `112` torres de commits brotan de la cuadrícula oscura de contribuciones en una ola cronológica de izquierda a derecha (`dt = localT - (week * 0.14 + day * 0.04)`).
   - Un barrido amplio de grúa en vista isométrica presenta la ciudad open source que crece bajo el título del lanzamiento.
2. **Acto II · Vuelo de dron a baja altura (`5.0s–10.0s`)**
   - La cámara baja a `y = 2.65` y se desliza por la avenida esmeralda brillante (`x: -6.4 → +3.6`), con una inclinación suave.
   - Dos etiquetas con líneas guía vectoriales de `three.project()` siguen a los rascacielos de los hitos (en un repo real muestran datos medidos: commits, forks o versión, y lenguaje · licencia).
3. **Acto III · Subida del monolito dorado 4× y tarjeta de cifras reales (`10.0s–15.0s`)**
   - La torre `(13, 3)` se enciende en dorado `#FACC15` y sube `4×` más alto (`1.65 → 6.60m`), con un anillo dorado 3D que se expande en el suelo y un resplandor cálido de luz puntual.
   - Un contador en el HUD sube de forma determinista de `0` a la cifra real: estrellas de la API pública de GitHub si las hay; si no, archivos (o commits) del repo local. Sin dato real, la tarjeta muestra el lenguaje principal en vez de un número.
4. **Acto IV · Cierre principal open source con `git clone` (`15.0s–20.0s`)**
   - Un alejamiento panorámico alto encuadra el horizonte iluminado en esmeralda y oro bajo una terminal nítida hecha con `drawWindowChrome` (`$ git clone ...` + `$ node core/cli.mjs render github-3d-skyline`).

## Especificaciones de geometría 3D, audio y subtítulos
- **Medidas de la cuadrícula**: `16` semanas (`x ∈ [-8.4, +8.4]`) × `7` días (`z ∈ [-3.36, +3.36]`), con una base de `0.84 × 0.84` por torre.
- **Mezcla de audio**: música `"cyber_grid"` + 9 efectos de sonido (`sub_hit`, `whoosh`, `ping`, `riser`, `impact`, `type_tick`, `chime`).
- **Presets de subtítulos y cortes**: barra inferior de log de CLI `"terminal_cli"` + cortes `"flash"` (`#34D399`) en `[5.0, 10.0, 15.0]`.

## Reglas de encuadre para los dos formatos (`16:9` y `9:16`)
- **Horizontal (`1920×1080`)**: las etiquetas del dron se reparten limpias en un carril superior (`y <= 320`) y uno medio-bajo (`y = 600..780`). La ventana de terminal del Acto IV (`960×188px`) va en la parte de arriba del cuadro (`y = 182..370`) y deja libre `y = 440..930` para la ciudad 3D.
- **Shorts verticales (`1080×1920`)**: aleja `camera.z` (`+4.2`), separa las etiquetas del Acto II en `safe.top + 22` y `H - 420` (`1500px`), y mantén todas las tarjetas del HUD estrictamente arriba de `y = 1580` para que nunca se encimen con `"terminal_cli"` (`y = 1665`).

## Errores que debes evitar (prohibido)
- **Nunca** uses `Math.random()` para la altura de las torres de commits. Siempre genera con `createRng(seed)` una sola vez al inicio, para que cada render sea idéntico cuadro por cuadro.
- **Nunca** llenes `stage.canvas` con un rectángulo opaco encima de `stage.glContainer`.
- **Nunca** llames a los antiguos `stage.drawCaptions` o `stage.drawChapterRail`.

## Referencia de la matriz de torres 3D y coordenadas de cámara
- **Instancias de rascacielos (`16 × 7 = 112` nodos)**:
  - Base: `0.84 × 0.84` con una separación de `1.12` de centro a centro (`plinth: 20.2 × 0.26 × 9.6`).
  - Niveles de intensidad (`0..3`): alturas base `[0.22, 0.68, 1.32, 2.15]` en `[0x064e3b, 0x047857, 0x10b981, 0x34d399]`, con placas de luz de `0.78×0.78` en las azoteas.
  - Aguja del lanzamiento viral (`w = 13, d = 3`): escala `4.0×` (`1.65 → 6.60`) en `#FACC15`, con `PointLight(0xfacc15, 4.2, 14)` y una onda de `RingGeometry` que se expande.
- **Keyframes de cámara de los 4 actos**:
  - Acto I: deslizamiento de grúa `[-10.8, 8.2, 12.6] → [-5.6, 6.2, 12.6]` (`+4.4z` en `9:16`).
  - Acto II: barrido de dron por la avenida `x: -6.6 → +2.8`, `y: 2.65` (`3.5` en `9:16`), `z: 5.8`.
  - Acto III: órbita alrededor de `(heroTower.x, 2.6, 0)` con radio `8.8` mientras el contador sube de `0` a la cifra real del repo.
  - Acto IV: alejamiento panorámico `[0.4, 7.0, 14.6]` que encuadra la tarjeta de CLI de `drawWindowChrome` arriba del horizonte.
