# 42 · Póster tipográfico brutalista de estilo suizo (`swiss-kinetic`)

## ADN visual y propósito editorial
Con raíces en el Estilo Tipográfico Internacional de Zúrich de los años cincuenta,
`swiss-kinetic` convierte argumentos estructurales y manifiestos de diseño
en pósters de museo en movimiento. Cada bloque, línea y titular se acomoda en una cuadrícula de columnas matemática y visible
sobre papel cálido de exposición (`#F4F1EA`), y combina letras neogrotescas en un `#0D0D0D` contundente con
bloques constructivistas en Naranja Internacional (`#FF3B00`) y Cobalto Zúrich (`#2563EB`).

## Paleta asignada y materialidad impresa
- **Papel de museo suizo (`#F4F1EA`)**:
  Papel de algodón cálido de archivo, con fibras de papel sutiles (`drawPaperBackground`).
- **Negro de imprenta grotesca (`#0D0D0D`)**:
  Líneas base gruesas de `3px–3.5px`, titulares neogrotescos alineados a la izquierda y bloques de tinta estructurales.
- **Naranja Internacional (`#FF3B00`)**:
  Bloques focales asimétricos principales, bandas de resaltado en movimiento y recuadros de proporción activos.
- **Cobalto Zúrich (`#2563EB`)**:
  Círculos de Fibonacci proporcionales, bandas tipográficas que se deslizan en sentido contrario y barras diagonales armónicas.
- **Piedra de dibujo técnico (`#78716C`)**:
  Líneas finas visibles de la cuadrícula modular de 12 y 6 columnas, y encabezados de folio tipo archivo de museo.

## Tipografía y dirección de sonido
- **Grotesca de titulares**: `Inter, "Helvetica Neue", Arial, sans-serif` (`weight: 900`, espaciado de `-3px` a `-5px`).
- **Folio y especificaciones**: `ui-monospace, "SF Mono", Menlo, monospace` (`weight: 700–900`, en mayúsculas).
- **Preset de subtítulos**: `"swiss_brutal"`, una barra arquitectónica sólida `#0D0D0D` con una pestaña inicial `#FF3B00`.
- **Transición de corte**: `"shutter"` (una cuchilla inclinada de prensa de imprenta en `#FF3B00` y `#0D0D0D` en `[5.0, 10.0, 15.0]`).
- **Música de fondo y efectos**: música `"editorial_pulse"` con acentos de `"stamp"`, `"shutter"`, `"whoosh"`, `"click"` e `"impact"`.

## Coreografía del corto en 4 actos (20 segundos)
1. **Acto 0 · `01` gigante y la cuadrícula asimétrica del póster encajando (`0.0s–5.0s`)**
   - Columnas modulares de líneas finas visibles enmarcan un `"01"` monumental recortado (`decorative: true`) sobre
     bloques geométricos `#FF3B00`, `#0D0D0D` y `#2563EB` que encajan de golpe.
   - Un texto grotesco grande alineado a la izquierda presenta `"OBJECTIVE / VISUAL / ORDER."`
2. **Acto 1 · Bandas tipográficas que se deslizan en sentido contrario (`5.0s–10.0s`)**
   - Tres bandas brutalistas de póster a todo lo ancho (`CLARITY`, `OVER`, `DECORATION`) se deslizan en direcciones opuestas
     en horizontal, dentro de bloques `#0D0D0D`, `#FF3B00` y `#2563EB`, con cuadritos índice que también se mueven.
3. **Acto 2 · Matriz de proporciones con barras y círculos (`10.0s–15.0s`)**
   - Una disección suiza matemática contrasta un campo `80% SIGNAL` (círculos proporcionales anidados en cobalto
     y naranja con la proporción áurea `1:1.618`) contra una columna negra densa `20% PURE INK`.
4. **Acto 3 · Cierre con ritmo diagonal de póster suizo (`15.0s–20.0s`)**
   - Barras inclinadas a `-45°` con anchos armónicos `1:2:3:5:8`
     laten con ritmo junto a `"FORM OBEYS RHYTHM."`

## Reglas de diseño para dos formatos (`16:9` y `9:16`)
- **Horizontal (`1920×1080`)**:
  Cuadrícula de póster de Zúrich de 12 columnas arriba de `y = 930`; columna de texto asimétrica a la izquierda junto con
  geometría constructivista a la derecha en los actos 0 y 3; división horizontal 80/20 en el acto 2.
- **Vertical (`1080×1920`)**:
  Diseño vertical de cartel callejero de 6 columnas arriba de `y = 1585`; los bloques principales verticales se apilan limpios arriba de
  los titulares alineados a la izquierda y dejan espacio libre arriba de los subtítulos `"swiss_brutal"` (`y = 1665`).
- Marca como `decorative: true` los números gigantes recortados y los adornos de folio de arriba, mantén un interlineado vertical de `>= 1.55×`
  y pasa un `maxWidth` explícito en cada `stage.drawText`.

## Errores que debes evitar (prohibido)
- **NUNCA** uses fondos oscuros `#070a12`, tarjetas redondeadas con efecto de vidrio ni brillos neón suaves y difuminados.
- **NUNCA** llames a `stage.drawCaptions` ni a `stage.drawChapterRail`.
- **NUNCA** uses `Math.random()` ni `Date.now()`.
