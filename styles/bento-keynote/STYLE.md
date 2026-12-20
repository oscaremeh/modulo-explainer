# 05 · Bento de presentación en titanio a plena luz (`bento-keynote`)

## ADN visual e identidad del medio
Toma como modelo **las presentaciones de hardware en un campus a plena luz del día y los tableros de especificaciones de la arquitectura suiza**. `bento-keynote` deja de lado el cliché del modo oscuro y usa un **escenario plateado, limpio y luminoso, como de arquitectura (`#ECEFF4`)**, con seis módulos Bento de precisión en blanco satinado.

En lugar de diapositivas fijas, `stage.useCamera()` convierte la cuadrícula de 6 mosaicos en una maqueta física: en el Acto I los mosaicos entran con resortes calculados; en el Acto II la cámara se clava `2.3×` en un chip neuronal de 16 núcleos con pulsos de datos animados en la placa; en el Acto III hace un barrido horizontal rápido del tacómetro de `120 FPS` a la barra de batería con `22×` de eficiencia; y en el Acto IV se aleja para mostrar el muro completo de especificaciones del producto estrella.

## Paleta de colores y materiales
- **Escenario plateado arquitectónico (`#ECEFF4`)**: Fondo claro de día (`#F5F7FB → #ECEFF4 → #DFE5F0`) con líneas finas de dibujo técnico de `1px` (`rgba(15, 23, 42, 0.045)`).
- **Tinta pizarra anodizada (`#0F172A`)**: Letras de presentación muy nítidas, base del chip neuronal y barra de subtítulos brutalista.
- **Cobalto de presentación (`#2563EB`)**: Pistas rápidas del bus de la placa, barrido del dial de 120Hz e insignias técnicas principales.
- **Violeta silicio (`#7C3AED`)**: Brillo de la matriz de núcleos neuronales, onda armónica y banda media del analizador de espectro.
- **Naranja titanio (`#F97316`)**: Celdas de batería de máxima eficiencia, línea diagonal de la transición tipo obturador y marca del tope de `-14 LUFS`.

## Coreografía de cámara virtual en 4 actos (20s)
1. **Acto I · Los mosaicos Bento entran en su lugar (`0.0s–5.0s`)**
   - La cámara se queda abierta (`zoom = 1.0`) mientras las 6 tarjetas Bento satinadas encajan en la cuadrícula `#ECEFF4` con `springStagger`, debajo del titular del lanzamiento.
2. **Acto II · Acercamiento macro `2.3×` al chip neuronal (`5.0s–10.0s`)**
   - `stage.useCamera` se acerca a `zoom = 2.3` directo sobre el **Mosaico 0 (chip de núcleo neuronal propio)** y muestra 24 pistas de circuito que salen del centro, paquetes de luz que corren y la matriz NPU de `4×4` núcleos encendida.
   - Los mosaicos que no están en foco (`1..5`) se oscurecen limpiamente (`cardAlpha = 0.24`, `textAlpha = 0`) para que sus etiquetas nunca se corten en el borde ni choquen entre sí.
3. **Acto III · Barrido horizontal rápido de telemetría (`10.0s–15.0s`)**
   - La cámara encuadra el **Mosaico 1 (dial de onda de `120 FPS`)** con `zoom = 1.82` y luego hace un barrido horizontal rápido y limpio de `0.55s` (`Easing.easeInOutQuart`) hacia el **Mosaico 2 (barra de eficiencia de batería `22×`)**, tanto en `16:9` como en `9:16`.
4. **Acto IV · Se revela el muro de especificaciones de 6 mosaicos (`15.0s–20.0s`)**
   - Un alejamiento suave a `zoom = 1.0` muestra los 6 módulos activos al mismo tiempo, con un brillo diagonal de titanio que los recorre y el cierre con la idea central.

