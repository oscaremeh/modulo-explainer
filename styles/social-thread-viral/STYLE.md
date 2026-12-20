# 09 · Hilo viral de X y capturas de chat (`social-thread-viral`)

## ADN visual y premisa de la historia
`social-thread-viral` convierte historias de fundadores que construyen en público, desgloses de costos de agencias y pruebas de crecimiento orgánico en un minidocumental de redes sociales hiperrealista a 60fps.
Está armado con el elemento principal llenando entre el 82% y el 88% de la pantalla dentro de `stage.domLayer`, y coronado con anotaciones de plumón dibujadas a mano en Canvas sobre `stage.ctx`.
La cámara pasa sin cortes de una publicación social inclinada en 3D con 4.8M de vistas a capturas filtradas del chat del equipo, luego a un zoom óptico de `1.35×` sobre una factura y al final a una fórmula de crecimiento viral en 3 tarjetas.

## Paleta asignada y lenguaje de superficies
- **Vacío de feed obsidiana (`#090D16`)**:
  Fondo social de medianoche profunda con brillos radiales volumétricos en azul verificado, rojo carmesí y verde esmeralda, más chispas que suben.
- **Azul verificado (`#1D9BF0`)**:
  Palomitas de verificado en SVG con borde ondulado, rieles verticales que conectan el hilo, burbujas de mensajes directos del fundador y contadores de `4.8M Views`.
- **Tinta carmesí de recibo (`#F43F5E`)**:
  Círculos de marcatextos dibujados a mano en Canvas, tachones sobre los `$45,000` de la agencia, contadores de `38.4K Likes` e insignias de tendencia.
- **Dorado marcatextos (`#FACC15`)**:
  Flechas de prueba dibujadas a mano en Canvas con doble trazo, lecturas de velocidad de `19.2K Bookmarks` y acentos de la fórmula final.
- **Esmeralda de auditoría (`#10B981`)**:
  Etiquetas de la prueba definitiva `$0 Agency Bill · 200 Lines of JS`, sellos de libro contable verificado y tarjetas de conversión open source.

## Tipografía, subtítulos y dirección de audio
- **Tipografía de exhibición**:
  Sans geométrica de alto impacto (`weight: 900`, espaciado `-0.03em`) junto con la interfaz real de redes sociales y métricas en monoespaciada tabular.
- **Tratamiento de subtítulos**:
  Banner `"kinetic_pop"` que resalta palabra por palabra con un pequeño salto, dibujado en `stage.ctx` para retener al máximo la atención en vertical y en horizontal.
- **Transiciones de corte**:
  Destello óptico `"flash"` nítido, blanco cian, en `[5.0, 10.0, 15.0]`.
- **Fondo musical y efectos**:
  Música de fondo `"kinetic_drums"` con `"pop"`, `"riser"`, `"shutter"`, `"ping"`, `"whoosh"`, `"highlighter"` e `"impact"`.

## Coreografía de prueba social en 4 actos (20 segundos)
1. **Acto 0 · Publicación social principal inclinada en 3D (`0.0s–5.0s`)**
   - Una publicación social enorme en vidrio oscuro (usuario ficticio + palomita azul SVG con borde ondulado + avatar con degradado) llena el 84% del cuadro con `rotateX(9deg) rotateY(-10deg)`.
   - Dentro de la publicación va una gráfica en vivo que compara la agencia contra JS, arriba de las métricas que se disparan: `4.8M Views · 38.4K Likes · 19.2K Bookmarks`.
2. **Acto 1 · Respuesta #2 del hilo y chat filtrado de 4 burbujas (`5.0s–10.0s`)**
   - Un desplazamiento suave en 3D lleva de la Respuesta #2 a una ventana oscura de chat de equipo con 4 burbujas de mensaje nítidas y reacciones en píldora (`🔥 42`, `🤯 19`, `🚀 64`), todas visibles en `t = 7.2s`.
3. **Acto 2 · Zoom óptico de `1.35×` al recibo y prueba con marcatextos (`10.0s–15.0s`)**
   - La cámara hace un zoom de `1.35×` sobre la tarjeta de auditoría con la prueba definitiva, mientras `drawSketchCircle` y `drawMarkerStroke` dibujan un círculo y una flecha en carmesí y amarillo alrededor de `$0 Agency Bill · 200 Lines of JS`.
4. **Acto 3 · Anatomía del crecimiento viral (`15.0s–20.0s`)**
   - Tres pilares en el espacio (`Hook + Proof + Open Source`) se juntan en la barra de la fórmula principal `= 4.8M Reach`.

## Reglas de diseño para los dos formatos (`16:9` y `9:16`)
- **Horizontal (`1920×1080`)**:
  Publicación social principal de `1400×710`, ventana de chat de 4 burbujas de `1380px`, tarjeta de recibo de `980×460` (`1323×621` con zoom de `1.35×`) y una fila de anatomía de 3 columnas.
- **Vertical (`1080×1920`)**:
  Tarjeta social nativa para celular de `920×1185`, feed alto de mensajes directos con 4 burbujas, tarjeta de recibo de `660×720` (`891×972` con zoom de `1.35×`) y un mazo de anatomía de 3 tarjetas apiladas arriba de `y = 1595`.

## Errores a evitar (prohibiciones estrictas)
- **NUNCA** pintes un fondo opaco en `stage.ctx`; déjalo transparente para que `stage.domLayer` se vea nítido debajo.
- **NUNCA** anides atributos `data-rc` en contenedores padre; pon `display: none` en los contenedores de los actos inactivos.
- **NUNCA** uses `Math.random()` ni `Date.now()`; todas las chispas de reacción que suben y las ondas son 100% deterministas.
