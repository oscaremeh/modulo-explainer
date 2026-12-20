# Lógica con monitos de palitos en blanco y negro · Animación lógica minimalista con monitos

**¿Quién se queda con el sombrero?** es una explicación de 24 segundos a 30 fps sobre el voto por mayoría simple. Nueve piratas eligen entre tres candidatos. Cuatro votos se llevan el sombrero, aunque cinco piratas preferían a otra persona. La primera orden del nuevo capitán les da trabajo a los candidatos que perdieron.

En cada formato, el escenario es el cuadro completo.

## Cómo dibujar a los personajes

- Empieza por el centro de la cabeza. Dibuja un óvalo plano `#D4D4D4` con radios de 61 y 48, un contorno `#050505` de 11 unidades, dos ojos ovalados y un trazo para la boca. Pon los hombros en 64, el cinturón en 146 y los pies en 231. Usa el mismo grosor de línea y puntas redondas en brazos y piernas. Dobla los brazos en un solo codo.
- Cambia la expresión con un solo movimiento. Mueve los dos ojos hacia el premio, inclina una ceja, abre la boca o deja una línea recta mientras los demás personajes reaccionan. Deja los ojos visibles debajo del ala del sombrero.
- Conserva una seña de identidad cuando cambie el vestuario. El azul lleva un círculo en una banda, el rojo un triángulo y el verde un rombo en una falda. Repite estas marcas en blanco sobre las boletas. Así, el tricornio con pluma puede reemplazar la gorra azul sin que cambie quién es el ganador.
- Guarda las líneas finas para los objetos que explican la historia. El premio lleva galón dorado, una calavera y una pluma roja. El barco lleva escaleras de cuerda, aros de hierro, toletes y ojos de buey de latón. Los personajes no necesitan volumen ni sombras proyectadas.

## Color y letras

| Elemento | Tratamiento |
| --- | --- |
| Cubierta | Siluetas de nubes en un cielo azul que se aclara a cian pálido en un horizonte de mar recto `#487EA4`. Tablones café oscuro y un barandal continuo marcan el piso. |
| Campo de votación | Verde musgo `#6C8F59`, con pocos trazos de pasto colocados con semilla fija. |
| Conteo | Gris neutro `#B4B4B4`. Bordes blancos separan las boletas encimadas. Cada número va del mismo color que el papel que tiene abajo. |
| Objeción | Pizarra `#393F49` con una línea clara y delgada detrás de las extremidades negras. Que la flecha no tape las caras. |
| Señas de identidad | Azul `#183998`, rojo `#C21223`, verde `#087458`. Deja `#F9CE49` solo para los adornos. |

Pon un grano tenue y fijo sobre los cuadros. Escribe los diálogos en Comic Sans MS en negritas, con mayúsculas y minúsculas, y con Chalkboard SE y fuentes sans serif locales como respaldo. El globo de diálogo es blanco, con contorno negro delgado, una sombra pequeña y una sola colita en punta. Para el conteo usa números sans serif en negritas con contorno blanco. Registra cada palabra y cada número con `st.drawText`, con la transformación de cámara activa para el conteo.

## Plan de tomas

| Tiempo | Acción | Cámara y sonido |
| --- | --- | --- |
| 0–4.5 s | Un tricornio cuelga sobre tres aspirantes. Cada uno se señala a sí mismo. | Acercamiento rápido al sombrero, luego la cámara se aleja con tres clics separados por nueve cuadros. |
| 4.5–9 s | Nueve tripulantes levantan sus papeles marcados en orden de lectura. | Corte al pasto y la cámara se aleja. El sonido de un papel que se voltea marca cada brazo. |
| 9–14 s | Cada boleta que cae sube solo su propio conteo. Los totales quedan en 4, 3 y 2. | Corte al gris. Cada boleta que aterriza hace tic. El sombrero cambia de dueño con el sello en 12.6 s. |
| 14–19 s | Los cinco inconformes regresan con los mismos papeles. Una sola flecha señala al ganador. | Corte a pizarra. La cámara se acerca suave al capitán y espera la sonrisa. |
| 19–24 s | “Four picked me.” (“Cuatro me eligieron.”) El cuadro se abre y deja ver a los dos rivales en los remos. “Now row.” (“Ahora, a remar.”) | Empieza cerrado. La cámara se aleja justo antes de la orden. Cada remada gira sobre un perno fijo y levanta salpicaduras. |

Usa la base musical `editorial_pulse` con los efectos de Foley sincronizados que vienen en los metadatos del escenario. Deja la última línea en pantalla durante todo el ciclo de remadas.

## Diseños nativos

**1920 × 1080.** Usa una sola fila de candidatos y luego dos filas escalonadas de cuatro y cinco votantes. Dale una columna a cada conteo. Pon a los cinco inconformes a la izquierda y al capitán a la derecha. Muestra las dos palas a los lados del casco.

**1080 × 1920.** Sube al candidato del centro a un barril y trae a los otros dos al frente. Acomoda a los votantes de tres en tres. Apila el conteo en tres filas, cada una con candidato, número y papeles. Pon a los inconformes arriba del capitán. Haz las remadas más inclinadas para que el movimiento se siga viendo en el cuadro más angosto.

Calcula el diseño a partir de `st.isPortrait`, `st.W`, `st.H` y `st.safe`. Mantén el texto entre x 96–1824 y y 72–988 en horizontal, y entre x 72–1008 y y 140–1700 en vertical. Revisa que la parte de arriba del 4 no toque el borde del cuadro y que su borde inferior no choque con la pluma cuando se revela al ganador.

## Reutilización y revisión

La demo usa Canvas 2D y los módulos locales de escenario, movimiento y cine. Cada vez que saltas a un tiempo, la toma, las poses, la cámara y la posición de los papeles se calculan a partir del tiempo. El pasto y el grano de la superficie usan semillas fijas. Mantén el arreglo `votes` en el orden de la tripulación para que el conteo y la objeción coincidan. Si cambia el resultado, actualiza los diálogos y la puesta en escena para los nuevos totales.

Para revisar seis imágenes fijas, toma muestras en 0.9, 8.3, 13.2, 17.8, 20.0 y 22.9 segundos en cada formato. Revisa la silueta del sombrero, que haya nueve papeles distintos, el reparto 4–3–2, los cinco inconformes, la reacción del capitán y cómo agarran los remos. Recorre los cortes en 4.5, 9, 14 y 19 segundos para revisar los tiempos por separado.
