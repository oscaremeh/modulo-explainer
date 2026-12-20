# 109 · Crecimiento de líneas de metro

**De 1900 a 2026: cómo una red de trenes transformó una megaciudad** sigue al ficticio Bay City Metro. La costa, las fechas de apertura y las distancias ilustran una historia posible de la red.

## El mapa

Deja la cámara arriba, viendo hacia abajo. Dale a cada distrito su propia orientación de calles y su propio tamaño de manzana. Las avenidas blancas, los patios gris claro, los parques en tonos apagados y el agua azul hacen que las rutas de colores intensos se sigan con facilidad. Los muelles, los puentes y las dos pistas del aeropuerto ayudan a reconocer los mismos lugares conforme el mapa se hace más pequeño.

Usa paradas blancas pequeñas con borde del color de la línea. Cuando pasa una segunda línea, la parada se vuelve un anillo negro más grande y manda dos pulsos a través del cruce. Guarda la letra negra más gruesa para el año. Pon el nombre de la ciudad, la escala del calendario y los totales acumulados directamente sobre la bahía.

## La toma de 24 segundos

| Tiempo | Qué cambia |
| --- | --- |
| 0–4.6 s | Empieza con 12 estaciones en servicio. La línea azul cruza la roja en Central. |
| 4.6–9 s | Sigue el túnel rojo hasta Eastport mientras el circuito dorado se cierra en la orilla oeste. |
| 9–13.6 s | La línea violeta conecta la orilla este. La última etiqueta de estación se desvanece mientras el mapa se abre. |
| 13.6–18 s | La rosa cruza el circuito interior y la naranja va hacia el aeropuerto. |
| 18–24 s | Los ramales exteriores terminan a los 22.6 s. Sostén 2026 con 10 líneas, 298 estaciones y 367.7 km. |

## Cómo adaptar la demo

- Edita `SECTIONS` en el HTML. Cada fila da el color de la línea, el inicio y el final en segundos, y luego los puntos de control. Repite una coordenada para crear una parada compartida. Varias secciones del mismo color pueden crecer en direcciones opuestas.
- Las splines de Three.js dan el recorrido medido tanto para la punta que avanza como para el total de distancia. `KM_PER_UNIT` define la escala del mapa. Un transbordo cuenta una sola vez en el total de estaciones.
- En horizontal, el año va abajo a la izquierda. En vertical, el mapa gira en el sentido de las manecillas del reloj y el año va arriba a la izquierda. Los nombres de las estaciones tienen su propio desplazamiento en pantalla para cada vista.
- Usa la música `editorial_pulse` a 30 fps. Pon pocos clics al inicio y deja que la campanita final marque la red terminada.
