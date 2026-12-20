# Historia expresiva dibujada a mano sobre cuadrícula oscura

**¿Puedes leer este sello?** les da a tres personajes ilustrados un sello y una tarea que parece fácil. Pueden nombrar al toro. ¿Pero pueden leer los signos que están arriba de él?

El dibujo, el encuadre y la rotulación siguen una ilustración editorial sobre cuadrícula oscura. El escenario es el valle del Indo. El diálogo, los personajes, el vestuario y el diseño del sello son ilustraciones originales. La fecha ubica la escena de forma aproximada. Los signos son ilustrativos y la conversación es ficticia.

## Imagen y tiempos

| Segundos | Acción | Dirección |
| --- | --- | --- |
| 0–4.6 | Un hombre está de brazos cruzados junto a un sello ampliado. | Abre con la pose. Inclina la piedra hacia el espectador. Dibuja la flecha amarilla y luego haz aparecer “read it” (“léelo”). Sostén la toma en la ceja levantada. |
| 4.6–9.2 | Un alfarero y una mujer se le unen. Ella ofrece el sello. | Paneo hasta una fila hombro con hombro. Espera a que suba la muñeca antes de “You first” (“Tú primero”). Las miradas se pasan la pregunta de uno a otro. |
| 9.2–14 | La piedra se voltea boca abajo y se presiona en el barro. | Sigue el giro, acércate de golpe en el contacto a los 10.8 segundos y luego aléjate para comparar la impresión invertida con el original. |
| 14–18.6 | El toro grabado se vuelve una ilustración viva sobre papel claro. | Agranda al animal, mueve su cola, agrega dos corazones rojos y subraya el texto. Corta a una tela morada para el momento de triunfo del personaje que habla. |
| 18.6–24 | La presentadora aísla la inscripción. | Sigue una flecha blanca hasta los signos ampliados. Muestra “Still undeciphered.” (“Aún sin descifrar.”) sobre pergamino. Deja que ella levante la mirada antes de “…moo?” (“¿…muu?”). |

## Cómo dibujar la siguiente historia

- Usa tinta casi negra `#171219` para los contornos. Dibuja los contornos largos con más o menos el doble de grosor que los párpados, los nudillos, los pliegues y el achurado. Mantén las caras angulosas, ajusta las sombras a los pómulos y encima los brazos y las capas del vestuario. Usa sombras planas recortadas y unos cuantos brillos delgados.
- Empieza con la cuadrícula curvada sobre `#232726`. Oscurécela sobre `#242328` detrás del collage de apertura. Usa papel claro con fibras, cerca de `#DCDCDC`, para un comentario cómico aparte. Lleva el rojo `#BD2A3A`, el azul `#27728B` y el violeta `#614B78` a la ropa, los símbolos y las joyas. Guarda el amarillo `#F3C441` para una orden o una conexión.
- Escribe la fecha en una slab serif gruesa, subráyala una vez y mete el nombre del lugar en una franja negra. Usa un globo de diálogo con pico para un comentario corto. Ajusta cada frase con `word()` y `st.drawText`. La lista de fuentes empieza con Superclarendon y Rockwell, y tiene Georgia y una serif genérica como respaldo.
- Usa el mismo dibujo del objeto en la mano, en el acercamiento y en la impresión. Cambia `signs()` y `bull()` una sola vez. El barro refleja toda la cara tallada. Three.js da la base de rotación ortográfica para `stone()`. Canvas dibuja las superficies entintadas.
- Anima por separado la mirada, la ceja, la inclinación de la cabeza y la muñeca en `pose()`. Sincronízalas con el chiste. Corta cuando cambie el sujeto y deja que el espectador lea la reacción. Mantén fijas las semillas de las texturas para que un cuadro en pausa no cambie.

## Encuadre y reproducción

La demo dura 720 cuadros a 30 fps. Cada toma lee los segundos locales de los capítulos del escenario. El reproductor muestra las marcas de capítulos y de efectos de sonido. El catálogo elige `editorial_pulse`. No hay narración grabada.

En horizontal, el ancho se usa para la fila de personajes y la comparación lado a lado. En vertical, la presentadora va debajo de los otros dos personajes, la piedra baja por el lienzo y la inscripción ampliada queda arriba de la mano. Mantén el texto dentro de `st.safe` en los dos formatos y permite cortar a los personajes a la altura de la cintura.

Para seis imágenes fijas de revisión, toma muestras en los segundos **2.6**, **7.2** y **16.6** en cada formato. Revisa la fecha contra los recortes de colores, los dedos de la presentadora contra el sello y el espacio entre los corazones y los cuernos. Al recorrer la línea de tiempo, revisa la impresión invertida en el segundo 13 y el último globo de diálogo en el segundo 23.
