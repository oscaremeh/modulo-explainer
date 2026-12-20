# 07 · Teaser para el día de lanzamiento (`launch-day-teaser`)

## ADN visual y premisa de la historia
`launch-day-teaser` está hecho especialmente para convertir el día del lanzamiento en directorios de lanzamientos, X y páginas de aterrizaje de SaaS.
Sucede sobre una superficie de estudio color crema cálida, clara y con textura (`#FFF7F4`), en contraste con un coral cálido de lanzamiento (`#FF6154`) y detalles nítidos en obsidiana (`#111827`).
El video sigue el clásico arco que retiene a la gente: gancho, ruptura, prueba y trofeo, con el elemento principal ocupando entre el 82% y el 90% de la pantalla.

## Paleta asignada y sistema de contraste
- **Crema de lanzamiento cálida (`#FFF7F4`)**:
  Fondo editorial claro, de día, enriquecido con degradados radiales coral y ámbar y una textura sutil de puntos cálidos.
- **Coral cálido de lanzamiento (`#FF6154`)**:
  Acentos principales del estudio, el gran bloque de votos `▲ 1,940` que late, las barras de la transición de obturador y la medalla `#1`.
- **Obsidiana cromada (`#111827`)**:
  Sombras duras de estilo brutalista, el marco de la interfaz del estudio de video con una sola instrucción (1-Prompt Video Studio), la superficie de la tarjeta del trofeo y la tinta de los titulares.
- **Oro de laureles (`#F59E0B`)**:
  Calificaciones de cinco estrellas `★★★★★` de los creadores, ramas de laurel metálicas en SVG y listones de confeti para celebrar.
- **Esmeralda MIT (`#10B981`)**:
  Píldoras de verificación `"100% Free MIT · 60fps"`, contadores de `$0.00 API Cost` e insignias de estado del render en vivo.

## Tipografía, subtítulos y audio
- **Tipografía de titulares**:
  Sans serif extragruesa en obsidiana (`weight: 900`, espaciado de `-0.03em`), combinada con insignias nítidas en monoespaciada para facturas y línea de comandos.
- **Estilo de subtítulos**:
  `"swiss_brutal"` (`bg: "#111827"`, `accent: "#FF6154"`, `color: "#FFFFFF"`), bien colocado dentro de `stage.safe`.
- **Transiciones de corte**:
  `"shutter"`, una cortinilla inclinada en coral y obsidiana en `[5.0, 10.0, 15.0]`.
- **Música y efectos de Foley**:
  Música de fondo `"editorial_pulse"` con `"pop"`, `"stamp"`, `"shutter"`, `"whoosh"`, `"ping"`, `"impact"` y `"chime"`.

## Coreografía del teaser en 4 actos (20 segundos)
1. **Acto 0 · El doloroso "antes": se acumula el impuesto de las herramientas (`0.0s–5.0s`)**
   - Seis tarjetas inclinadas de facturas y errores de SaaS, con borde rojo (`Video Editor $54/mo`, `Agency $5,000`, `AI Credits $180/mo`, `40 Hours Wasted`, `Stock Audio $89/mo`, `Render OOM`), se amontonan rápido.
   - Antes de `t = 1.0s` les cae encima un enorme sello carmesí `STOP PAYING THE TOOL TAX`, para que en `t = 1.6s` la imagen quede congelada como un póster dramático.
2. **Acto 1 · Todo sale volando y la tarjeta del estudio gira en 3D (`5.0s–10.0s`)**
   - Las facturas salen disparadas hacia afuera en direcciones radiales mientras una elegante tarjeta principal en coral y obsidiana gira 180° en 3D (`perspective: 1400px`).
   - Deja ver la interfaz en vivo del estudio de video con una sola instrucción, con las insignias `"100% Free MIT · 60fps"` ya en su lugar antes de `t = 6.2s` (cuadro principal en `t = 7.2s`).
3. **Acto 2 · Muro de reseñas de creadores en 2×2 y caja de votos `▲ 1,940` que late (`10.0s–15.0s`)**
   - Una cuadrícula apretada de 2×2 con tarjetas de reseñas `★★★★★` y avatares circulares de colores, junto a una enorme caja de votos coral que late en cada rebote.
4. **Acto 3 · Trofeo de laureles dorados `#1 PRODUCT OF THE DAY` (`15.0s–20.0s`)**
   - Una corona de laurel dorada y metálica en SVG corona el emblema en obsidiana `#1 PRODUCT OF THE DAY` y el comando de lanzamiento `node core/cli.mjs`, entre confeti que siempre cae igual.

## Reglas de diseño para dos formatos (`16:9` y `9:16`)
- **Horizontal (`1920×1080`)**:
  Montón de facturas amplio en 3×2, interfaz del estudio en paneles divididos de `1380×670`, cuadrícula de reseñas 2×2 al lado de una torre de votos coral de `400px` y tarjeta del trofeo de `1340px`.
- **Vertical (`1080×1920`)**:
  Pila vertical de facturas en 2×3, monitor del estudio apilado de `910×1150`, muro compacto de creadores en 2×2 arriba de un banner de votos coral ancho de `880px`, todo arriba de `y = 1600`.

## Errores prohibidos (reglas estrictas)
- **NUNCA** llenes `stage.ctx` con un fondo opaco; ahí solo se dibujan ondas expansivas transparentes, confeti y subtítulos encima de `stage.domLayer`.
- **NUNCA** pongas atributos `data-rc` anidados en contenedores padre; deja los actos inactivos con `display: none`.
- **NUNCA** uses `Math.random()` ni `Date.now()`; todas las trayectorias de la ruptura y la física del confeti usan `createRng(seed)`.
