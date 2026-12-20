# Fronteras planas y atlas que se transforma

**Evolución de territorios en mapa plano de alta precisión** · Negocios, dinero y mapas del mundo · 24 segundos · 30 fps

[La reunificación alemana, 1989–1990](demo/index.html) abre con dos territorios. La cámara sigue las manifestaciones en Leipzig, la apertura del Muro de Berlín y la llegada de una moneda común. Un mapa más amplio reúne a los firmantes del tratado. Al final, un solo campo de color sin cortes sustituye a los dos estados.

Los colores, el tamaño relativo de las etiquetas, las pestañas de fecha, la leyenda y los símbolos circulares siguen un atlas plano clásico. La demo dibuja sus propios gráficos.

## Cómo dibujar el atlas

| Capa | Tratamiento |
| --- | --- |
| Agua y tierra | Llena el cuadro con azul Báltico `#1585AB`. Pon la tierra en un neutro `#F2F2F2` con un grano muy leve generado con semilla. Mantén la luz pareja. |
| Territorio | Pinta Alemania Occidental en azul pervinca `#8EA2F9` y Alemania Oriental en coral `#F55464`. Recorta la capa oriental al contorno nacional. Pasa un barrido de orquídea `#F690F6` sobre las dos para tapar la frontera interna. |
| Líneas | Dibuja ríos en azul apagado, fronteras grises muy finas y un contorno ciruela más oscuro para el tema principal. Divide el grosor de los trazos entre la escala de la cámara para que las líneas sigan finas cuando te acerques a Berlín. |
| Etiquetas | Usa Gill Sans normal, con Trebuchet MS y Verdana como respaldo. Centra los nombres de las ciudades arriba de puntos oscuros. El evento y la fecha van en letra blanca sobre rectángulos color carbón translúcidos. Guarda la placa de capítulo con borde blanco para el cambio final. |
| Símbolos | Pon banderas y pictogramas dibujados a mano dentro de círculos con contorno negro. Usa amarillo `#FFDE14` detrás de las ilustraciones. Usa sombras y brillos solo en los discos y en la placa de capítulo. |
| Cronología | El punto que se mueve bajo la fecha muestra el tiempo transcurrido del video. Cada marca indica un corte. El reproductor del escenario controla los saltos en el tiempo. Haz que las filas de la leyenda de abajo a la derecha coincidan con los colores actuales. |

## Hoja de tomas

| Tiempo (s) | Fecha | Dirección |
| --- | --- | --- |
| 0–4.8 | 9 de octubre de 1989 | Muévete hacia el este desde una Alemania dividida. Haz entrar una vela y a los manifestantes abajo de Leipzig. |
| 4.8–9.6 | 9 de noviembre de 1989 | Acércate a Berlín. Separa las dos mitades del muro y aleja entre sí los dos discos con banderas. |
| 9.6–14.4 | 1 de julio de 1990 | Sigue al marco alemán de Fráncfort a Leipzig. El arco punteado representa la unión monetaria. |
| 14.4–19.2 | 12 de septiembre de 1990 | Aléjate sobre Europa. Agrupa las dos banderas alemanas arriba del documento y las cuatro banderas aliadas abajo. El grupo muestra a las seis partes que firmaron en Moscú. |
| 19.2–24 | 3 de octubre de 1990 | Regresa a Alemania. Muestra un solo territorio, quita la línea interna y quédate en una sola bandera tricolor. |

## Creación y captura

- Cada clave de cámara en `shots` guarda longitud, latitud y escala. La proyección local usa 72 unidades horizontales por grado hacia el este y 100 unidades verticales por grado hacia el sur, con centro en 10° E, 51° N. La misma transformación ubica cada ciudad y cada símbolo.
- Ajusta `wide` y `tall` por separado. En vertical, Bonn y Berlín caben en el campo angosto porque el paneo hacia el este es menor. Coloca la línea de fechas y la leyenda en relación con `st.safe`. Usa `st.drawText` para todas las etiquetas, incluidas las letras grabadas.
- Todos los trazos se compilan una sola vez. La animación sale del tiempo del escenario. El escenario expone cinco capítulos y señales de Foley con tiempo. El preset de música es `docu_drone`.
- Sirve desde la raíz del repositorio. Agrega `?aspect=16:9&capture=1` o `?aspect=9:16&capture=1` a la URL de la demo. Las imágenes fijas sugeridas en 2.9, 7.4, 12.6, 17.35, 20.38 y 23.85 segundos muestran cada momento y los dos lados de la transición final.

## Alcance geográfico

Los trazos en línea son una versión simplificada de polígonos administrativos y ríos de dominio público a escala 1:10m. Las regiones vecinas comparten fronteras. Los contornos actuales de los cinco estados del este de Alemania se acercan a la división histórica. Berlín se muestra aparte, en tinta neutra, hasta la reunificación. El símbolo de la ciudad resume la apertura del Muro sin dibujar cada sector ni cada cruce. El barrido animado de color representa un solo cambio de estado el 3 de octubre.
