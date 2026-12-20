# Crónica de diseño aeronáutico

**Aurora • Sobre el Polo Norte** es un estudio de diseño ficticio. El avión, las fechas, las medidas y las cifras de rendimiento sirven para contar una historia de diseño. La carta polar simplificada es solo para usarse en pantalla.

## Dirección de arte

Usa una jerarquía de luz marcada. Encuadra la máquina contra un claro brillante en un paisaje frío y oscuro. Deja que una luz ámbar se escape por una sola abertura. Mantén bien enfocados la nariz plateada mate y las costillas de la cabina, contra crestas de hielo con bruma. Usa el bermellón solo para las marcas de identificación pintadas y el dorado solo para la evidencia.

| Tiempo | Cámara y argumento visual |
| --- | --- |
| 00–05 | La cámara gira por debajo del ala cercana. El avión completo y su cabina abierta comparten el cuadro con un título blanco de dos líneas y una raya dorada. |
| 05–10 | La cámara avanza a lo largo del fuselaje. Una línea guía delgada une el requisito de catorce filas con un asiento encima de las bodegas de carga. |
| 10–15 | Pon dos vistas superiores a la misma escala. Deja fijo el fuselaje mientras la envergadura crece de 38 a 46 metros. El dorado marca las extensiones. |
| 15–20 | Gira una carta polar debajo de la ruta. Conserva el círculo original de 4,000 km como línea punteada mientras el alcance propuesto llega a 5,600 km. |
| 20–24 | Regresa por encima del ala con el fuselaje ya cerrado. Mantén la última palabra hasta el cuadro final. |

## Notas de producción

- Modela el casco y los perfiles alares en Three.js. Pinta ventanas, uniones, remaches y el desenfoque de las hélices en texturas locales de Canvas. Usa ruido con semilla para el relieve, las nubes y el grano.
- Coloca mayúsculas grandes y blancas alineadas a la izquierda dentro del área segura del escenario. En vertical, inclina el avión en diagonal, recorre un tramo más corto de la cabina y apila los planos. Mantén las etiquetas en horizontal.
- Usa la narración y las marcas de subtítulos del escenario para el tono documental. Deja la pantalla libre para los títulos de capítulo y las medidas. Mezcla la música de fondo `docu_drone` debajo de la voz, con *whooshes* cortos en los cortes y una campanita al llegar.
- La demo dura 24 segundos a 30 fps. La posición de la cámara, el desplazamiento del lente, la fase de las hélices, el avance de la carta y el grano de película se calculan a partir del tiempo pedido.
