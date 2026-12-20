# 02 · Showreel 3D de apps para smartphone (`phone-spatial-reel`)

## ADN visual e identidad del medio
Pensado para **apps móviles estrella, asistentes de IA para el público y lanzamientos de fintech modernas**, `phone-spatial-reel` se aleja de los renders tecnológicos genéricos en cuartos oscuros y pone un smartphone 3D de titanio color desierto dentro de un **ciclorama arquitectónico cálido con luz de día (`#F5EFE6` → `#EAE2D3`)**.

En lugar de pegar un MP4 fijo sobre una maqueta, `build3DPhone()` mueve en vivo un `CanvasTexture` de HTML5 de `540×1120` a 60fps:
- La **píldora de estado** se abre: pasa de una píldora compacta (`164×42px`) a una cápsula de asistente de IA de `468×136px` con una onda de voz de 22 barras que reacciona.
- Un **anillo de ingresos de varios segmentos** se llena sin parar con cifras de dinero en vivo y bien formateadas (`$24,800 → $148,920`).
- **Tarjetas de fintech deslizables** se mueven en horizontal por la parte de abajo de la pantalla con un resorte calculado, mientras el cuerpo PBR de Three.js recibe brillos de borde azul cobalto y rosa del estudio.

## Paleta de colores y materiales
- **Ciclorama cálido de estudio (`#F5EFE6` / `#EAE2D3`)**: Degradado radial de papel de estudio aplicado a `stage.wrapper.style.background`, con un disco de sombra de contacto de Three.js que asienta el teléfono.
- **Tinta carbón editorial (`#111827`)**: Letras suizas de exhibición muy nítidas, cubierta de la píldora de estado y franja de subtítulos brutalista para que todo se lea bien con luz de día.
- **Cobalto eléctrico (`#2563EB`)**: Datos interactivos principales, etiquetas con línea en 3D, anillo orbital del estudio y acento del corte tipo obturador.
- **Magenta pulso (`#EC4899`)**: La energía de la onda de voz de la IA dentro de la píldora de estado abierta y la luz de relleno cálida.
- **Menta rendimiento (`#10B981`)**: Indicadores de cambios financieros positivos y el arco que completa el anillo de ingresos al subir.

## Coreografía de cámara y movimiento en 4 actos (20s)
1. **Acto I · El titanio sube girando (`0.0s–5.0s`)**
   - `build3DPhone({ bodyColor: 0xd6d3d1 })` sube desde `y = -2.85` hacia el ciclorama cálido con un giro sobre su eje que se va frenando (`-1.25π → +0.26 rad`) mientras arranca la pantalla en vivo.
   - Una insignia editorial arriba + un titular grueso en `#111827` plantean la idea del producto.
2. **Acto II · Acercamiento macro a la onda de voz de la píldora de estado (`5.0s–10.0s`)**
   - La cámara se acerca mucho al marco de arriba (`z = 5.15`, `lookAt y = 0.72`) mientras la píldora de estado se abre de golpe con barras de voz en vivo `#EC4899` / `#38BDF8`.
   - Dos líneas de etiqueta vectoriales con `three.project()` siguen en tiempo real puntos 3D sobre la píldora de estado y el carrusel de tarjetas.
3. **Acto III · Inclinación en dos ángulos y órbita de métricas en el espacio (`10.0s–15.0s`)**
   - El teléfono se inclina hacia un ángulo heroico compuesto (`pitch -0.22 rad`, `yaw +0.42 → -0.38 rad`), rodeado de cuatro tarjetas de métricas esmeriladas (`+38.4%`, `12 ms`, `60 FPS`, `$0 API`).
4. **Acto IV · Composición heroica asimétrica de estudio (`15.0s–20.0s`)**
   - Un alejamiento suave tipo grúa encuadra una composición editorial asimétrica del producto (en `16:9`, la idea central apilada a la izquierda y el smartphone 3D firme a la derecha; en `9:16`, la idea arriba y el aparato centrado abajo).

## Audio, subtítulos y transiciones
- **Música de fondo**: `"bento_warm"` con 9 efectos de sonido exactos al cuadro (`whoosh`, `pop`, `shutter`, `ping`, `click`, `chime`).
- **Estilo de subtítulos**: `"swiss_brutal"` (`bg: "#111827"`, `accent: "#2563EB"`, `color: "#F5EFE6"`).
- **Transiciones de corte**: barridos `"shutter"` en los segundos `[5.0, 10.0, 15.0]`.

## Reglas de encuadre para los dos formatos (`16:9` y `9:16`)
- **Horizontal (`1920×1080`)**: Tarjetas de métricas `2×2` a los lados (`w = 370px`) en el Acto III y una composición editorial alineada a la izquierda (`x = safe.left + 28`) frente al teléfono 3D movido a la derecha (`x = +1.72`) en el Acto IV.
- **Shorts verticales (`1080×1920`)**: Aleja `camera.z` (`+2.55`), baja el teléfono 3D (`y = -0.92`) en los Actos III–IV y apila las etiquetas de forma limpia dentro de `stage.safe` arriba de `y = 1580` para que nunca choquen con los subtítulos.
- Cada llamada a `stage.drawText` define `maxWidth` y deja una separación vertical entre líneas de `>= 1.55×`.

## Errores a evitar (prohibido)
- **Nunca** uses un fondo oscuro `#070a12`; la identidad de este estilo es el minimalismo cálido de estudio con luz de día (`#F5EFE6`).
- **Nunca** pintes un `ctx.fillRect(0, 0, W, H)` 2D opaco sobre `stage.canvas` (que está encima de `stage.glContainer` y taparía Three.js).
- **Nunca** uses `Math.random()`, `Date.now()`, `stage.drawCaptions` ni `stage.drawChapterRail`.

## Referencia de coordenadas del aparato 3D y del CanvasTexture
- **Cuerpo del teléfono**: placa metálica PBR de `2.15 × 4.45 × 0.22` (`bodyColor: 0xd6d3d1`, `metalness: 0.9`, `roughness: 0.18`).
- **Resolución de la pantalla en vivo**: `540 × 1120` píxeles lógicos (`SRGBColorSpace`):
  - `y = 26..162`: píldora de la píldora de estado que cambia de forma + onda de voz de 22 barras que reacciona.
  - `y = 196..606`: arco de ingresos de varios segmentos (`#2563EB`, `#EC4899`, `#10B981`) + lectura formateada del rendimiento neto.
  - `y = 636..898`: carrusel horizontal recortado, con resorte, de 3 tarjetas de acciones de fintech con minigráficas senoidales en vivo.
- **Esquema de luces**:
  - Hemisferio cielo/suelo (`0xfffbeb` / `0xd6cfc2`, intensidad `1.35`)
  - Luz principal del estudio (`0xffffff`, `[5, 9, 8]`, intensidad `2.5`)
  - Borde cobalto en órbita (`0x2563eb`, `x = -6 * cos(0.65t)`, intensidad `2.8`)
  - Relleno magenta cálido (`0xec4899`, `[6, -2, 5]`, intensidad `1.9`)
