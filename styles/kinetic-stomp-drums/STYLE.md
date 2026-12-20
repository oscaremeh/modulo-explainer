# 43 · Tipografía de percusión a pantalla completa (`kinetic-stomp-drums`)

## ADN visual y propósito comercial
Pensado como un repaso ultrarrápido de lanzamiento, `kinetic-stomp-drums` convierte textos de lanzamiento contundentes en percusión física. En lugar de pantallas
oscuras fijas o fundidos lentos, cada golpe de ~2.25s–2.5s cambia TODA la pantalla, de borde a borde, entre
cinco colores intensos, mientras palabras grotescas que llenan el cuadro caen de golpe hacia el centro con resortes calculados,
bloques girados, golpes de cursor en picada y rayos geométricos que giran.

## Paleta asignada y ciclo de inversión de color
- **Verde lima eléctrico (`#BEF264`)**:
  Fondo del gancho inicial del Acto 0, inversión estroboscópica del Golpe 06 y bloque de realce principal del Acto 3.
- **Negro obsidiana (`#09090B`)**:
  Tipografía negra muy nítida sobre campos brillantes, fondo de máxima intensidad del Golpe 04 y vacío del estudio en el Acto 3.
- **Azul cobalto intenso (`#2563EB`)**:
  Fondo de pantalla completa del Acto 1 (escribir el prompt) e insignia de especificaciones del Acto 3.
- **Coral encendido (`#FB7185`)**:
  Fondo del Acto 2 (motor de render a 60fps) y destello estroboscópico del borde en el final del Acto 3.
- **Blanco destello puro (`#FFFFFF`)**:
  Inversión de color a pantalla completa del Golpe 02, bloques de fondo nítidos y textos de alto contraste en cobalto u obsidiana.

## Tipografía y dirección de audio de percusión
- **Letra de impacto**: `Inter, "SF Pro Display", -apple-system, sans-serif` (`weight: 900`, espaciado de `-4.5px`).
- **Contadores de golpes y etiquetas tipo terminal**: `ui-monospace, "SF Mono", Menlo, monospace` (`weight: 700–800`).
- **Estilo de subtítulos**: `"kinetic_pop"`, resalta palabra por palabra y va anclado en la zona segura de abajo.
- **Transición de corte**: `"shutter"` (barrido rápido de percusión en `#09090B` y `#BEF264` en `[4.5, 9.0, 13.5]`).
- **Música de fondo y efectos (Foley)**: música `"kinetic_drums"` sincronizada con `"impact"`, `"sub_hit"`, `"click"`, `"pop"` y `"shutter"`.

## Coreografía del corto en 4 actos (18 segundos)
1. **Acto 0 · Golpe inicial en verde lima eléctrico (`0.0s–4.5s`)**
   - Abre a pantalla completa en verde lima eléctrico `#BEF264` (`0.0s–2.5s`) y se invierte de golpe a blanco puro `#FFFFFF`
     con el golpe de percusión de `2.5s`.
   - Un enorme `"STOP / SCROLLING."` cae de golpe sobre un bloque girado, con una barra de subrayado y corchetes de ritmo en las esquinas.
2. **Acto 1 · Prompt en cobalto y golpe del cursor (`4.5s–9.0s`)**
   - Cambia a cobalto `#2563EB` (`4.5s–7.0s`) y se invierte de golpe a obsidiana `#09090B` en `7.0s`.
   - `"WRITE / ONE PROMPT."` cae dentro de un marco grueso mientras un cursor vectorial gigante entra en picada y hace clic.
3. **Acto 2 · Rayos a 60 FPS en coral encendido (`9.0s–13.5s`)**
   - Cambia a coral encendido `#FB7185` (`9.0s–11.5s`) y se invierte de golpe a verde lima eléctrico `#BEF264` en `11.5s`.
   - Un estallido de 28 rayos que gira enmarca `"RENDER / 60 FPS."` con bloques de fondo sólidos y nítidos.
4. **Acto 3 · Cierre del estudio en obsidiana (`13.5s–18.0s`)**
   - Se fija en obsidiana `#09090B` con `"OWN YOUR / STUDIO."` en `#FFFFFF` y `#BEF264`, más una etiqueta de llamada a la acción para ambos formatos.

## Reglas de diseño para ambos formatos (`16:9` y `9:16`)
- **Horizontal (`1920×1080`)**:
  Las líneas principales (`124px`) y las sub-insignias se quedan siempre arriba de `H * 0.68` (`y <= 724`), con una separación
  vertical entre líneas de `1.58×`; los subtítulos `"kinetic_pop"` corren limpios en `y = 994`.
- **Vertical (`1080×1920`)**:
  Las líneas de impacto que detienen el scroll (`106px`) se centran entre `y = 560` y `y = 920` (`< H * 0.68 = 1305`),
  y dejan bastante aire vertical arriba de los subtítulos `"kinetic_pop"` (`y = 1665`).
- Pasa siempre `maxWidth: safe.w - 84` en las palabras de impacto para que los golpes de zoom de la cámara nunca corten los bordes del cuadro.

## Errores a evitar (prohibiciones estrictas)
- **NUNCA** hagas cajas fijas tipo tablero, fundidos lentos y suaves ni paletas apagadas de bajo contraste.
- **NUNCA** llames a `stage.drawCaptions` ni a `stage.drawChapterRail`.
- **NUNCA** uses `Math.random()` ni `Date.now()`.
