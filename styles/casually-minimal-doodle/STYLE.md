# Garabato seco y minimalista de dibujo digital básico

[Una junta sobre juntas](demo/index.html) · 24 segundos · 30 fps · 16:9 y 9:16

Un empleado se queja de que hay demasiadas juntas. Su jefe le propone otra. Chocan las manos, sus caras se vuelven caricaturas enormes y los dos se quedan en esa pose un poquito más de la cuenta.

## Cómo dibujar el chiste

Empieza sobre blanco. Dale al que habla dos puntos como ojos, una boca corta y recta, y una cabeza enorme y un poco chueca. Haz que la corbata roja apunte derecho hacia abajo aunque tenga los brazos levantados. Dibuja cada contorno una sola vez y déjalo quieto durante la pausa. Debe notarse un solo parpadeo.

Usa trazos negros de unos 4–7 píxeles lógicos, y trazos más delgados para las líneas del calendario y el vapor del café. Deja el relleno plano. El contraste sale de los cambios de forma, de las grandes áreas en blanco y de un corte seco a una imagen mucho más escandalosa. La pantalla de proyección dorada y la pirámide arcoíris vienen de las tomas de salón de clases y de diagramas.

| Uso | Color |
| --- | --- |
| Lienzo y contornos | `#FFFFFF` y `#000000` |
| Camisa y corbata | `#79C9FF` y `#F40000` |
| Pantalla de proyección y borde superior | `#F7BA61` y `#FBDDAB` |
| Cielo y arena | `#C5ECFD` y `#F1CD98` |
| Pirámide, de la base a la punta | `#75FF59`, `#FAFF0C`, `#BB3EE0`, `#5BA5FE`, `#D5000C` |
| Juntas y decisiones | `#F40000` y `#1667D9` |

Pon los diálogos en Comic Sans MS normal, con Chalkboard SE y fuentes cursivas locales como respaldo. Un trazo corto de pluma puede señalar quién habla. Usa la misma letra a mano para los diagramas y gira las etiquetas siguiendo el plano que describen. Todo el texto pasa por `st.drawText` con un límite de ancho.

## Hoja de cortes

| Segundos | Acción | Indicación de tiempo |
| --- | --- | --- |
| 0–4 | El empleado mira fijamente el calendario. Los círculos rojos llenan los días hábiles y luego se desbordan al sábado. | Acércate para la última marca. |
| 4–8.5 | El jefe ofrece una solución. | Cambia las cabezas en el choque de manos a los 5.7 s, haz un acercamiento rápido y sostén. |
| 8.5–14 | Arma la agenda de la junta de abajo hacia arriba. Esperar a Dave ocupa el nivel más ancho. | Señala la puntita roja marcada “Work” a los 11.4 s. |
| 14–19.5 | El jefe sube montado en la línea roja. La línea azul se queda plana hasta la junta seis. | A los 17.3 s revela la única decisión: “Same time next week?” |
| 19.5–24 | Se abre la puerta. Dave pide perdón. | A los 21.8 s cambia su excusa por “I was in a meeting.” Sostén hasta el corte. |

## Cómo adaptar la escena

- Mantén conectados la queja, la gráfica y la última línea. Los personajes son ficticios. Si cambias la historia, actualiza al mismo tiempo el texto hablado en `cuts`, las líneas escritas a mano, los puntos de la gráfica y los tiempos de los efectos de sonido.
- En el choque de manos las caras simples cambian por cabezas de caricatura dibujadas en canvas (`bigHead`): el jefe con lentes y canas, el empleado con copete rubio. La oficina, la puerta y el público de la pirámide (dos bustos, un rey y un señor de bombín) también se dibujan en canvas. No uses fotos ni recortes de personas reales.
- En horizontal, el escritorio y el calendario quedan uno al lado del otro. En vertical, el calendario va arriba del escritorio, el que da la clase se mueve debajo del diagrama y los diálogos se cortan donde termina cada frase. Revisa el último acercamiento de cada formato contra `st.safe`.
- Usa el runtime local desde el servidor del repositorio. El escenario redondea el tiempo a 30 fps y calcula cada pose a partir del cuadro actual. La música `minimal_pad` deja espacio para los trazos de marcador, las vueltas de hoja y el golpe del choque de manos.
