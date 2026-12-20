# Chips y hardware en 3D · Cortes 3D de chips y computadoras

`chip-cutaway-3d` lleva a quien lo ve desde los reguladores de voltaje alrededor del socket de un CPU hasta el canal que conduce bajo la compuerta de un transistor. El último corte muestra dónde va un procesador dentro de una computadora portátil de mano.

Las piezas visuales clave son una tarjeta madre, una consola de mano despiezada y un corte sobre una mesa oscura. Los modelos, la ilustración de la pantalla, los tiempos de las tomas y los movimientos de cámara son originales para esta demo de 24 segundos.

## Plan de tomas

| Tiempo a 30 fps | Cámara y acción | Puntos que se deben leer |
| --- | --- | --- |
| 0–4.8 s · cuadros 0–143 | La cámara baja como grúa hacia una tarjeta madre vista en diagonal. Dos grupos se encienden uno tras otro alrededor del socket. | Etiqueta amarilla del VRM, tapa plateada del procesador, ranuras DIMM gris frío, contactos expuestos y palanca de sujeción |
| 4.8–9.6 s · 144–287 | Corta a un encapsulado sobre una tarjeta más chica. Separa las capas de la tarjeta, el sustrato, el chip y la tapa. Baja el ángulo de la vista y luego acércate al chip. | Una superficie de silicio en mosaico sobre bolitas de soldadura y contactos dorados |
| 9.6–14.4 s · 288–431 | Sigue un punto que se mueve por una pista de cobre doblada. Pasa junto a las vías verticales y mira hacia abajo por los huecos hasta el nivel de metal que cruza. | Una línea dorada y portadores cian marcan un camino a través del cobre |
| 14.4–19.2 s · 432–575 | Gira en arco hacia la cara cortada de un transistor plano. La compuerta se ilumina, se forma un canal delgado bajo el aislante y luego los portadores cruzan el canal. | Compuerta, franja aislante, dos zonas verde azulado y movimiento de electrones |
| 19.2–24 s · 576–719 | Corta a una mesa de trabajo iluminada. Mantén las piezas separadas, baja la tarjeta y la pantalla dentro de la carcasa y luego sube la cámara hacia el paisaje iluminado. | Batería, procesador, ventilador, controles menta y coral |

La tarjeta con socket y el encapsulado soldado muestran dos formas distintas de montaje. La última toma muestra otro uso del mismo principio. Los diagramas exageran los espacios, el grosor de las capas y el tamaño de los portadores para que se entiendan. El movimiento de las esferas ilustra la conducción; no mide la velocidad de los electrones ni la propagación de la señal.

## Luz, acabado y tipografía

| Color de referencia | Uso |
| --- | --- |
| `#1E1E1E`, `#242424` | Estudio color carbón casi neutro, con grano fino y una caída suave en los bordes |
| `#BEBFBA` | Mesa de trabajo con luz de día, textura de concreto y sombras de contacto amplias |
| `#58615E`, `#455451`, `#12644F` | Familia apagada de tarjetas de circuito, máscara de soldadura grafito y tarjeta hija verde |
| `#AAA9A3`, `#D4D2CD` | Metal en tonos medios y brillos cepillados en el disipador |
| `#C77B4E`, `#DB8651` | Paredes de cobre, interconexiones y contactos verticales |
| `#FBEC65`, `#30D7F4` | Énfasis en el regulador o la compuerta y líneas guía frías |
| `#85E9D4`, `#FF8174` | Controles moldeados de la consola de mano |

La escena, iluminada con ACES, usa una luz principal cálida, un contraluz frío, mapas de sombra suaves y un reflejo de estudio equirrectangular con paneles blancos largos. Conserva los huecos oscuros entre paneles para que los brillos corran por los biseles. Los pines, las bolitas de soldadura y los componentes pasivos pequeños que se repiten usan geometría instanciada. Las pistas de la tarjeta, los números de serie, la litografía y la imagen de la pantalla van sobre sus propias superficies.

Usa uno o dos nombres cortos de componentes en Trebuchet MS seminegrita, con Arial como respaldo. Déjalos horizontales, a 53 px en horizontal y a 58 px en vertical. Cada línea guía proyectada termina en una pieza física. Dibuja el tramo horizontal del lado del texto que mira hacia el punto de anclaje. Usa verde azulado oscuro sobre la mesa iluminada. No pongas en el video barras de capítulos, logotipos, cortinillas de título ni franjas negras.

## Formato y reutilización

- Corre la demo desde el servidor del repositorio para que funcionen el import map local de Three.js y las rutas del runtime. La única entrada de tiempo es el callback de `ExplainerStage`. Cada corte dura 144 cuadros.
- A 1920 × 1080, mueve el encapsulado a la derecha de sus dos etiquetas. A 1080 × 1920, céntralo, aumenta el espacio entre capas y pon las etiquetas arriba y abajo. La consola de mano tiene su propio espaciado en vertical.
- `frame()` ajusta el eje corto de la vista a la distancia objetivo. Si cambias un modelo, ajusta juntos el tamaño y el desplazamiento de la vista. Mueve los puntos de anclaje en el espacio del mundo dentro de la misma función de la toma.
- Deja el texto dentro de `st.safe` y dibújalo con `st.drawText`. Las tomas de acercamiento usan geometría en primer plano que llena el cuadro, así que una pista recortada en la orilla es intencional.
- Usa el fondo musical `editorial_pulse`. La lista de eventos del escenario marca la secuencia del regulador, los cambios de escala, la apertura de la compuerta y el cierre de la carcasa para el proceso de audio.

## Revisión del anfitrión

Las imágenes fijas sugeridas en 2.6, 7.3, 12.1, 17.6, 20.2 y 23.6 segundos cubren las cinco escalas y los dos estados de la consola de mano. Revisa el brillo del regulador contra la tapa, que el chip se vea bajo la cubierta, la profundidad de los portadores en las curvas, el aislante delgado de la compuerta y el espacio alrededor de los dos mangos. Revisa los mismos puntos en vertical. El anfitrión puede correr `node core/render/readcheck.mjs chip-cutaway-3d --aspect both` para obtener las medidas del texto en el navegador y revisar los cuadros.
