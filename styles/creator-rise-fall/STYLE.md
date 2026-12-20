# Cuatro años en oro

Un patinador ficticio llega a 14.2 millones de suscriptores. Tres minutos después le quedan diez millones. Esta demo de 24 segundos corre a 30 fps con la música `docu_drone`.

El estilo es el de un documental de auge y caída con portada de titular grande. El retrato, la secuencia de patinaje, la placa y la historia de la audiencia son ilustraciones originales de una historia de ficción. La placa es un diseño propio de platino con hueco de gema: no copies premios ni placas reales de ninguna plataforma.

## Plan de tomas

| Tiempo | Imagen | Movimiento |
| --- | --- | --- |
| 0–3.5 s | **WEIRDEST / DOWNFALL / EVER.** (“La caída más extraña de todas”) junto al retrato en tinta | Abre con el titular completo. Una línea de lápiz rojo alcanza la última palabra mientras la cámara se acerca. |
| 3.5–7.5 s | Un patinador salta una rampa de concreto al atardecer | La cámara sigue la tabla junto a la reja y el horizonte de la ciudad. La curva dorada y el contador de suscriptores suben juntos. |
| 7.5–11 s | **14.2M** junto a una placa de platino con hueco de gema | La cámara gira pasando dos lámparas de tira reflejadas. El número se queda fijo mientras la lente se acerca. |
| 11–15.5 s | Un acercamiento en contraplano mira hacia el hueco de gema de la placa | En 12 s la placa se rompe en ocho pedazos. Corte a plano abierto en 12.6 s para mostrar las orillas rojas expuestas y el intervalo de tres minutos. |
| 15.5–20 s | Una curva carmesí de pérdidas cruza los fragmentos | El reloj avanza de 00:00 a 03:00. El conteo negativo llega a −4,200,000 y se queda ahí. |
| 20–24 s | **4.2M / GONE IN / 3 MINUTES.** (“4.2 millones se fueron en 3 minutos”) | Vuelve al mismo encuadre del inicio. La mirada baja y una orilla roja dentada recorre la cara en blanco y negro. |

## Composición y edición

- **Miniatura.** Usa la imagen 16:9 activa dentro de la referencia. Deja que el pelo y los hombros se salgan del cuadro. Deja limpio el fondo negro alrededor de las letras. En 9:16, el retrato llena la parte de arriba del cuadro y los hombros se desvanecen hacia el titular de abajo.
- **Texto.** El alfabeto de titulares en `glyphs` usa una altura de mayúsculas de 100 unidades. Agrega contornos para cualquier letra nueva antes de cambiar un titular. La función `headline` registra los límites de la tinta en `st.frameTexts`. Los contadores y las etiquetas de los ejes usan `st.drawText`.
- **Datos.** Los arreglos `growth` y `losses` están en millones. La punta de cada línea y su contador comparten un mismo valor interpolado. Si cambias la historia, actualiza al mismo tiempo los rangos de la gráfica, el pico, el texto final y la narración.
- **Metal.** Las piezas vecinas deben compartir los mismos puntos de la costura. La textura usa las coordenadas originales de la pieza fundida. Cada fragmento gira sobre su propio eje. El tiempo que pasa desde la fractura controla la separación, la luz de contorno, las chispas y el retroceso de la cámara.
- **Diseño.** En 16:9, la placa va a la derecha del número. En 9:16, va debajo del título. Solo la toma macro recorta a propósito la pieza fundida, sin texto. Todo el movimiento se puede calcular directamente en cualquier momento.

[Demo horizontal](demo/index.html?aspect=16%3A9) · [Demo vertical](demo/index.html?aspect=9%3A16)
