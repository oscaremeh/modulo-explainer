# Globo orbital y submarino

**Cómo cruza un mensaje el Atlántico** sigue un mensaje de Nueva York a Londres. La cámara muestra el cruce del océano, abre un cable para enseñar el vidrio de adentro, sigue la luz a través de un repetidor y luego sube por encima de la Tierra para mostrar la ruta por radio.

La demo dura **24 segundos a 30 fps** con `docu_drone`. El escenario guarda la narración en inglés, los subtítulos sincronizados, los cortes entre capítulos y los efectos de sonido. Los dos formatos usan los mismos seis cortes.

## Dirección de arte

Bordes claros, huecos profundos y unos cuantos detalles cálidos por dentro separan las capas, con una franja azul que lleva la mirada hacia el corte. Aplica ese trato a la funda del cable, a la carcasa del repetidor y al cuerpo del satélite. Mantén la cámara lo bastante cerca para que se vea cómo encajan las piezas.

| Material | Color | Tratamiento |
| --- | --- | --- |
| Fondo de estudio | `#142235` a `#344A61` | Mancha suave de luz, esquinas oscuras y un grano fino y fijo |
| Carcasa de cerámica | `#ECF2F6` | Reflejo amplio desde arriba y un borde azul delgado |
| Franja esmaltada | `#1761AB` | Repítela en la funda y en el repetidor para dar continuidad |
| Radio | `#65CEDD` | Haces delgados y puntos que viajan entre el espacio y la tierra |
| Ruta óptica | `#FFAD52` | Línea cálida con un núcleo brillante que se mueve sobre el agua azul |

Usa una tipografía con patines (serif) para la entrada del inicio y para el encabezado de la órbita. Escribe la palabra del destino en una sans serif gruesa y con letras muy juntas. Pon etiquetas cortas en el espacio libre alrededor del modelo, con una línea muy fina que termine en la pieza que nombran. Mantén los subtítulos separados de esas líneas.

## Lista de tomas

| Tiempo | Cámara y acción | Cuadro de revisión |
| --- | --- | --- |
| 0–4 s | Desliza la cámara hacia el este sobre el Atlántico. El globo llena el lado derecho de la toma abierta mientras cruza el primer pulso. | 2 s · título y borde |
| 4–8 s | Corta a una toma más cerrada, inclina la cámara sobre el océano y sigue el cruce entre las marcas de las dos ciudades. | 6 s · los dos extremos |
| 8–12 s | Gira hacia la cara del cable mientras la funda blanca y el blindaje en espiral se deslizan hacia atrás a distintas velocidades. La camisa de cobre y cada fibra siguen a la vista. | 10 s · separación de capas |
| 12–16 s | Muévete de lado sobre la arena ondulada. Un pulso débil entra a la carcasa, se hace más brillante en el amplificador y sale por el cable. | 14.7 s · amplificación |
| 16–20 s | Sigue al satélite por encima del borde de la Tierra. La vista pasa por las celdas solares, el aislante metálico, el radiador y las dos antenas mientras la señal sube y baja. | 18 s · brillos del panel y enlace visible |
| 20–24 s | Aléjate de las mismas ciudades. Las rutas en la superficie se abren hacia afuera mientras el repetidor avanza por su órbita. | 22 s · separación entre ruta y órbita |

## Geografía y escala

La demo incluye polígonos de tierra 1:50m de dominio público simplificados como un trazo SVG. Usa 20 unidades de coordenada por grado, con el origen en 180° W, 90° N. El atlas guarda la tierra, la sombra de las costas y un relieve generado con semilla en canales de color separados. El shader de la superficie agrega luz, el reflejo del cielo y una cuadrícula de 15°. El relieve es solo decorativo.

Los arcos ilustran la conexión entre ciudades. Su altura, el tamaño de los equipos, la altitud del satélite y la velocidad de la señal están exagerados para que se vean bien. Las marcas de las ciudades señalan los extremos de la historia. Una ruta de cable real o una estación de llegada real necesitaría sus propias coordenadas.

## Encuadre y reproducción

- **1920 × 1080** usa una columna de título a la izquierda, un corte casi horizontal del cable y una cámara baja sobre el fondo del mar. Cuida que la ruta proyectada no tape el título mientras gira la Tierra.
- **1080 × 1920** sube el título por encima del globo, inclina el par de ciudades, pone el cable en diagonal y abre más la vista de las alas solares. Pon las etiquetas del acero y del vidrio en lados opuestos del corte.
- Mantén todo el texto dentro de `st.safe`. Dibújalo con `st.drawText` para que el escenario pueda medir cada línea. Los saltos de línea del formato vertical en `verticalLines` respetan las palabras de cada frase. Estos tiempos son de la demo. Si agregas narración, ajústalos a la grabación real.
- Importa Three.js con el import map local. Guarda los datos del mapa y todos los materiales generados de forma local. Crea las mallas una sola vez y luego calcula posiciones, rangos de dibujo, luces y anclas de etiquetas a partir del segundo que se pide. Vuelve a calcular el lente y el punto principal cuando cambie la proporción.
- Para revisar, compara los seis cuadros de revisión, mira los cortes a ambos lados de cada límite de cuatro segundos y revisa los dos formatos con `node core/render/readcheck.mjs 3d-globe-network --aspect both`. Corre `npm test` en una máquina que tenga navegador.
