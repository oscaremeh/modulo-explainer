# Mapa de batalla iluminado sobre pergamino

[La batalla del Drava](demo/index.html) · [Metadatos](style.json)

Una flecha dorada cruza la pálida frontera del norte. Un corte al Adriático muestra dos ejércitos en marcha. Sus estandartes siguen a la vista mientras la cámara se acerca al río. Al final, la cámara se aleja y deja ver qué fuerza controla el cruce.

Las cinco tomas forman un mapa de campaña ilustrativo. La costa, los retratos grabados, el número de tropas y las rutas son arte esquemático original.

## Plan de tomas

| Tiempo | Cámara y acción |
| --- | --- |
| 0–4.6 s | Paneo hacia el norte desde Tiberio hasta tres flechas doradas escalonadas. La franja de fecha dice 5 AD. |
| 4.6–9.4 s | Corte de regreso al Adriático en el 6 AD. Cecina entra por la derecha mientras dos columnas se acercan al Drava. |
| 9.4–14.2 s | Acércate a los dos estandartes. Batón y Cecina enmarcan las formaciones. |
| 14.2–19.4 s | Corte a la curva del río. A esta escala aparece una segunda fila. La distancia se cierra, un destello marca el choque y las filas verdes se separan. |
| 19.4–24 s | Aléjate del estandarte rojo para mostrar el nombre del río, Sirmio y la columna en retirada. |

## Cómo dibujar el mapa

Deja la cámara justo arriba, en vista cenital. El atlas usa tierra color vino `#681B20`, agua gris azulada `#485D5B` y sombra oscura más allá de la frontera `#181509`. Campos de altura con semilla proyectan crestas pálidas sobre los Alpes. Rompe las aguadas con fibras cortas de papel y manchitas oscuras sueltas. La viñeta negra es parte del lente. El relieve, la tinta y las islas se mueven con el terreno.

Pon un busto color marfil sobre un dado de cinco lados y encima de sus hombros una placa esmaltada angosta con el nombre. Usa dorado cálido para los nombres de lugares, en Palatino o una serif clásica de respaldo, con un contorno oscuro para las letras sobre rojo. Guarda la tira de pergamino rasgado solo para el año. El nombre de la batalla aparece únicamente en el corte más cercano.

## Cómo adaptar la demo

- Edita `shots` en [la escena](demo/index.html). Cada arreglo de cámara guarda la posición inicial y final en el atlas y el zoom como `[x0, y0, z0, x1, y1, z1]`. Elige un punto de enfoque distinto para vertical.
- Cambia juntos la costa, el río, los puntos de las ciudades y las rutas de las formaciones. Las formaciones se escalan con el mapa. Los dados de los comandantes y las etiquetas de las ciudades compensan el zoom para que el texto se siga leyendo.
- En horizontal, los comandantes quedan a los lados del río. En vertical, van arriba y abajo de la acción. Elige las ciudades que se vean durante todo el movimiento y revisa que el dado detrás de cada nombre quepa completo.
- Usa el import map local para el muestreo de curvas de Three.js. El atlas fijo y las placas grabadas se construyen una sola vez. Cada salto en la línea de tiempo reconstruye las capas en movimiento a partir del tiempo del escenario, a 30 fps. El escenario entrega la pista `docu_drone` y los efectos de sonido con sus tiempos al proceso de audio.

[Demo horizontal](demo/index.html?aspect=16x9&hud=0) · [Demo vertical](demo/index.html?aspect=9x16&hud=0)
