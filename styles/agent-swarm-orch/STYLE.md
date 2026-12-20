# 15 · Centro de mando de un enjambre de agentes (`agent-swarm-orch`)

## ADN visual y dirección estética
Pensado para **frameworks de IA con varios agentes, orquestadores de código autónomo, pipelines de DevOps en paralelo y lanzamientos de SaaS con agentes**.
En lugar de unos cuantos nodos y líneas flotando en un fondo oscuro vacío, este estilo llena el `88%` de la pantalla como una **consola de control de misión de IA** futurista.
Un núcleo hexagonal luminoso, el **orquestador central**, divide una instrucción general en seis mini aplicaciones en vivo, cada una en su propia ventana de vidrio esmerilado. Manda esferas de datos cian y magenta brillantes por conductos curvos (Bezier cúbicas), corre un ciclo de autocorrección de QA de `0.4s` muy llamativo y une los seis resultados ya verificados en un entregable maestro de `1080p`.

## Paleta de colores y materiales
| Rol | Hex | Uso visual |
| :--- | :--- | :--- |
| **Obsidiana de misión** | `#070B19` | Fondo profundo de la consola orbital, con rejilla de radar brillante y resplandor de nebulosa |
| **Cian coordinador** | `#38BDF8` | Anillos del núcleo hexagonal, conductos Bezier y las ventanas de guion y de voz neuronal (TTS) |
| **Violeta sináptico** | `#A855F7` | Ventanas del programador 3D en Three.js y del shader GLSL en GPU, anillos del HUD que giran en sentido contrario |
| **Esmeralda verificado** | `#10B981` | Estados aprobados del QA de Readcheck, onda de verificación 6/6 y vitrina del MP4 maestro |
| **Ámbar de diagnóstico** | `#F59E0B` | Medidores de `-14 LUFS Synth` y pulso de la alerta `Text Overlap Caught @ 4.2s` del acto 2 |

## Tipografía, audio y transiciones
- **Titulares de misión**: `Inter` / `SF Pro Display` `900` en mayúsculas (`50px–66px`), con espaciado apretado de `-1.8px`.
- **Código y telemetría de las ventanas**: `ui-monospace` / `SF Mono` `600–800` para fragmentos de TypeScript, uniforms de GLSL, medidores LUFS y diffs de parches de git.
- **Estilo de subtítulos**: `"glass_spatial"`, una píldora de vidrio esmerilado bien colocada dentro de la zona segura inferior.
- **Tipo de corte**: `"flash"` (`#BAE6FD`, ventana de `0.18s`) para marcar cada cambio de estado entre los 4 actos.
- **Música y efectos**: `"cyber_grid"` junto con los efectos fijos `sub_hit`, `whoosh`, `shutter`, `ping`, `glitch`, `chime` e `impact`.

## Coreografía de control de misión en 4 actos (20 segundos)
1. **Acto 0 · Núcleo hexagonal y división en 6 subtareas (`0.0s–5.0s`)**
   - La instrucción `"Build Full SaaS Launch Video"` entra al anillo hexagonal del HUD **ORCHESTRATOR**, que late, y de ahí salen conductos Bezier brillantes hacia los 6 nodos de subtareas en vivo (del `01` al `06`).
2. **Acto 1 · 6 mini ventanas en vivo (`5.0s–10.0s`)**
   - Seis ventanas de vidrio esmerilado llenan la pared de la misión (`01 · Script & Hook`, `02 · Three.js 3D Coder`, `03 · GLSL Shader GPU`, `04 · Neural TTS`, `05 · -14 LUFS Synth`, `06 · Readcheck QA`). Cada una muestra código en vivo, plasma de shader, barras de audio animadas o indicadores de progreso, mientras las esferas de datos vuelan por los conductos del Canvas.
