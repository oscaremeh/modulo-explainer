# Línea de tiempo de imperios por ranking

Una comparación de cinco imperios elegidos, de 24 segundos a 30 fps.

## Imagen y movimiento

- Abre con mayúsculas blancas y gruesas sobre gris carbón, un océano azul sin cortes, costas pálidas y los territorios omeyas en color coral. No dejes márgenes negros de reproductor.
- En los segundos 2.0, 5.8, 10.2, 14.6 y 19.2, llega a un nuevo año de máxima extensión. Una cámara ortográfica de Three.js, de frente, se desplaza y se acerca sobre el mapa en Canvas. El nombre de una ciudad local en cada caso ayuda a ubicar al espectador en el mapa.
- Usa el mismo color en el mapa y en su barra. Ordena solo los imperios que ya aparecieron, en una sola escala fija en millones de km². Abre un espacio, estampa el nombre y los años que duró junto al valor, y luego alarga la barra. La línea de años avanza por cada aparición, con el mismo espacio para cada hito.
- En horizontal, pon la tabla de posiciones a la derecha. En vertical, apila el mapa arriba de la tabla y hazlo más bajo conforme crece la lista. Deja la línea de años debajo de los dos.
- Usa la música de fondo `docu_drone` del renderizador. Un whoosh anuncia cada cambio, un golpe marca el año y un sello corto suena cuando la barra se acomoda.

## Mapa y datos

La demo incluye contornos simplificados de tierra y lagos a partir de datos cartográficos de dominio público a escala 1:50m. Las máscaras históricas son aproximaciones dibujadas a mano y recortadas a la tierra firme. Las barras usan estimaciones publicadas de área máxima, sin depender de la proyección del mapa. La imagen de 1309 agrupa a los kanatos sucesores del Imperio mongol. Los años del Imperio británico siguen una cronología de 1583–1997.

Edita `peaks` en orden cronológico. Cada registro tiene una señal en segundos, los años que duró el imperio, el año y el área de máxima extensión, un color de relleno, el encuadre de cámara, una ciudad y comandos de trazo SVG en longitud y latitud. El escenario saca de estos registros el orden del ranking, los límites de los capítulos, el momento de las etiquetas y la percusión.
