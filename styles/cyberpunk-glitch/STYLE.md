# 40 · HUD glitch de alto voltaje en amarillo cyber (`cyberpunk-glitch`)

## ADN visual e intención estética
Diseñado para **lanzamientos de infraestructura de GPU e IA de alta velocidad, explicaciones de ciberseguridad y defensa contra intrusiones, benchmarks de hardware para gaming y esports, y trailers de alto impacto para redes sociales**. Este estilo toma un golpe gráfico industrial, filoso y directo de ciencia ficción distópica.
En vez de las típicas cajas azul marino oscuro, este mundo llena cuadros completos con el inconfundible **amarillo cyber (`#FCEE0A`)** y el **negro vacío (`#09090B`)**: placas tácticas con esquinas biseladas a `45°`, franjas de precaución diagonales animadas, códigos de barras industriales verticales, matrices de enlace neuronal en `#00F0FF` y cortes cromáticos RGB en `#FF003C`.

Sellos visuales principales:
- **Polaridad entre amarillo cyber (`#FCEE0A`) y negro vacío (`#09090B`)**: inversiones extremas de figura y fondo entre el acto I (cuadro de advertencia amarillo a sangre completa) y el acto II (negro vacío + HUD de intrusión neuronal en `#00F0FF`).
- **Geometría estricta con biseles a `45°`**: cero esquinas redondeadas suaves. Cada panel, medidor de rendimiento y emblema táctico usa biseles recortados a `45°` (`chamferPath`), franjas de peligro y datos en código de barras.
- **Cortes cromáticos deterministas**: desplazamientos horizontales de franjas RGB con `noise2D` y semilla, en cian `#00F0FF` y rojo carmesí `#FF003C`.

## Paleta y papeles tácticos
| Token | Hex | Papel en el HUD cibernético |
| :--- | :--- | :--- |
| **Amarillo cyber** | `#FCEE0A` | Fondo de advertencia a pantalla completa en los actos I y IV, barra de rendimiento en sobremarcha y texto de subtítulos. |
| **Negro vacío** | `#09090B` | Franjas de peligro diagonales, placas de blindaje biseladas, el vacío del HUD del acto II y la barra brutalista. |
| **Cian neuronal** | `#00F0FF` | Matriz hexadecimal de intrusión, ondas de flujo de datos sintéticos y franja glitch RGB izquierda. |
| **Rojo glitch** | `#FF003C` | Alertas de amenaza, miras de objetivo, pestaña brutalista suiza y franja glitch RGB derecha. |
| **Blanco núcleo** | `#FFFFFF` | Números pico de los datos, nodos hexadecimales fijados y chispas de alto voltaje. |

## Coreografía del corto en 4 actos (20 segundos)
1. **Acto I · Advertencia industrial a pantalla completa en amarillo cyber (`0.0s–5.0s`)**
   - Cuadro a sangre completa en amarillo cyber `#FCEE0A` con franjas de peligro `#09090B` a `45°` que se desplazan, datos en código de barras vertical que escanean y tipografía negra gigante con biseles (`"HIGH-VOLTAGE NEURAL ENGINE"`).
2. **Acto II · Matriz invertida de intrusión por enlace neuronal (`5.0s–10.0s`)**
   - Inversión brusca a `#09090B` / `#00F0FF`: una matriz hexadecimal de intrusión de `5×4` fija nodos daemon (`BD -> E9 -> 55 -> FF`) junto a ondas neuronales en vivo y `"BREACH PROTOCOL: 99.8%"`.
3. **Acto III · Onda expansiva de rendimiento: amenaza contra defensa (`10.0s–15.0s`)**
   - Dos zonas de batalla biseladas enfrentan la limitación vieja en rojo (`14.2 MB/s`) contra una barra explosiva de sobremarcha neuronal en `#FCEE0A` / `#00F0FF` que se dispara hasta `248.0 GB/s (17.5x)` con ráfagas de cortes RGB.
4. **Acto IV · Cierre con escudo cibernético biselado (`15.0s–20.0s`)**
   - El blindaje táctico exterior en `#FCEE0A` se fija sobre una insignia cibernética octagonal `#09090B` con dos chevrones vectoriales `#00F0FF` / `#FF003C` y la frase `"MAXIMUM VOLTAGE. ZERO LATENCY."`

## Tipografía, audio y lenguaje de cine
- **Tipografía**: grotesca industrial en mayúsculas y ultranegritas (`Inter, "SF Pro Display", sans-serif`, peso `900`) combinada con datos en monoespaciada muy nítida (`ui-monospace, Menlo`).
- **Subtítulos**: `drawStyledCaptions(stage, t, CAPTIONS, "swiss_brutal", { bg: "#09090B", accent: "#FF003C", color: "#FCEE0A" })`.
- **Transiciones**: `drawCutTransition(stage, t, [5.0, 10.0, 15.0], "glitch")`, cortes cromáticos en franjas con mucha energía.
- **Audio**: bajo de sintetizador agresivo `"cyber_grid"` con los efectos `"glitch"`, `"sub_hit"`, `"impact"`, `"type_tick"`, `"riser"` y `"ping"`.

## Reglas de encuadre para dos formatos (`16:9` y `9:16`)
- Deja todas las placas tácticas biseladas y las cintas de peligro dentro de `[safe.top, floorY]` (`floorY = H - 325` en `9:16`, `H - 155` en `16:9`) para que los subtítulos `"swiss_brutal"` queden limpios debajo.
- En el acto II, pon la matriz hexadecimal de intrusión de `5×4` y el panel de datos de `99.8%` lado a lado en `16:9` y apilados en vertical en `9:16`; marca cada celda hexadecimal del fondo como `decorative: true`.

## Errores que debes evitar (prohibido)
- **Nunca** uses esquinas redondeadas suaves (`roundRect(..., 24)`) ni degradados pastel; usa siempre biseles duros a `45°` y el contraste fuerte de `#FCEE0A` / `#09090B` / `#00F0FF` / `#FF003C`.
- **Nunca** llames a `stage.drawCaptions` ni a `stage.drawChapterRail`, y **nunca** uses `Math.random()`.

## Lista de verificación
- Corre `node core/render/readcheck.mjs cyberpunk-glitch --aspect both` y confirma `passed: true` tanto en `16:9` como en `9:16`.
- Confirma que los actos I y IV llenan toda la pantalla con amarillo cyber `#FCEE0A`, enmarcado por franjas de peligro `#09090B` a `45°` que se desplazan.
- Confirma que el acto II se invierte limpio a negro vacío `#09090B` + cian neuronal `#00F0FF` y fija `4/4` nodos hexadecimales de intrusión.
- Confirma que la batalla de rendimiento del acto III contrasta la limitación roja de `14.2 MB/s` contra la sobremarcha amarilla de `248.0 GB/s` (`17.5x`).
- Confirma que todos los contenedores tácticos usan esquinas biseladas a `45°` con `chamferPath` y no las típicas pastillas de `roundRect`.
- Confirma que los subtítulos `"swiss_brutal"` se dibujan con `{ bg: "#09090B", accent: "#FF003C", color: "#FCEE0A" }` limpios debajo de `floorY`.
- Confirma que los cortes glitch RGB usan desplazamientos deterministas con `noise2D`, sin ninguna llamada a `Math.random()`.
