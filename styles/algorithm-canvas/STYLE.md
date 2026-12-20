# Ondas de algoritmos en lienzo

[Dijkstra vs. A*: cuando chocan las ondas de búsqueda](demo/index.html) · 24 segundos · 30 fps · `minimal_pad`

## Dirección de arte

Combina líneas finas de calles, marcas amarillas que brillan y letras grandes con serifa. Dibuja la ciudad en color lavanda sobre un fondo violeta con grano que se va oscureciendo hasta un gris pizarra profundo. Deja un canal oscuro entre las dos orillas. Mantén la cámara desde arriba para que los dos puentes se puedan comparar fácilmente.

## Cómo leer el mapa

- **S** marca el inicio y **G** la meta. Los números sobre las calles indican lo que cuesta recorrerlas. Muestra algunos costos durante la carrera y todos los costos de la ruta ganadora en la toma final.
- El **azul pervinca** sigue a Dijkstra. El **amarillo limón** sigue a A*. Un anillo hueco y brillante marca un nodo que está en la cola. Un punto relleno cuenta como visitado cuando sale de la cola de prioridad. Los dos contadores incluyen S y G.
- Los contornos que se mueven siguen a los nodos ya resueltos. La línea punteada hacia G representa la estimación en línea recta. Dijkstra ordena por el costo acumulado *g*. A* ordena por *g + h*, donde *h* es la distancia en línea recta en unidades del mapa dividida entre 18. Cada calle cuesta por lo menos su longitud dividida entre 18.

## Coreografía

| Segundos | Imagen |
| --- | --- |
| 0–3.7 | Una ruta dorada cruza el puente de abajo. Se divide en dos trazos y luego se recoge de vuelta hasta S. |
| 3.7–10.0 | Cada búsqueda resuelve un nodo cada cinco cuadros. Dijkstra se extiende por la orilla cercana mientras A* avanza hacia G. |
| 10.0–16.9 | A* se detiene en 39 visitas. Su ruta se ilumina mientras Dijkstra sigue hasta 80. |
| 16.9–24 | La ciudad se aleja. Los dos caminos coinciden, las calles regresan y los 12 costos aparecen uno tras otro. Los dos caminos cuestan 72. En este mapa, A* visitó 41 nodos menos. |

Usa exactamente las mismas coordenadas lógicas y los mismos pesos de las calles en los dos formatos. En horizontal, pon los mapas uno junto al otro. En vertical, apílalos y coloca cada fórmula junto a su encabezado. Usa el mismo ritmo de expansión en las dos vistas para que el público pueda comparar directamente el número de visitas. El reloj ilustra el trabajo por visita; no mide el tiempo del procesador.
