# Documental oscuro de tecnología

**Novara | De los videojuegos a la IA** sigue una sola idea a lo largo de cinco tomas. Un simulador de vuelo redibuja muchos píxeles a la vez. Una matriz en paralelo muestra cómo se puede repartir el trabajo. El mismo patrón visual regresa en filas de máquinas que entrenan un modelo.

Esta demo cuenta una historia original e ilustrativa sobre una empresa inventada, Novara. El chip, el juego, la paloma y el cuarto de servidores están dibujados con código. La matriz ilustra la concurrencia y no dice nada sobre la distribución interna ni el rendimiento de una GPU en particular.

## Dirección de imagen

Cambia de un tipo de imagen a otro entre tomas. Dales a los diagramas una superficie de carbón gastado y siluetas planas y nítidas. Guarda el enfoque corto y la luz direccional para el hardware. Mantén el inserto cálido de historia natural lo bastante cerca para ver el iris del pájaro.

| Pista de la fuente | Color y tratamiento |
| --- | --- |
| Fecha en papel recortado y globo de diálogo | Gis sobre `#343438`, una tira de papel angulosa `#FEFEFE` y un pequeño acento de esmalte `#C50035` |
| Paloma contra madera cálida | Sombras `#140704`, luces `#62330D` y `#71471C`, plumas del cuello verdes y color ciruela |
| Retícula | Rieles `#CDCDCE` con refuerzos diagonales `#B8B8B9`. Haz que la estructura siga más allá del borde de la imagen. |
| Cruce de vías y cabina de vuelo | Arcos `#AD9A7F`, cielo `#83BDD1`, marcos `#C1C5C4` y contornos blancos finos |
| Señal de dirección | Contorno blanco alrededor de `#FFC728` sobre `#0097FF`. Repite el color de la flecha en el borde que avanza del cálculo. |
| Hardware al inicio y al final | Sombras `#07111E`, neblina azul, enfoque corto en el encapsulado y una luz dura desde arriba en el pasillo |

## Hoja de cortes

La edición dura 24 segundos a 30 fps. Los rangos de cuadros incluyen los dos extremos. Usa cortes directos y dale al espectador tiempo para leer después de cada revelación.

| Cuadros | Segundos | Cámara y acción |
| --- | --- | --- |
| 0–131 | 0–4.4 | Abre en la tapa grabada. Aléjate y gira un poco la tarjeta mientras el reflejo de la caja de luz deja ver el borde del encapsulado. |
| 132–275 | 4.4–9.2 | Avanza hacia el monitor CRT. Inclina el horizonte detrás de una cabina fija. El tren pasa bajo la señal azul mientras el suelo cruza el parabrisas. |
| 276–419 | 9.2–14 | Corta a una retícula de gis. Abre el ángulo mientras ocho carriles se encienden en paralelo. El ámbar va delante del relleno cian. |
| 420–575 | 14–19.2 | Nivela un soporte fotográfico esmerilado. Acércate al ojo mientras un escaneo delgado cruza la imagen. Revela la especie solo después del escaneo. |
| 576–719 | 19.2–24 | Recorre un pasillo de servidores. Deja que los frentes más cercanos pasen junto al lente mientras las luces del techo convergen sobre la línea final. |

Usa la música `docu_drone`. Un clic presenta el CRT, unos tics cortos marcan el cálculo y un obturador abre la toma de archivo. Deja los acentos graves en los dos cambios de escala física. El escenario le pasa al constructor del video la narración, los tiempos de las entradas y los eventos de sonido.

## Composición y tipografía

Escribe la fecha con letra de gis suelta, la etiqueta de papel en Georgia itálica y el nombre grabado en Helvetica negrita. Usa Georgia normal para la línea final. Pon la descripción del archivo en sans serif y guarda su respuesta en itálica para el extremo derecho del vidrio. Mantén los títulos separados de la narración. Todo el texto visible pasa por `st.drawText` con un límite de ancho.

| Formato | 1920 × 1080 | 1080 × 1920 |
| --- | --- | --- |
| Área segura para texto | x 96–1824, y 72–988 | x 72–1008, y 140–1700 |
| Hardware | Vista rasante, pasillo ancho | Tarjeta más inclinada, pasillo más alto con la cámara más baja |
| CRT y diagrama | Texto a la izquierda, acción a la derecha | Fecha y papel arriba del monitor, título arriba de una retícula más alta |
| Archivo | Soporte de vidrio ancho, un poco arriba del centro | Mete el soporte completo de lado a lado del cuadro, con luz fría desenfocada arriba y abajo |

## Implementación y revisión

`demo/index.html` usa el import map local de Three.js para la proyección en perspectiva y Canvas 2D para las capas de imagen. `resolveScene` elige la toma según el tiempo del escenario. Unas placas generadas con semilla guardan el arte fijo. La posición de la cámara, la luz, la fase del grano y los indicadores de estado se pueden calcular saltando en cualquier orden. El diseño lee `st.safe` y `st.isPortrait` en cada dibujo.

Para seis imágenes de revisión, toma muestras en los **segundos 1.8, 5.8, 10.8, 15.8, 17.8 y 21.8**. Revisa las letras en el chip que se mueve, la silueta de la cabina, la onda en paralelo, el archivo antes y después del reconocimiento, y el punto de fuga final. En un servidor con navegador, usa `node core/render/readcheck.mjs tech-empire-noir --aspect both` y `npm test` para las pruebas del repositorio.
