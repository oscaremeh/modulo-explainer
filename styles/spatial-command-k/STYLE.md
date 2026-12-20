# 03 · Command-K espacial y vidrio aurora (`spatial-command-k`)

## ADN visual e identidad del medio
Pensado para **herramientas modernas para desarrolladores, paletas de comandos con IA, plataformas de nube en el edge y lanzamientos de SaaS con paleta de comandos minimalista**, `spatial-command-k` combina un **shader GLSL de degradado tipo aurora en WebGL1, corriendo en vivo en la GPU**, debajo de **superficies de interfaz 2D de vidrio esmerilado**, con orillas muy nítidas.

En vez de rectángulos oscuros y quietos, el fondo respira todo el tiempo con listones de seda deformados en cian (`#38BDF8`), violeta orquídea (`#C084FC`) y rosa (`#F43F5E`) sobre un ciruela obsidiana profundo (`#120826`). Paneles de vidrio translúcido flotan sobre `stage.glContainer` con brillos especulares en la orilla de arriba, teclas de teclado que se sienten reales, resultados de búsqueda que entran escalonados con rebote y una onda expansiva física conectada directo a los uniforms del fragment shader.

## Paleta de colores y materiales
- **Base ciruela obsidiana (`#120826`)**: Lienzo nocturno profundo que sostiene los listones de aurora en WebGL1 sin aplastar el detalle de las sombras.
- **Cian aurora (`#38BDF8`)**: Cursor de comando activo, aura de la tecla `⌘K`, anillo principal de la onda expansiva y arcos de las rutas globales en el edge.
- **Violeta orquídea (`#C084FC`)**: Armónico secundario de la seda en el shader, tono del borde especular del vidrio y brillo de la selección con el teclado.
- **Rosa intenso (`#F43F5E`)**: Resaltado lleno de energía del disparador de despliegue y pulso exterior de la onda expansiva.
- **Blanco escarcha (`#F8FAFC`)**: Tipografía de la interfaz con alto contraste e íconos vectoriales nítidos (`alpha >= 0.92` para las etiquetas principales).

## Coreografía de cámara y movimiento en 4 actos (20s)
1. **Acto I · Arranque con el buscador `⌘K` (`0.0s–5.0s`)**
   - Una barra de búsqueda `⌘K` de vidrio esmerilado brinca al centro del escenario (`spring(localT * 1.55)`) sobre olas de aurora en la GPU.
   - Unas teclas que se escriben en vivo, siempre igual, teclean `"Deploy global edge cluster..."`, con anillos de pulso sincronizados en las teclas y un cursor que parpadea.
2. **Acto II · Los resultados se abren en abanico y se navega con el teclado (`5.0s–10.0s`)**
   - La barra de comandos se acomoda hacia arriba mientras 4 filas de acciones se despliegan en abanico abajo con `springStagger`.
   - La barra brillante de selección del teclado recorre la lista (`0 → 1 → 2 → 3`) antes de quedarse en `"⚡ Ship in 80ms"`.
3. **Acto III · Clic del cursor, onda de aurora y mapa global del edge (`10.0s–15.0s`)**
   - Un puntero vectorial animado se desliza hasta `"⚡ Ship in 80ms"` y hace clic (`t = 10.72s`), lanzando anillos concéntricos de onda expansiva tanto en el HUD 2D como en el shader de la GPU (`u_params.x`).
   - Un panel `drawWorldMap` de vidrio esmerilado muestra 6 trayectorias `drawRouteArc` en vivo que salen de San Francisco hacia PoPs de todo el mundo, junto a los contadores `80 ms` / `310 PoPs` / `1.4M req/s`.
4. **Acto IV · Cierre con tarjetas Bento de vidrio (`15.0s–20.0s`)**
   - Tres tarjetas Bento de vidrio, con acabado de interfaz minimalista y pulida, se acomodan en formación debajo del titular `"Ship At The Speed Of ⌘K."`.

## Arquitectura del shader en GPU y del vidrio esmerilado
- **Capa del shader (`createShaderBackdrop`)**: Renderiza en `stage.glContainer` usando deformación de dominio con `fbm()` + `u_params = [shockRadius, shockAmp, actEnergy, isPortrait]`.
- **Capa de vidrio 2D (`stage.ctx`)**: Nunca pinta un fondo opaco sobre `stage.canvas`; usa degradados lineales translúcidos (`rgba(255,255,255,0.14)` → `rgba(18,8,38,0.68)`) con bordes especulares de `1.5px` arriba.
- **Audio y subtítulos**: Música de fondo `"cyber_grid"`, 9 efectos de sonido (`pop`, `type_tick`, `click`, `sub_hit`, `ping`, `chime`), subtítulos `"glass_spatial"` y cortes `"flash"` en `[5.0, 10.0, 15.0]`.

## Reglas de encuadre para dos formatos (`16:9` y `9:16`)
- **Horizontal (`1920×1080`)**: Paleta de comandos ancha de `980px` en los actos I–II; mapa mundial ancho de `1608×480` + franja de métricas en 3 columnas en el acto III; cierre con tarjetas Bento de vidrio en 3 columnas (`y = 265..785`) en el acto IV.
- **Vertical para Shorts (`1080×1920`)**: Paleta de comandos a todo el ancho seguro (`904px`); mapa mundial apilado + tarjetas compactas de telemetría en 3 columnas en el acto III; 3 tarjetas Bento de vidrio en vertical (`y = 335..1355`) en el acto IV, siempre arriba del subtítulo `glass_spatial` (`y = 1665`).
- Todas las llamadas a `stage.drawText` usan `maxWidth` y un espaciado vertical de `>= 1.55×`.

## Errores prohibidos (nunca hagas esto)
- **Nunca** pintes un `ctx.fillRect(0, 0, W, H)` 2D opaco en `stage.canvas`; eso tapa por completo el shader de aurora en WebGL.
- **Nunca** uses `Math.random()` ni `Date.now()` en el temblor de la escritura, los arcos de las rutas o los detalles de partículas.
- **Nunca** llames a las funciones V1 `stage.drawCaptions` ni `stage.drawChapterRail`.

## Referencia de uniforms del shader y del diseño espacial
- **Vector de uniforms GLSL (`u_params`)**:
  - `u_params.x`: Radio de la onda expansiva radial (`0.0 → 1.45` después de `t = 10.72s`).
  - `u_params.y`: Caída del brillo del anillo de la onda (`(1 - p)^1.6`).
  - `u_params.z`: Impulso de energía de la aurora en la escena (`1.0` durante el despliegue en el edge del acto III, `0.4` normalmente).
  - `u_params.w`: Indicador del formato (`1.0` vertical `9:16`, `0.0` horizontal `16:9`).
- **Medidas tipográficas del Command-K**:
  - Barra de búsqueda del acto I: `height = 114px`, `radius = 30px`, tecla `⌘K` de `94×68px`, texto de la búsqueda de `33px` (`28px` en vertical).
  - Filas de resultados del acto II: `4` filas de `122px` (`136px` en vertical), con un margen vertical de `16px` y `42px+` de separación interna entre líneas base.
  - Telemetría del edge en el acto III: `6` trayectorias intercontinentales `drawRouteArc` desde `[-122.4, 37.7]` + `3` contadores de vidrio en vivo.
  - Tarjetas Bento del acto IV: `3` tarjetas iguales de vidrio esmerilado (`450px` de alto en `16:9`, `286px` apiladas en `9:16`) arriba de los subtítulos `glass_spatial`.
