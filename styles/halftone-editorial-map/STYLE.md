# Editorial documental y mapa en relieve
## Mapa de relieve y anotaciones de periodismo explicativo a fondo

**Por qué Vancouver crece hacia arriba** sigue una sola idea a través de cinco escalas. Una cordillera y una ensenada limitan a la ciudad. La cámara encuentra una península, una torre junto al agua, su frente a la calle y, al final, una conexión arquitectónica que cruza el Pacífico. El tono es el de un video explicativo editorial con mapas y anotaciones.

## Diseño de tomas

| Segundos | Cámara y sujeto | Tratamiento gráfico |
| --- | --- | --- |
| 0–4.6 | Pasa de una vista inclinada sobre el estrecho de Georgia a una vista desde arriba. Acércate a la costa del centro de la ciudad. | La elevación deforma un mapa en relieve impreso en semitonos, dibujado con código. Una línea blanca delgada une el nombre de la ciudad en cursiva con un marcador amarillo. La textura impresa empieza a aparecer a los 4.2 s. |
| 4.6–9 | Asiéntate sobre Stanley Park y la cuadrícula del centro que está al lado. | Haz más intenso el verde del parque y luego pasa un barrido amarillo sobre la zona construida. Dos etiquetas negras de lugar apuntan a la tierra. Escribe el nombre del agua en cursiva azul apagado. |
| 9–13.5 | Corta a una ilustración de la costa con borde blanco, dibujada con código. Acércate a las torres de vidrio. | Levanta una ampliación circular de la misma imagen. Un trazo translúcido sigue la torre y luego una franja amarilla sólida lleva la palabra “Vancouverism.” |
| 13.5–18.7 | Corta a la forma del edificio correspondiente. Baja la cámara y gira hacia los locales mientras sube la torre. | Ventanas cálidas, vidrio frío, plantas en las terrazas y autos que pasan le dan escala al modelo. Traza primero la torre delgada y luego la base más ancha. Las dos líneas de etiqueta siguen puntos 3D proyectados. |
| 18.7–24 | Aleja la comparación hasta el lado nocturno de la Tierra. Sigue el arco de Hong Kong a Vancouver. | Deja el encabezado en cursiva arriba de la ruta. Dos arcos más finos repiten el trazo principal. Las líneas representan influencia de diseño, no volumen de tráfico. |

El escenario dura **24 segundos a 30 fps**. Los cortes entre capítulos, el texto de la narración en inglés, los efectos de sonido y la música `editorial_pulse` son metadatos del render. Las cinco escenas también se entienden sin sonido.

## Color, luz y letras

| Color | Uso |
| --- | --- |
| `#183953` | Agua de la costa y sombras frías debajo del relieve. Conserva el detalle en la nieve y en el bosque sin nubes. |
| `#E9DBBE` y `#8FB4B4` | Papel cálido y tinta de mar. Las franjas de la costa, los lotes pequeños, el rayado fino y un par de sombras suaves de doblez le dan profundidad a la lámina. |
| `#231425` | Tono ciruela al centro del degradado del estudio. Deja que el borde blanco de la ilustración proyecte una sombra amplia encima. |
| `#FFDB26` | Marcador, franjas de palabras clave y el arco principal del Pacífico. Guarda el amarillo sólido para el punto de atención del momento. |
| `#131313` y `#FFFDF7` | Tinta y papel de alto contraste para etiquetas, contornos de las líneas y bordes de los recuadros. |

Usa Georgia cursiva, con Times New Roman de respaldo, para el nombre del lugar, la etiqueta del agua y el encabezado final. Escribe las anotaciones en Helvetica Neue o Arial en negritas. Mide cada término antes de pintar su franja de puntas rectas. Deja que la franja aparezca unos cuadros antes que la palabra. Guarda las etiquetas negras redondeadas para los nombres geográficos. Dibuja cada línea de texto con `st.drawText` o `st.drawChip` para conservar los límites del texto proyectado.

## Cámara y encuadre

- En **1920 × 1080**, deja el texto entre x 96–1824 y y 72–988. Mueve la primera etiqueta hacia la izquierda, sube la lupa sobre el puente y deja que las etiquetas del edificio queden a los lados del modelo.
- En **1080 × 1920**, deja el texto entre x 72–1008 y y 140–1700. Pon el nombre de la ciudad debajo de su marcador, vuelve a encuadrar la ilustración alrededor de la fila de torres de la derecha, apila las etiquetas arriba y abajo del edificio y gira el globo para que quepa todo el arco.
- El render del terreno resuelve qué tapa a qué a lo largo de líneas de norte a sur. El recuadro arquitectónico usa una cámara ortográfica de Three.js. El mapa nocturno y las rutas de círculo máximo comparten una proyección esférica. Todas las cámaras y apariciones se calculan directo del tiempo del escenario. Genera con semilla el papel y los detalles de las fachadas una sola vez.
- La galería solo copia el HTML de la demo. La costa, el relieve, el mapa y la vista de la orilla se dibujan con código en canvas; solo el mapa de luces nocturnas va incrustado como JPEG y se decodifica antes de que arranque el escenario. El import map y los módulos se cargan de forma local.

## Fuentes e interpretación

- **Todo se dibuja con código.** La costa en relieve sale de una máscara de tierra simplificada y un relieve procedural (ruido con semilla); el mapa de la península, la vista de la orilla con sus torres y el modelo del edificio se pintan en canvas. No hay fotos ni mapas externos.
- **Globo nocturno** · el único raster incrustado es un mapa de luces nocturnas de dominio público, remuestreado, reproyectado y entintado para el globo.
- **Interpretación** · la costa, las calles, las huellas de los edificios y los límites de los barrios son esquemáticos. El modelo ilustra el tipo torre delgada sobre base con tiendas sin pretender reconstruir una propiedad en particular. La ruta del Pacífico representa influencia de diseño, no volumen de tráfico.
