# Campaña histórica 3D con atmósfera · Gran lienzo dramático de campañas en 3D

*El mar angosto* es una travesía naval inventada. Leontes mira hacia el agua, le hace una señal a la flota y los barcos rodean una isla mientras las tropas observan desde el muelle. El lugar, la ruta y el comandante son originales. La dirección visual combina el perfil de cerca, el gesto en contrapicada, el pequeño título del retrato en cursiva y la carta náutica pintada.

## Hoja de cortes

| Cuadros a 30 fps | Tiempo en segundos | Cámara y acción |
| --- | --- | --- |
| 0–125 | 0–4.2 | Avanza más allá del manto violeta hacia el ojo. Deja que la mirada cambie antes de que aparezca el nombre. |
| 126–257 | 4.2–8.6 | Corta cruzando la línea de la mirada. Aléjate mientras el codo se abre y el comandante señala hacia la luz. |
| 258–425 | 8.6–14.2 | Sigue a la flota hacia el sur. Primero rodea la isla y luego traza la flecha pálida curva. La flecha azul aparte muestra el viento. |
| 426–569 | 14.2–19 | Desplázate a la derecha y sube entre las filas de tropas. Deja el sol detrás de las columnas acanaladas y los estandartes en movimiento. |
| 570–719 | 19–24 | Pasa por la proa. Repite el sol dorado del estandarte en la vela y deja que la estela acompañe la última frase. |

## Pintura y puesta en escena

El cielo de día va del gris pizarra `#535660` al plateado `#DCECF4`. Usa el claro más brillante entre las nubes para separar la nariz y la punta del dedo del banco de nubes. Mantén planos de sombra amplios en la piel y luego afina el ojo, la diadema, las costuras del hombro y el broche. El manto es violeta profundo `#420F45`. Guarda el carmesí `#661D26` y el oro viejo `#D7AB64` para detalles que se repiten entre cortes.

En la carta, el agua cambia de `#1A303C` a `#457267` al acercarse a la plataforma. Saca el relieve, la espuma y las curvas cerca de la costa del mismo campo de elevación. Deja la flecha, la flota y la isla en una sola transformación del mapa. Que la carta llene el cuadro.

Usa Georgia cursiva en marfil cálido, con Times New Roman como respaldo. Una sombra suave mantiene legibles las letras sobre cielos que cambian. Solo la dirección del viento va en mayúsculas espaciadas. Todo el texto visible pasa por `st.drawText` en espacio de pantalla. El nombre va junto a la cara en horizontal y arriba de ella en vertical. En vertical, mueve la etiqueta del estrecho abajo de la ruta. Usa `st.safe` para proteger la frase final.

## Reutilización

La demo combina recortes articulados en Canvas con la proyección en perspectiva de Three.js. El muelle usa anillos acanalados y bloques de mampostería. El barco usa secciones curvas del casco y una vela subdividida. Canvas pinta las superficies proyectadas de atrás hacia adelante, para que sus bordes compartan la paleta del retrato. Los campos de nubes, el relieve y el grano se generan de forma local. No se incrusta ninguna imagen subida.

Edita `cuts` junto con los tiempos de los capítulos, los gestos y las señales de audio. Edita `course` en coordenadas de la carta y mantén el desplazamiento de la flota lejos del agua poco profunda. Vuelve a revisar la ruta en los dos extremos del movimiento de cámara. Si cambias el encuadre de la flota, cambia `camera` y las posiciones del convoy juntos. El fondo musical es `docu_drone`. El escenario publica las señales de Foley para el armador del video.

Para la revisión del anfitrión, toma muestras en 1.6, 6.4, 10.2, 13.6, 16.5 y 22.8 segundos en los dos formatos. Revisa la mirada, la punta del dedo, que se cierre el anillo, el espacio alrededor de la flecha, la profundidad entre estandartes y columnas, y el emblema final de la vela. El escenario acepta `?capture=1&aspect=9:16` y `?capture=1&aspect=16:9`.
