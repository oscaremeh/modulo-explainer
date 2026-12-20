# 02 · Recorrido espacial en 3D de un SaaS, con calidad de estudio (`saas-spatial-tour`)

## ADN visual y premisa de la historia
`saas-spatial-tour` convierte lanzamientos de productos SaaS B2B, plataformas de flujos de trabajo con IA y demos de espacios de trabajo para desarrolladores en una película de presentación de primer nivel, de esas que cuestan $15,000.
Está construido directamente dentro de `stage.domLayer` con transformaciones 3D reales de CSS3 `perspective: 1300px`, superficies de vidrio esmerilado con `backdrop-filter: blur(24px)`,
degradados neón de contorno con varias paradas y datos nítidos en `<svg>` en línea. Cada acto llena entre 80% y 88% de la pantalla con varias capas de profundidad espacial.

## Paleta asignada y arquitectura de la luz
- **Vacío índigo cósmico (`#0B0720`)**:
  Fondo de estudio violeta obsidiana muy oscuro, iluminado por tres esferas volumétricas de malla que flotan y una cuadrícula arquitectónica sutil.
- **Índigo eléctrico (`#6366F1`)**:
  Acentos principales en los bordes del espacio de trabajo, resaltado de la navegación activa, rieles de avance del flujo y tonos medios de la gráfica de área.
- **Cian espacial (`#38BDF8`)**:
  Brillo especular en el contorno del vidrio, anillo de foco del comando `⌘K`, aura del cursor en vivo y minigráficas de velocidad de alta frecuencia.
- **Magenta intenso (`#EC4899`)**:
  Degradados de energía del botón Auto-Ship, acentos de la onda expansiva del clic, insignias de registro y barras del pico de crecimiento del MRR.
- **Alabastro de presentación (`#F8FAFC`)**:
  Titulares de alto contraste (`56px–64px`), cifras de ingresos en tabla y tipografía nítida de la interfaz de vidrio.

## Tipografía, subtítulos y dirección de audio
- **Titulares**:
  Sans geométrica en negritas (`weight: 900`, espaciado cerrado de `-0.03em`), coronada por una pastilla de estado luminosa dentro de `stage.safe`.
- **Tratamiento de subtítulos**:
  Cápsula de vidrio esmerilado `"glass_spatial"`, dibujada limpia en `stage.ctx` encima del escenario DOM en 3D.
- **Transiciones de corte**:
  `"flash"`, un destello óptico luminoso cian-violeta en `[5.0, 10.0, 15.0]`.
- **Música de fondo y efectos**:
  Pulso de sintetizador `"cyber_grid"` con `"sub_hit"`, `"whoosh"`, `"pop"`, `"ping"`, `"riser"` e `"impact"`.

## Coreografía espacial en 4 actos (20 segundos)
1. **Acto 0 · Espacio de trabajo SaaS en 3D de vidrio esmerilado (`0.0s–5.0s`)**
   - Un titular gigante con degradado corona una enorme ventana SaaS de vidrio esmerilado de `1360×740` (`920×1180` en `9:16`), inclinada con `rotateX(14deg) rotateY(-16deg)`.
   - Está llena de navegación lateral, 3 tarjetas de flujos de IA, pastillas de estado de colores y minigráficas SVG animadas, todo acomodado antes de `t = 1.6s`.
2. **Acto 1 · El cursor se desliza, onda expansiva y modal `⌘K` con `translateZ(90px)` (`5.0s–10.0s`)**
   - Un cursor `<svg>` elegante y luminoso se desliza por el espacio de trabajo en 3D y hace clic en `"⚡ Auto-Ship Campaign"` en `t = 5.8s`, lanzando un anillo de onda expansiva concéntrico.
   - Una paleta de comandos `⌘K` de vidrio, elevada, salta hacia adelante en espacio 3D real (`translateZ(90px)`) con 4 acciones de lanzamiento automáticas, completamente abierta en `t = 7.2s`.
3. **Acto 2 · Giro hacia el ala de ingresos, MRR que se dispara y avisos de registro con `translateZ(120px)` (`10.0s–15.0s`)**
   - La cámara se acerca y se inclina hacia el ala de analítica (`rotateY(13deg)`) mientras el contador de MRR se dispara de `$12,400 -> $94,800 (+664%)` encima de 12 barras luminosas con degradado.
   - Tres avisos en vivo de clientes nuevos flotan en un primer plano elevado en 3D (`translateZ(120px)`).
4. **Acto 3 · Tríptico de vidrio en 3D de frente y llamado a la acción (`15.0s–20.0s`)**
   - Tres tarjetas de producto en capas se abren en abanico de forma simétrica alrededor de una tarjeta principal elevada al centro, encima de la pastilla de lanzamiento `"Start Free · Ship 10x Faster"`.

## Reglas de diseño para dos formatos (`16:9` y `9:16`)
- **Horizontal (`1920×1080`)**:
  Espacio de trabajo ancho de `1360×740` con barra lateral izquierda completa, tarjetas de flujo en 3 columnas, avisos de registro flotando a la derecha con `translateZ(120px)` y un tríptico horizontal de 3 tarjetas.
- **Vertical (`1080×1920`)**:
  Espacio de trabajo vertical nativo de `920×1180`, módulos de flujo apilados, avisos de registro en primer plano y un tríptico 3D escalonado, encuadrado siempre arriba de `y = 1580`.
- Deja los contenedores de los actos inactivos en `display: none` para que `readcheck` revise solo los titulares hoja `[data-rc]` activos, sin encimados fantasma.

## Errores que debes evitar (prohibido)
- **NUNCA** dibujes un `ctx.fillRect(0, 0, W, H)` opaco en `stage.ctx`; deja transparente el canvas 2D para que `stage.domLayer` se vea por debajo.
- **NUNCA** pongas atributos `data-rc` anidados tanto en los contenedores padre como en los nodos hijo.
- **NUNCA** uses `Math.random()` ni `Date.now()`; todo el movimiento, las barras y las partículas de ambiente deben ser funciones 100% deterministas de `t`.
