# Microcartografía de fronteras

**Referencia visual**: pon letras blancas y gruesas sobre franjas que alternan carmesí y negro. Haz que cada franja salga desde el borde izquierdo y córtala por la derecha justo después de la última letra. Mantén el océano azul profundo y deja que el verde, la arena y la nieve describan la tierra.

## Plan de tomas · 24 segundos a 30 fps

| Tiempo | Imagen y movimiento |
| --- | --- |
| 0–3.6 s | Abre con el mundo. Dos marcadores que laten señalan las regiones donde están los tres países. Acércate al mapa en el último tiempo. |
| 3.6–8.4 s | Deja a Lesotho en rojo dentro de Sudáfrica. Una flecha curva une el país con una ampliación circular. Traza su contorno en blanco. |
| 8.4–13.2 s | Corta a Italia. Deja visible el Adriático mientras San Marino crece dentro de la lupa. |
| 13.2–18.4 s | Baja por la península hasta Roma. Cambia del relieve sombreado a un trazo ilustrativo de calles alrededor de la Ciudad del Vaticano. |
| 18.4–24 s | Oscurece el mundo y compara Lesotho con San Marino a la misma escala de área. Muestra la división y luego revela la proporción redondeada. |

## Notas de producción

- Una cámara ortográfica de Three.js proyecta los trazos de Canvas y sus puntos de anclaje. Usa una proyección local distinta para cada región. En horizontal, pon la lupa a la derecha; en vertical, debajo del marcador. Mide cada línea de texto con el escenario y mantenla dentro de los márgenes seguros.
- La lupa usa un zoom independiente para cada país. En la comparación, normaliza cada silueta por el área de su polígono antes de escalarla a la superficie oficial de Lesotho y de San Marino.
- Usa una voz seca sobre una música de fondo grave, `docu_drone`. Antes de cada corte de enfoque pon un *whoosh* corto y luego un sonido de marcador mientras se dibuja el contorno. La narración, los subtítulos y los efectos de sonido son metadatos del escenario.
- Las costas, los límites regionales y los dos contornos pequeños de San Marino y la Ciudad del Vaticano usan datos cartográficos de dominio público simplificados. El relieve y las manzanas son ilustraciones generadas por código. Toda la geometría está dentro del archivo.