3. **Acto 2 · QA detecta un empalme y llega la onda de autocorrección (`10.0s–15.0s`)**
   - `06 · Readcheck QA` parpadea en ámbar (`Text Overlap Caught @ 4.2s`) y manda un pulso de diagnóstico de regreso a `02 · Three.js 3D Coder`.
   - En `t = 12.1s`, un parche en caliente sobre el AST separa las cajas que chocaban y lanza una onda esmeralda que pone los 6 nodos en `100% VERIFIED ✓`.
4. **Acto 3 · Fusión de 6 flujos en el MP4 maestro (`15.0s–20.0s`)**
   - Los seis flujos de agentes, ya verificados en esmeralda, se juntan en una tarjeta 3D de vidrio `1080p MASTER MP4 · SHIPPED IN 18s`, con carriles de línea de tiempo de varias pistas y la forma de onda maestra en vivo.

## Reglas de diseño para dos formatos (`16:9` y `9:16`)
- **Horizontal (`16:9`, `1920×1080`)**: en el acto 0, 3 nodos a la izquierda + núcleo hexagonal + 3 a la derecha; en el acto 1, una pared de mini ventanas de `3×2`; en el acto 2, el inspector de QA y el del programador lado a lado + una matriz de 6 píldoras; en el acto 3, una columna izquierda con 6 insignias que alimenta la tarjeta del MP4 maestro a la derecha (`y <= 930`).
- **Vertical para Shorts (`9:16`, `1080×1920`)**: en el acto 0, el núcleo hexagonal arriba + una cuadrícula de subtareas de `2×3`; en el acto 1, una pared de mini ventanas de `2×3`; en el acto 2, los inspectores de QA y del programador apilados + una matriz de `2×3`; en el acto 3, fichas verificadas en `2×3` que alimentan la tarjeta principal del MP4 maestro (`y <= 1590`).
- Los actos inactivos llevan `display: none`, y `data-rc` se aplica solo a los títulos finales que no se enciman.

## Errores prohibidos (nunca hagas esto)
- **Nunca** dejes grandes huecos vacíos de fondo alrededor de nodos circulares pequeños; mantén la pantalla llena entre `85%–90%`, como una consola de control de misión.
- **Nunca** dibujes rectángulos opacos de pantalla completa en `stage.ctx` que tapen `stage.domLayer`; pinta los fondos en `#aso-bg` dentro de `domLayer` y dibuja las esferas Bezier en vuelo y los subtítulos en `stage.ctx`.
- **Nunca** uses `Math.random()` ni `Date.now()`; las barras del ecualizador, las fases de las esferas y los indicadores deben depender solo de `t`, para que siempre salgan igual.

## Lista para adaptarlo a producción
1. Cambia el texto de la instrucción en la telemetría de arriba y las 6 definiciones de `AGENTS` para que coincidan con las herramientas reales de tu orquestador.
2. Ajusta el fragmento de código, la vista previa del shader o el indicador de cada mini ventana en el acto 1.
3. Reemplaza la alerta `Text Overlap Caught @ 4.2s` del acto 2 y las líneas del diff por tu validador real de autocorrección (prueba unitaria, revisión de esquema o linter).
4. Cambia el título `1080p MASTER MP4 · SHIPPED IN 18s` del acto 3 y los carriles de pistas según tu entregable final.
5. Corre `node core/render/readcheck.mjs agent-swarm-orch --aspect both` para comprobar que no haya ningún choque y que `minPixelStd > 18`.

## Arquitectura de capas de render
- **Capa 1 (`#aso-bg`, canvas de fondo)**: rejilla técnica de control de misión, resplandor radial de nebulosa cian y violeta, campo de estrellas que titilan y los conductos Bezier de la estructura.
- **Capa 2 (`stage.domLayer`, HUD de vidrio)**: mini ventanas de vidrio esmerilado con `backdrop-filter: blur(18px)`, núcleo hexagonal en SVG, código y medidores de audio en vivo, y la tarjeta 3D del MP4 maestro.
- **Capa 3 (`stage.ctx`, capa superior)**: esferas que viajan por los conductos del centro, atmósfera de cine, subtítulos `"glass_spatial"` y cortes de escena `"flash"`.