## Matriz de especificaciones de los 6 mosaicos Bento
- **Mosaico 0 (`Neural Core`)**: chip `#0F172A` de `116×116`, `4×4` núcleos que laten, 24 pistas de placa (`48 TOPS`).
- **Mosaico 1 (`Frame Pacing`)**: tacómetro circular de 36 marcas + osciloscopio de 120Hz en vivo (`120 FPS`).
- **Mosaico 2 (`Power Efficiency`)**: barra de energía de litio de 14 segmentos + ícono de rayo (`22× FASTER`).
- **Mosaico 3 (`Zero API Cost`)**: emblema de escudo de GPU local + curva de ahorro (`$0.00 API`).
- **Mosaico 4 (`Dual Aspect`)**: estructuras de zona segura `16:9` + `9:16` entrelazadas y animadas (`16:9 + 9:16`).
- **Mosaico 5 (`Studio Mastering`)**: analizador de espectro de volumen de 18 bandas, tipo transmisión (`-14 LUFS`).

## Reglas de seguridad para los dos formatos y el readcheck (`16:9` y `9:16`)
- **Horizontal (`1920×1080`)**: matriz Bento de `3×2` (mosaicos de `560×342px`, `y = 204..912`) encima de los subtítulos `"swiss_brutal"` (`y = 988`).
- **Shorts verticales (`1080×1920`)**: matriz Bento de `2×3` (mosaicos de `456×404px`, `y = 296..1556`); el Mosaico 1 y el Mosaico 2 quedan lado a lado en la Fila 1 para que el Acto III siga siendo un barrido horizontal de verdad.
- El texto centrado dentro de cada mosaico (`maxWidth = 370px`) se queda a no más de `±185px` de `tile.cx`, lo que garantiza que todo quede `100%` dentro del cuadro incluso con `zoom = 2.3` en el `9:16` de `1080px` de ancho.

## Errores a evitar (prohibido)
- **Nunca** dejes el texto de los mosaicos fuera de foco con `alpha >= 0.45` mientras `zoom > 1.25` (se corta en los bordes).
- **Nunca** uses fondos oscuros `#070a12`; conserva la superficie clara de presentación de día `#ECEFF4`.
- **Nunca** llames a `stage.drawCaptions`, `stage.drawChapterRail` de la V1 ni a `Math.random()`.

## Referencia de cámara virtual y coordenadas de la cuadrícula
- **Cuadrícula horizontal (`1920×1080`)**:
  - `x0 = 96`, `y0 = 204`, `gap = 24`, `3` columnas (`560px`) × `2` filas (`342px`), borde inferior en `y = 912`.
- **Cuadrícula de Shorts verticales (`1080×1920`)**:
  - `x0 = 72`, `y0 = 296`, `gap = 22`, `2` columnas (`456px`) × `3` filas (`402px`), borde inferior en `y = 1546`.
  - El Mosaico 1 (`col 0, row 1`) y el Mosaico 2 (`col 1, row 1`) quedan uno junto al otro en horizontal en los dos formatos.
- **Ecuaciones de enfoque de cámara (`stage.useCamera`)**:
  - Acercamiento macro del Acto II (`zoom = 2.3`): `camX = tile0.cx - W * 0.5`, `camY = tile0.cy - H * 0.5 + yOffset`.
  - Barrido rápido del Acto III (`zoom = 1.82..1.86`): `camX = lerp(tile1.cx, tile2.cx, panP) - W * 0.5` durante `0.65s`.
  - Restar atención a los periféricos: los mosaicos fuera de foco se quedan con `cardAlpha = 0.18..0.24` y ponen `textAlpha = 0.0` durante los barridos de transición.
- **Audio y cortes**:
  - Música de fondo `"editorial_pulse"`, 10 efectos de sonido (`pop`, `shutter`, `ping`, `whoosh`, `impact`, `chime`), subtítulos `"swiss_brutal"` y cortes `"shutter"` (`#F97316` / `#0F172A`) en `[5.0, 10.0, 15.0]`.
