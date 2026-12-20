# Historia en preguntas y respuestas con monitos de palitos

**¿Por qué Francia vendió Luisiana?** El enviado estadounidense llega con una petición tan pequeña que cabe en una mano. Francia le responde con un mapa más grande que él. Sostén un momento la mirada en blanco del enviado antes de que abra los ojos de golpe.

## Seis cortes en 24 segundos

| Tiempo | Imagen | Lectura seca sugerida |
| --- | --- | --- |
| 0–4 s | Tres banderitas brotan de una Francia tricolor. El oficial levanta la mirada. | ¿Por qué Francia vendió Luisiana? |
| 4–8 s | Un barco pasa junto al muelle mientras el enviado saca un papelito. | Los estadounidenses querían el puerto de Nueva Orleans. |
| 8–12 s | Una cadena se rompe contra el atardecer del Caribe. | La Revolución haitiana estaba arruinando los planes de Napoleón de un imperio en América. |
| 12–16 s | Un relámpago deja ver velas británicas. Deja que la línea del dinero llegue tarde. | Se venía una guerra con Gran Bretaña. Napoleón necesitaba dinero. |
| 16–20 s | El territorio llena el espacio entre los dos negociadores. Un alfiler marca el puerto. | Así que Francia ofreció todo el territorio. |
| 20–24 s | Corte por coincidencia del territorio a una bolsa de dinero. Las monedas se apilan debajo. | En 1803, Estados Unidos lo compró por quince millones de dólares. |

La lectura sugerida es una guía para grabar. La demo pone las letras en pantalla y los efectos de sonido con sus tiempos. Deja una pausa después de la oferta y deja que las monedas lleven el último segundo sobre `editorial_pulse`.

## Dibujo y puesta en escena

Un fondo azul pizarra separa la pregunta, en blanco con contorno de tinta, de una costa con los colores de la bandera. Dale al oficial una cara ancha y rectangular, rizos disparejos, flecos dorados y muy poca expresión. Deja que un solo movimiento de ojos diga lo que diría un discurso. Guarda las letras turquesa y el contraste del relámpago para la amenaza de guerra.

- **Cuadro horizontal** — cuelga la pregunta sobre la cabeza del oficial, a la izquierda. Deja la mitad derecha para Francia. En la negociación, pon el chiste visual entre las dos figuras de pie.
- **Cuadro vertical** — apila la pregunta, el mapa y el acercamiento. Sube el horizonte sin mover el muelle. Corta “THE WHOLE TERRITORY?!” después de “WHOLE” y cuelga el territorio arriba de los negociadores.
- **Movimiento** — deja la cámara casi quieta. Desliza toda la figura, gira la cabeza y luego cambia los ojos. La tela en `flag()` usa vectores de Three.js para proyectar cada franja sobre la misma onda. El canvas dibuja las siluetas, las caras y el texto.
- **Cambiar los tiempos** — `shots` y las entradas de capítulos usan tiempos de cuatro segundos. Actualiza los dos al mismo tiempo que los tiempos absolutos de los efectos de sonido. Cada toma recibe los segundos transcurridos. Recalcula cada pose en cada salto y pasa cada línea por `lettering()` para que el escenario mida el texto transformado.

## Alcance histórico

El puerto es el atajo visual para una negociación más amplia que también incluía Florida Occidental. Las instrucciones iniciales y el acuerdo por $15 millones son históricos, igual que el peso de lo que pasaba en Saint-Domingue en los planes de Francia y la presión económica de la nueva guerra con Gran Bretaña.

Las figuras representan a los dos gobiernos. Sus reacciones son inventadas. Las formas de colores muestran a Francia y la Compra de Luisiana de forma esquemática. El tratado transfirió los reclamos franceses sobre una región habitada por muchas naciones indígenas. El mapa no sirve para comparar fronteras con precisión.
