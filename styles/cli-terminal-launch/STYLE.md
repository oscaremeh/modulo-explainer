# 19 · Lanzamiento de CLI y herramientas de desarrollo en vidrio neón (`cli-terminal-launch`)

## Estética y para quién es
Está pensado para **quienes mantienen proyectos de código abierto, crean herramientas CLI, herramientas de compilación en Rust/TypeScript y agentes de programación con IA** que lanzan en redes sociales, GitHub y directorios de lanzamientos. Las grabaciones de una terminal negra se ven planas, con poco contraste, y se olvidan rápido en los feeds de redes donde todo pasa volando.

En cambio, este estilo monta una **terminal real de vidrio esmerilado (`backdrop-filter: blur(28px)`)** dentro de `stage.domLayer`, sobre un **fondo de pantalla de aurora en índigo, cian y fucsia, de escritorio moderno**, con acentos en cian neón (`#22D3EE`), ultravioleta (`#A855F7`), esmeralda (`#4ADE80`) y amarillo eléctrico (`#FACC15`).

## Paleta de colores e iluminación
- **Base índigo medianoche (`#0B1021`)**: un vidrio translúcido profundo (alfa de `78%–86%`) que mantiene el texto monoespaciado nítido y deja que la aurora brille suave detrás del panel.
- **Cian eléctrico (`#22D3EE`)**: borde principal de los bloques de comandos, nombre del paquete activo en la CLI y trazo de la minigráfica del shader de GPU.
- **Morado ultravioleta (`#A855F7`)**: resaltado de las banderas de la CLI (`--style`), minigráficas de los hilos de trabajo y brillo del borde de la ventana dividida.
- **Esmeralda neón (`#4ADE80`)**: barras de avance `[██████████] 100%`, insignias `EXIT 0` y avisos de confirmación `✓ Saved out/launch-1080p.mp4`.
- **Oro solar (`#FACC15`)**: el símbolo `$` del prompt, las lecturas de latencia en milisegundos (`140ms`, `90ms`, `55ms`) y las insignias del cierre.

## Coreografía visual en 4 actos (referencia de 20 s)
1. **Acto I · Terminal de vidrio con aurora y banner de bloques (`0.0s–5.0s`)**
   - Una ventana de terminal translúcida a tamaño completo (ocupa `84%` de la pantalla) entra inclinándose con un movimiento suave de resorte en 3D con CSS `perspective(1400px)`, sobre un escritorio con aurora animada y barra de estado.
   - Muestra un banner de bloques con degradado de varios colores (`███ EXPLAINER CLI v3.0`), un comando que se escribe rápido con resaltado de sintaxis (`$ node core/cli.mjs render cli-terminal-launch`) y 3 tarjetas de revisión previa de la arquitectura.
2. **Acto II · Proceso veloz en varios hilos y minigráficas (`5.0s–10.0s`)**
   - Barras de avance en bloques, verde esmeralda y cian, suben en paralelo hasta `100%` para `Three.js WebGL 140ms`, `Neural Voiceover 90ms` y `-14 LUFS Master 55ms`.
   - Tres tarjetas de telemetría en vivo dibujan minigráficas deterministas de CPU/GPU/jitter con `<svg>` en línea, que se actualizan suavemente en cada cuadro.
3. **Acto III · Espacio de trabajo dividido y aparición del reproductor (`10.0s–15.0s`)**
   - La terminal pasa a un espacio de trabajo dividido mientras se abre con efecto de resorte una elegante **ventana de reproductor de vista previa**, que muestra un render animado en 3D de un chip de IA de silicio y el despegue de un cohete, además de `✓ Saved out/launch-1080p.mp4 (4.2 MB)`.
4. **Acto IV · Tarjeta principal con el comando para correrlo (`15.0s–20.0s`)**
   - Todo se junta en una ventana con un llamado a la acción fuerte para desarrolladores, que destaca `$ node core/cli.mjs .` (desde el repo clonado; el paquete no está en npm) y las insignias `MIT Open Source` y `16:9 + 9:16 Native`. Las estrellas de GitHub solo aparecen si son reales.

