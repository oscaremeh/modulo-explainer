# 32 · Engranes de la macroeconomía

*Cómo funciona el ciclo del crédito* dura 24 segundos a 30 fps. Un banco central gira la primera rueda. Un destello cruza los dientes hacia el crédito y luego hacia el gasto, antes de que el movimiento se divida hacia la inflación y los precios de los activos. La reversa ilustra una posible respuesta de política. Las ruedas muestran conexiones y retrasos, pero no le asignan un tamaño a ningún efecto.

## Portada y dibujo

La portada usa una composición azul marino en proporción 16:9. Deja fuera cualquier relleno negro en las dos versiones maestras.

Dibuja una sola línea fina color marfil con dos rizos que regresan en cada esquina. Centra un pequeño reloj ovalado arriba de las letras, con un adorno en espiral a cada lado. Deja los dos niveles de texto en cursiva abajo de una línea corta. El reloj, el título y la duración son de esta demo.

| Elemento | Tratamiento |
| --- | --- |
| Fondo | Azul marino tinta `#030921`, textura de tela generada con semilla y una mancha de luz fría detrás de los engranes |
| Titulares | Marfil cálido `#FBF8EE`, mayúsculas altas de un solo trazo con ligeras variaciones de inclinación y de línea base |
| Texto secundario | Georgia cursiva en negritas, con Times New Roman como respaldo, centrada a ojo bajo la línea |
| Ruedas | Reflejos dorado pálido, costados de latón sombreados y bujes de esmalte azul oscuro |
| Inflación | Borde de cobre y esmalte rojo sangre de toro, con los mismos trazos marfil que los otros símbolos |

Las letras de los titulares son trazos en `alphabet`. Si cambias un encabezado, agrega ahí las letras que falten. Guarda los límites de la tinta en `st.frameTexts` y usa `st.drawText` para el texto en cursiva. Corta las frases por sentido. Deja la línea horizontal lejos de la primera línea de texto.

## Cámara y acción

| Tiempo en segundos | Toma | Acción |
| --- | --- | --- |
| 0–3.2 | Portada | La manecilla del reloj da la vuelta, la línea crece y el título avanza. |
| 3.2–7.2 | Bajan las tasas de interés | La perilla del banco gira hacia abajo. El mecanismo se acelera y la luz cruza hasta los billetes. |
| 7.2–11.6 | El crédito crece | Corta cruzando el eje y sigue desde los billetes en abanico hasta el toldo a rayas de una tienda. |
| 11.6–15.8 | Suben los precios | Aléjate de la tienda. Dos reflejos seguidos llegan a la etiqueta de precio y a la casa. |
| 15.8–19.8 | Suben las tasas | Aísla el banco desde un ángulo diagonal. La perilla regresa mientras el mecanismo se detiene en el segundo 17 y gira al revés. |
| 19.8–24 | El ciclo del crédito | Corta de frente a los cinco ejes grabados. Vuelve a trazar las dos ramas y quédate en la conclusión. |

El fondo de audio es `docu_drone`. Sincroniza el clic con el alto, la campanada final con el corte abierto y los tics más suaves con los cambios del diagrama. La demo expone a través del escenario los metadatos de capítulos, subtítulos, narración y eventos de sonido. Usa `?nocap=1` cuando otra capa ponga los subtítulos explicativos.

## Construcción mecánica

Carga Three.js con el import map local. Cada `THREE.ExtrudeGeometry` tiene ocho ventanas caladas, una profundidad de 29 unidades del modelo y un radio primitivo de seis unidades por diente. El banco de 34 dientes mueve 24 dientes del crédito y 30 del gasto. El gasto mueve 22 de la inflación y 24 de los activos.

Proyecta las caras de las paredes con la cámara ortográfica. Sombrea cada pared visible a partir de su normal transformada y luego dibuja, en este orden, la tapa frontal calada, los brillos del bisel, los tornillos y el buje de esmalte fijo. El buje va con el eje para que el símbolo grabado se siga leyendo mientras gira el borde. Usa un solo ángulo de giro integrado en el tiempo `t`. En cada contacto, la rueda conducida gira según la proporción negativa de dientes entre la que mueve y la que es movida, con un desfase de medio diente en la línea de centros. Al saltar a través de un corte, la fase debe mantenerse.

## Formato y revisión

- **1920 × 1080** usa un margen de marco de 81 × 90 px. Alterna la ilustración y la columna de texto. Deja la parte de arriba y la de abajo de la última toma para el encabezado y la conclusión.
- **1080 × 1920** usa un margen de marco de 46 × 84 px. Acomoda la portada en tres líneas. Gira el tren de engranes un cuarto de vuelta, gira los símbolos en sentido contrario y pon el texto explicativo abajo del mecanismo. Deja el texto dentro del área segura del escenario, de y = 140 a 1700.
- Revisa en 1.35, 5.2, 9.6, 13.5, 17.7 y 22.6 segundos. Revisa los rizos, los dos contactos de salida de la rueda del gasto, el indicador de reversa y el espacio arriba de la rueda del crédito en la última toma. Regresa hacia atrás por el segundo 17 para revisar la reversa.
