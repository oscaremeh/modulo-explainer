# 14 · Resumen anual de datos en formato de historias (`year-recap-stories`)

## ADN visual y caso de uso para creadores
Con el formato de los **resúmenes anuales de datos** personales, este estilo convierte la telemetría anual de un producto, los logros de una comunidad o las estadísticas de un creador en una **celebración de color maximalista que llena el 100% de la pantalla**.
Cada acto satura entre el `85%–95%` del cuadro con bordes neobrutalistas gruesos, geometría escalonada estilo Memphis, tipografía en movimiento y superficies de foil holográfico con textura, pensadas para que la gente tome captura de pantalla y lo comparta al instante.

## Paleta de color y sistema de materiales
| Papel | Hex | Uso visual |
| :--- | :--- | :--- |
| **Ciruela cósmica** | `#1E0038` | Tinta de las tarjetas neobrutalistas, contornos de contraste profundo y escenario del arco central |
| **Magenta festival** | `#FF007F` | Rebanadas del estallido de rayos, sombras duras desplazadas, etiqueta `#2` y aura holográfica |
| **Verde lima ácido** | `#CCFF00` | Acentos principales, etiqueta `#1` del ranking, casillas del contador y subtítulos |
| **Menta eléctrico** | `#00F5D4` | Arcos interiores escalonados estilo Memphis, etiqueta `#3` del ranking y foil de la carta tipo tarot |
| **Mandarina solar** | `#FF6D00` | Anillos cálidos escalonados, etiqueta `#4` del ranking y confeti de celebración |

## Especificación de tipografía, audio y transiciones
- **Letra de cartel en movimiento**: `Inter` / `SF Pro Display` `900` supernegra (`60px–96px`) con espaciado apretado de `-2.5px` y sombras de bloque neobrutalistas sólidas en `#1E0038`.
- **Contador y etiquetas**: `ui-monospace` / `SF Mono` `800–900` con números tabulares para los rodillos mecánicos de dígitos y las etiquetas de porcentaje por género.
- **Estilo de subtítulos**: `"kinetic_pop"` con etiqueta de palabra activa en verde lima ácido `#CCFF00` y tinta oscura de contraste `#1E0038`.
- **Modo de corte**: `"shutter"` (`#CCFF00` + `#FF007F`, ventana de `0.20s`) con cortes limpios entre los cuatro actos de fiesta.
- **Música y efectos**: `"kinetic_drums"` con marcas alegres de pop, silbido (whoosh), tintineo (chime) y subida (riser).

## Coreografía del resumen anual en 4 actos (20 segundos)
1. **Acto 0 · Cartel con estallido de rayos y disco holográfico (`0.0s–5.0s`)**
   - Listones giratorios de un estallido de 16 rebanadas en verde lima ácido y magenta encendido llenan el 100% de la pantalla detrás de la tipografía de cartel apilada `"YOUR 2026 IN MOTION"` y de un disco holográfico `conic-gradient` que gira.
2. **Acto 1 · Arcos Memphis y contador giratorio (`5.0s–10.0s`)**
   - Arcos geométricos concéntricos y escalonados estilo Memphis enmarcan un enorme contador mecánico de 7 casillas que gira hasta fijarse en `"184,920"` (`MINUTES WATCHED · TOP 0.2% WORLDWIDE`).
3. **Acto 2 · Ranking de 5 etiquetas apiladas (`10.0s–15.0s`)**
   - Cinco etiquetas neobrutalistas de colores de dulce se apilan con efecto de resorte a lo ancho del cuadro (de `#1 Pure-Code 3D` a `#5 AI Swarms`), con insignias de género llamativas y barras de porcentaje.
4. **Acto 3 · Carta holográfica coleccionable tipo tarot en 3D (`15.0s–20.0s`)**
   - Una carta holográfica coleccionable que se inclina en 3D (`"BUILDER ARCHETYPE: THE VISUAL ARCHITECT"`) brilla con foil arcoíris en movimiento, un escudo SVG de prisma sagrado y estadísticas míticas.

## Reglas de diseño para ambos formatos (`16:9` y `9:16`)
- **Horizontal (`16:9`, `1920×1080`)**: Cartel en 2 columnas + disco giratorio en el Acto 0, contador ancho de 7 casillas en el Acto 1, pila de 5 etiquetas a todo lo ancho en el Acto 2, y rasgos del perfil junto a la carta tipo tarot en 3D en el Acto 3 (`y <= 924`).
- **Shorts en vertical (`9:16`, `1080×1920`)**: Cartel apilado + disco gigante en el Acto 0, escenario alto de arcos Memphis en el Acto 1, pila alta de 5 etiquetas en el Acto 2, y la carta tipo tarot en 3D llenando la pantalla vertical en el Acto 3 (`y <= 1580`).
- Las capas de los actos inactivos usan `display: none`, y `data-rc` se pone solo en titulares y títulos finales que no se enciman.

## Errores a evitar (prohibido estrictamente)
- **Nunca** muestres las estadísticas del resumen anual sobre un fondo oscuro plano tipo SaaS; mantén en cada cuadro la energía geométrica multicolor de borde a borde.
- **Nunca** pongas `data-rc` en tiras de dígitos que se desplazan; marca los titulares independientes para que los cuadros de límites de readcheck sigan siendo exactos.
- **Nunca** uses `Math.random()` ni `Date.now()`; controla todo el giro del estallido, los rodillos del contador y los destellos de forma determinista a partir de `t`.

## Lista para adaptar la producción
1. Actualiza la insignia del año del Acto 0 y sus 3 etiquetas de resumen con los logros de tu plataforma o de tu canal.
2. Cambia el arreglo `digits` del Acto 1 (`[1, 8, 4, 9, 2, 0]`) y el letrero de percentil por tu métrica principal de tiempo de reproducción o de commits.
3. Reemplaza las 5 entradas de `RANKS` del Acto 2 (títulos, etiquetas de género y total de minutos reproducidos) con las categorías favoritas del usuario.
4. Personaliza el nombre del arquetipo del Acto 3, el número romano (`ARCANA XIV`) y las 3 calificaciones de atributos para tener tarjetas de perfil fáciles de compartir.
5. Corre `node core/render/readcheck.mjs year-recap-stories --aspect both` para confirmar que no haya ningún encimamiento y que `minPixelStd > 18`.

## Arquitectura de capas de render
- **Capa 1 (lienzo de fondo `#ywr-bg`)**: Geometría procedural de borde a borde (estallidos de 16 rebanadas, arcos Memphis concéntricos, cortes diagonales de color y anillos de explosión festivos).
- **Capa 2 (tarjetas de interfaz en `stage.domLayer`)**: Contenedores CSS3 neobrutalistas nítidos, columnas mecánicas del contador con `overflow: hidden` y tarjetas de foil holográfico en 3D con `perspective(1300px)`.
- **Capa 3 (capa superior en `stage.ctx`)**: Destellos de cuatro puntas en movimiento, ambiente de fugas de luz de cine, resaltado de palabras `"kinetic_pop"` y transiciones `"shutter"`.
