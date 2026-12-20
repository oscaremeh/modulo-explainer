# 32 · Refactor cinematográfico en el IDE y flamegraph (`cinema-code-diff`)

## ADN visual y dirección estética
Pensado para **herramientas para desarrolladores, asistentes de código con IA, blogs de ingeniería de sistemas, equipos de compiladores y casos de estudio de backends de alto rendimiento**.
En lugar de capturas diminutas e ilegibles de un editor, este estilo convierte un refactor de código en una experiencia de cine en movimiento, con un tema oscuro atenuado en tonos azul noche.
Cada cuadro junta código nítido con resaltado de sintaxis y datos del profiler que casi se pueden tocar: zonas calientes en rojo que laten, filas `-` / `+` del git diff que se colapsan como objetos físicos, un flamegraph de CPU que se comprime en vivo, medidores de memoria que bajan y una matriz animada de 148 pruebas de CI.

## Paleta de colores y sistema de materiales
| Papel | Hex | Uso visual |
| :--- | :--- | :--- |
| **Lienzo oscuro de editor** | `#0D1117` | Fondo principal del editor profesional, junto con paneles de ventana `#161B22` y líneas finas `#30363D` |
| **Rojo de zona caliente** | `#F85149` | Pulso de calor en el cuello de botella `O(n²)`, filas borradas `-` del diff y la meseta lenta de `840ms` en el flamegraph |
| **Verde esmeralda de benchmark** | `#3FB950` | Filas `+` del diff con el `Map` vectorizado, la traza optimizada de `3.8ms` y la matriz de CI aprobada `148/148` |
| **Azul cielo de identificadores** | `#58A6FF` | Tipos de TypeScript, llamadas a métodos, el láser de barrido del diff y las barras de asignación de memoria |
| **Orquídea de palabras clave** | `#D2A8FF` | Palabras clave del lenguaje (`export`, `function`, `const`, `return`) y acentos del recuadro de aceleración |

## Tipografía, audio y transiciones
- **Paneles de código y diff**: `ui-monospace` / `"SF Mono"` / `Menlo` con peso `600–700`, interlineado amplio de `46px` y números de línea en el margen.
- **Métricas y titulares**: `Inter` con peso `800–900` para los contadores dramáticos `840ms -> 3.8ms` (`220x SPEEDUP`).
- **Preset de subtítulos**: `"terminal_cli"`, una barra de prompt de terminal con marca de tiempo en el margen seguro de abajo.
- **Modo de corte**: `"shutter"` (`#58A6FF` / `#0D1117`), que corta limpio entre los actos del editor, el diff, el flamegraph y la suite de CI.
- **Música y efectos**: música de fondo `"editorial_pulse"` sincronizada con `sub_hit`, `type_tick`, `shutter`, `whoosh`, `pop`, `impact` y `chime`.

## Coreografía del corto en 4 actos (20 segundos)
1. **Acto 0 · Foco en la zona caliente anidada `O(n²)` (`0.0s–5.0s`)**
   - La ventana principal del IDE (`reconcileOrders.ts — Profiler Attached`) muestra un ciclo anidado que recorre `orders × fills`.
   - Bandas de calor rojas del profiler laten detrás de las líneas 14–18, junto a una tira de datos en vivo con picos de `840ms P99 LATENCY`.
2. **Acto 1 · Barrido del git diff en vivo (`5.0s–10.0s`)**
   - Animación de git diff unificado: las filas rojas `-` del ciclo anidado se comprimen y se apagan, mientras las filas verdes `+` con el `HashMap` vectorizado (`new Map(...)` + búsqueda `O(1)`) se deslizan suavemente a su lugar detrás de un láser de diff `#58A6FF` que barre la pantalla.
3. **Acto 2 · Flamegraph de CPU lado a lado y caída de memoria (`10.0s–15.0s`)**
   - Vista dividida de datos: la pila del flamegraph de CPU colapsa `nestedScan() 98.4%` hasta dejar una tirita delgadísima de `hashLookup() 0.45%`.
   - Un contador de latencia en movimiento se desploma de `840.0ms -> 3.8ms` (`220x SPEEDUP`) mientras la memoria heap baja de `412 MB -> 18 MB`.
4. **Acto 3 · Cierre con la suite de benchmarks de CI (`15.0s–20.0s`)**
   - Una tarjeta de verificación a pantalla completa enciende una matriz de `148` puntos de prueba en oleadas verdes, debajo de una insignia en negritas **`✓ 148/148 BENCHMARKS PASSED`**.

## Reglas de diseño para dos formatos (`16:9` y `9:16`)
- **Horizontal (`16:9`, `1920×1080`)**: panel de editor ancho tipo cine (`1560px` de ancho) en los actos 0–1; tarjetas de flamegraph y de aceleración lado a lado en el acto 2.
- **Shorts verticales (`9:16`, `1080×1920`)**: diseño apilado pensado para celular. Arriba, tokens de código breves protegidos con `maxWidth`; abajo, la tarjeta del profiler y la latencia en vivo, bien apilada, dejando un espacio de `>= 90px` sobre la barra `"terminal_cli"` (`y < 1580`).
- Las líneas con resaltado de sintaxis y varios tokens registran un solo ancla de caja por fila (`decorative: true` en los fragmentos finales) y respetan estrictamente el límite del margen derecho.

## Errores que debes evitar (prohibido)
- **Nunca** amontones 40 líneas de código microscópico de `11px`; deja el código en `21px–25px` para que se lea como en cine, con 7–8 líneas enfocadas como máximo.
- **Nunca** llames a las funciones viejas `stage.drawCaptions` ni `stage.drawChapterRail`.
- **Nunca** uses `Math.random()` ni `Date.now()`; todo el temblor de la latencia, el ancho del flamegraph y las oleadas de puntos de CI deben ser funciones 100% deterministas de `t`.

## Lista para adaptarlo a producción
1. Toma solo las 4–7 líneas más importantes del diff real de antes y después del PR, para que cada token se lea bien en la pantalla de un celular.
2. Divide cada línea de código en pares `[text, hexColor]` (`#D2A8FF` para palabras clave, `#58A6FF` para llamadas y tipos, `#3FB950` para comentarios, `#E6EDF3` para identificadores).
3. Pon tu caída real de latencia P99, tu multiplicador de rendimiento (`e.g. 220x`) y tu diferencia de memoria en las tarjetas de flamegraph y contador del acto 2.
4. Ajusta el número de la matriz de pruebas del acto 3 al total real de tu suite de benchmarks de CI (`e.g. 148/148`).
5. Corre `node core/render/readcheck.mjs cinema-code-diff --aspect both` para confirmar que no hay choques con el margen ni con los subtítulos.
