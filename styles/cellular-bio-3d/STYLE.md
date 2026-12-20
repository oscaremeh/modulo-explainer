# Biología microscópica 3D bioluminiscente

[Dentro de una célula • El motor del ATP](demo/index.html) sigue a una célula pálida a través de un vaso sanguíneo abierto, encuentra una mitocondria adentro y baja hasta una enzima que gira. La película dura 24 segundos a 30 fps.

La clave visual es cómo cambia la luz según la escala. En el vaso, un tejido rosa llena el cuadro; una luz por detrás deja ver la célula transparente, y la membrana proyecta una línea oscura sobre un líquido azul pálido. La secuencia usa geometría propia generada por código. Las formas, distancias, colores y tiempos son ilustrativos.

## Plan de tomas

| Tiempo en segundos | Cámara y sujeto | Qué debe quedar claro |
| --- | --- | --- |
| 0–4.5 | Sigue a una célula pálida a lo largo de un capilar abierto. Baja hacia el canal mientras pasan discos rojos dando vueltas. | Una pared húmeda color vino separa la corriente del tejido rosa muy apretado. |
| 4.5–10 | Corta a una órbita leve en un líquido verde azulado. Sigue un grupo dorado hasta la membrana y luego cambia el foco hacia adentro. | Los brillos dibujan una película irregular. Un núcleo con lóbulos se sigue viendo a través de ella. Las células lejanas se suavizan y pierden contraste. |
| 10–14.5 | Corta a una vista pálida de la célula con luz que la atraviesa. Acércate a una mitocondria. | Un pliegue claro resalta contra el centro oscuro. Deja tiempo para leer la única etiqueta con línea. |
| 14.5–19.5 | Avanza por un par de secciones curvas de membrana hacia el complejo giratorio. | Pequeñas cabezas de lípidos en pares marcan la escala junto a las proteínas de otras formas. |
| 19.5–24 | Corta más cerca del motor, pasa junto al eje e inclina la cámara hacia abajo siguiendo el producto que se suelta. | El giro en tres pasos, la cabeza que se flexiona y el ATP rojo se ven por separado en el tiempo. La etiqueta sigue a la molécula. |

## Color y superficie

| Colores muestreados | Uso |
| --- | --- |
| `#4F0A1E` · `#A85268` · `#E7C1C3` | Sombra de la sangre, tejido vascular y brillos del primer plano |
| `#032B34` · `#176864` · `#95C9C2` | Líquido en lo profundo, zona de arriba y tono de la membrana |
| `#7EA6B2` · `#C8ECF4` · `#203137` | Campo claro, luz que atraviesa y sombra del núcleo |
| `#29424E` · `#628997` · `#7CAABD` | Pliegues lejanos, luz dispersa y líquido de abajo |

Usa una luz amplia y fría desde arriba y un reflejo húmedo más pequeño en el borde iluminado. Deja un tono crema cálido en la parte de abajo de la película. Guarda el dorado para los grupos de la superficie, el blanco azulado para los iones que se mueven y el bermellón para el producto. Pon partículas a distintas profundidades para que, al cambiar el foco, cambie también el grano que se ve en el líquido.

## Lente y composición

- Arma las siluetas con mallas deformadas. Dale a los lípidos cabezas separadas y colas en pares. Usa instancias para las formas que se repiten y pon el eje y los lóbulos de alrededor en transformaciones distintas.
- Dibuja primero el contenido de la célula y la profundidad. Haz que esa imagen se refracte a través de una segunda pasada de superficie. Saca del resultado el desenfoque, la sombra de contacto y el halo suave de los brillos. Conserva el borde nítido del sujeto en foco frente a los objetos más suaves que están detrás y delante.
- En horizontal, usa el ancho para moverte de lado y deja espacio a la derecha de cada muestra. En vertical, gira el camino del vaso hacia el lado largo, encuadra la célula por su ancho e inclina la membrana. Pon las líneas de las etiquetas debajo del sujeto.
- No pongas texto en los primeros diez segundos. Usa una sola etiqueta a la vez, en una serif normal, de 33 px en horizontal o 39 px en vertical, con una línea fina proyectada. Hazla caber dentro de `st.safe` usando `st.drawText`. Deja toda la imagen para la escena, sin barras negras pegadas ni marcas de agua.
- Usa cortes directos para los cambios de escala. Deja que el fondo musical `minimal_pad` lleve la transición. Un timbre suave marca la última liberación.

## Reutilización y revisiones

El import map local de Three.js y `ExplainerStage` son las únicas dependencias, aparte de las funciones de movimiento compartidas. Genera la geometría con semilla una sola vez. Calcula el recorrido de la cámara, el giro de la proteína, la deriva y el foco a partir del tiempo pedido, para que al regresar en la línea de tiempo se repita la misma toma.

Sirve desde la raíz del repositorio y abre la demo con `?aspect=16:9&capture=1` o `?aspect=9:16&capture=1`. Los tiempos útiles para revisar son 1.6, 7.2, 12, 17, 21 y 23.2 segundos. Revisa, en ese orden, las paredes del vaso, los brillos de la película, el pliegue claro, el perfil de la membrana, el eje y el ATP que se va.