## Estrategia para los dos formatos (`16:9` y `9:16`)
- **`16:9` horizontal (`1920×1080`)**:
  - Barra de menú de escritorio arriba y titular principal centrado (`64px`), ventana de vidrio a todo lo ancho de `1752px` en los actos I, II y IV, y división horizontal lado a lado (`45%` terminal a la izquierda, `52%` reproductor de vista previa a la derecha) en el acto III.
- **`9:16` vertical (`1080×1920`)**:
  - Tarjetas de telemetría apiladas en una sola columna, comandos en letra monoespaciada grande de `27px–34px` y espacio de trabajo dividido de arriba abajo (`39%` terminal arriba, `58%` reproductor de vista previa abajo) en el acto III.

## Reglas de ingeniería determinista y de readcheck
- **Estado que depende solo de `t`**: cada índice de letra escrita, porcentaje de avance, ángulo de inclinación 3D, ancho de la barra de reproducción y vértice de las polilíneas SVG es una función pura de `t` y `noise2D`; nada de `Math.random()` ni `Date.now()`.
- **Capas de canvas y DOM**: deja `stage.ctx` transparente encima de `stage.domLayer` para que `stage.drawText`, `drawStyledCaptions(..., "terminal_cli")` y `drawCutTransition(..., "flash")` se combinen limpio sobre el vidrio con `backdrop-filter` de CSS.
- **Etiquetas `data-rc` solo en hojas**: nunca pongas `data-rc` a la vez en un contenedor y en su hijo; ponlo solo en títulos o comandos finales que no se encimen, bien arriba de la barra de subtítulos (`H - 134` en `16:9`, `H - 305` en `9:16`).

## Puntos para personalizar
- Cambia `CMD_FULL` por tu propio comando de CLI (`node core/cli.mjs ...`, `cargo install ...`, `uvx ...`).
- Actualiza las 3 filas de avance del proceso en el acto II con las latencias reales de tu herramienta.
- Reemplaza la escena SVG de vista previa del acto III con el diagrama de tu producto, una gráfica de resultados o una insignia de arquitectura.

## Diseño de sonido y mapa de eventos (`EVENTS`)
| Momento | Efecto de sonido | Qué pasa en pantalla |
| :---: | :--- | :--- |
| `0.20s` | `whoosh` | Entrada en 3D del escritorio con aurora y de la ventana de vidrio esmerilado |
| `0.65s` | `type_tick` | Se escribe rápido `node core/cli.mjs .` con colores de sintaxis |
| `1.35s` | `ping` | Las tarjetas de revisión previa del motor quedan en su lugar |
| `5.00s` | `shutter` | Transición con destello hacia las barras de compilación en paralelo con 16 hilos |
| `6.40s` | `chime` | La barra esmeralda `[██████████] 100%` se completa |
| `10.00s` | `whoosh` | Las ventanas se deslizan al espacio dividido, horizontal o vertical |
| `10.70s` | `pop` | Aparece la vista del cohete y el chip en 3D en el reproductor de vista previa |
| `15.00s` | `sub_hit` | Composición final con el comando `node core/cli.mjs .` |
| `15.90s` | `chime` | Se resaltan `✓ READY TO RUN` y la insignia de licencia |

## Notas de rendimiento y captura
- Chromium sin interfaz (headless) captura el `backdrop-filter: blur(28px)` de CSS y los degradados de `<svg>` en línea a resolución lógica 1:1 (`1920×1080` o `1080×1920`), sin desenfoque por suavizado.
- Mantén los movimientos de la aurora en propiedades `translate(...) scale(...)` compuestas por la GPU para que la reproducción interactiva vaya fija a 60fps en la galería de muestra en vivo.
