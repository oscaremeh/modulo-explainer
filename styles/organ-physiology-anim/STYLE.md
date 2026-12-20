# Anatomía clínica clara y flujo sanguíneo / Estructuras anatómicas y procesos fisiológicos explicados con claridad

Sigue a un glóbulo rojo desde el corte transversal de un vaso hasta una muestra de sangre separada en capas. Ubica una vena superficial en la parte baja de la pierna y luego corta su pared para ver cómo dos valvas impiden que la sangre se regrese.

Usa la lámina blanca de enseñanza para una sola muestra, el fondo que va de carbón a cobalto para los diagramas con cantidades y el estudio con cuadrícula para ubicarte en la anatomía. Imita la animación médica por computadora de los primeros tiempos, con luz suave. Deja tranquilo el espacio alrededor.

## Plan de tomas

La demo dura 24 segundos a 30 fps. Haz cortes directos entre una escala y otra. Deja que quien ve lea la etiqueta mientras el objeto se mueve.

| Tiempo | Cámara y acción | Apoyo didáctico |
| --- | --- | --- |
| 0–6 s | Vista hacia dentro de un vaso oscuro sobre una página blanca. La cámara se acerca suave a la cara del corte. Unos discos salen desde el fondo y ruedan junto al borde fibroso. | Sigue al disco resaltado con una flecha negra con orilla blanca. Aparece poco a poco una viñeta corta sobre el transporte de oxígeno. |
| 6–12 s | Corte a un vaso de precipitados cilíndrico y transparente. El ángulo baja un poco y luego el vidrio se queda quieto. | Pon “Contents of Blood” (“Contenido de la sangre”) arriba, en cian pálido. Señala primero la capa color paja, luego las células compactadas y al final la banda delgada y clara. |
| 12–18 s | Las piernas aparecen de perfil sobre un piso verde azulado apagado. Se recorre el vaso azul desde el tobillo, por dentro, hacia la rodilla. | Deja “Saphenous vein” (“Vena safena”) en una línea guía blanca y recta. Desvanece la etiqueta antes de acercarte. |
| 18–24 s | Corte a lo largo de la vena. Un par de valvas curvas se abre mientras las células suben. El flujo se hace más lento y las dos orillas libres se juntan. | Fija el puntero a la valva que se mueve. Cambia la explicación del flujo hacia adelante al cierre. |

## Dirección de arte

- **Vaso.** Usa un fondo blanco puro, un hueco casi negro `#0D0306`, fibras café rosado cercanas a `#81413E` y rojos intensos alrededor de `#AA060D`. Modela las dos caras de cada glóbulo rojo con el centro hundido y la orilla enrollada. Deja el brillo de arriba a la izquierda lo bastante angosto para que se vea el hoyuelo.
- **Muestra.** Haz un degradado vertical del fondo de `#101010`, pasando por `#0F1C50` y `#142B80`, hasta `#213EB2`. Dale al vidrio un borde delgado en relieve, reflejos verticales suaves y superficies de líquido en forma de elipse. Usa `#D9B078` para el plasma y `#BE2443` para las células compactadas.
- **Pierna.** Ilumina la piel durazno claro `#FEAA9C` desde arriba y a la izquierda. Deja la vena azul pegada a la piel curva. Haz que la cuadrícula morada `#783B91` se pierda en negro justo arriba del piso `#4D767A`. Una sombra de contacto aparte asienta cada pie.
- **Texto.** Usa Arial o Helvetica con mayúsculas y minúsculas. Escribe la explicación de la página blanca en letra negra normal y deja las letras blancas más gruesas con sombra oscura para las etiquetas que cruzan el cuerpo. Pasa todo el texto por `st.drawText`. Proyecta las líneas guía con las mismas transformaciones 3D del cuadro actual.
- **Tiempos.** Usa la base musical `minimal_pad`. Deja bajitos los sonidos de cambio de escala. Calcula la posición de las células, la rotación, la aparición del vaso y la deformación de las valvas a partir del tiempo absoluto, para que al saltar a un tiempo el cuadro salga igual.

## Encuadre nativo

| 1920 × 1080 | 1080 × 1920 |
| --- | --- |
| Pon el vaso a la izquierda y el puntero y la viñeta en el margen blanco de la derecha. | Agranda el vaso a lo ancho de la parte de arriba de la página. Dobla el puntero hacia abajo hasta la etiqueta y deja la frase explicativa debajo. |
| Pon las dos etiquetas de abajo a los lados del vaso de precipitados. | Pon las etiquetas de abajo debajo del vidrio, a alturas distintas. Baja sus líneas guía por lados opuestos. |
| Muestra las dos piernas. Lleva la línea guía hacia la derecha desde la pantorrilla del fondo. | Centra la parte interna de la pantorrilla y pon su etiqueta a la izquierda. |
| Pon la válvula a la izquierda del centro, con su explicación a la derecha. | Usa toda la altura del cuadro para el camino del flujo. Deja la etiqueta y las líneas cortas de texto en la zona segura de la derecha. |

## Convenciones anatómicas

La muestra usa valores redondeados de cerca de 55% de plasma, 45% de glóbulos rojos y menos de 1% de glóbulos blancos y plaquetas. Agranda la capa delgada del medio para que se lea bien. El tamaño de las células, el ancho de los vasos y los tiempos de recorrido son ilustrativos.

El trazo azul sigue la vena safena mayor por la parte interna de la pierna. La sangre dentro de ella sigue siendo roja. El corte final ilustra una válvula de un solo sentido a lo largo de esa ruta.
