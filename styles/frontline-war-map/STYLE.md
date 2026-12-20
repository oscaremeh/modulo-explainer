# Mapa animado de frentes de guerra · Mapa dinámico de frentes y avance de unidades

Un saliente rojo avanza hacia el oeste sobre un atlas impreso. Al llegar a la escala de los ríos, los símbolos de tinta se vuelven fichas en relieve. Al regresar al atlas, el frente original se sigue viendo detrás del avance.

La demo sigue una versión simplificada de la secuencia de junio–julio de 1944 en Bielorrusia. Usa un mapa y una animación originales. Las posiciones del frente, la bolsa, los identificadores de unidades y las flechas solo ilustran el diseño de movimiento. No sirven para medir posiciones históricas, tamaño de fuerzas ni bajas.

## Mapa y texto

| Capa | Tratamiento |
| --- | --- |
| Teatro de operaciones | Gris oliva `#736E5B` y siena tostada `#B56548` sobre agua pálida `#E9EDED`. Deja visibles la silueta de la costa, los caminos y los ríos. |
| Mapa regional | Gris cálido bajo una capa bermellón `#D3675E`. Cambia el campo del oeste a azul pizarra `#557093` para la bolsa de Minsk. Dibuja una línea oscura y un trazo rojo más fino en la orilla que comparten. |
| Mesa | Papel durazno `#E8B598` y gris `#C5B8B0`, con ríos apagados. Usa caras rojo óxido, orillas rojo profundo, fichas azules, sombras cortas y números dorados. |
| Fecha | Arriba a la izquierda, en serif amarilla gruesa sobre el mapa amplio. Usa Courier amarillo pálido con contorno para la semana y la fecha del día. Deja las dos fijas en la pantalla. La semana 1 empieza el 22 de junio. |
| Lugares | Nombres de ciudades en serif, pines pequeños de doble anillo y un nombre principal más grande en sans serif crema con contorno vino. Quita los nombres secundarios cuando se acabe el espacio. |
| Movimiento | Haz crecer las flechas rojas sobre una trayectoria curva. Mantén la punta alineada con su tangente y dibuja la línea inicial punteada. Conserva las mismas coordenadas del mapa entre cortes. |

## 24 segundos a 30 fps

| Tiempo | Cámara y acción |
| --- | --- |
| 0–4.6 s | La cámara avanza desde el Báltico y el mar Negro hasta el centro del frente. Tres flechas se extienden una tras otra. |
| 4.6–9.4 s | Corte a Orsha. Los símbolos de formaciones cruzadas siguen el contorno irregular mientras se ensancha la franja recién ocupada. |
| 9.4–14 s | Corte hacia la región del Berézina. Una cámara ortográfica gira y baja sobre las fichas que avanzan. |
| 14–19.6 s | Regreso a vista aérea sobre Minsk. Una bolsa azul aislada se encoge mientras la cámara se mueve hacia Vilna. |
| 19.6–24 s | La cámara se aleja siguiendo la ruta del avance. Compara el frente rojo con la línea punteada original del 13 de julio. |

Usa la base musical `docu_drone`. Deja espacio alrededor del contador de días. El mapa va de orilla a orilla, sin cortinillas de título, paneles decorativos ni barra de progreso.

## Reutilización y verificación

- Edita `rows` y `days` juntos. Cada fila empieza con una coordenada de norte a sur, seguida de una coordenada este por cada fecha clave. La misma función da el límite del frente y la posición de las unidades de al lado. Ajusta `routes` para que coincida con el nuevo movimiento.
- `atlasPaths()` contiene versiones simplificadas de vectores cartográficos físicos y culturales de dominio público. Las unidades del mapa usan `x = 60 × (longitude − 28)` y `y = 100 × (54 − latitude)`. Los caminos dan contexto cartográfico moderno. Las marcas de poblados pequeños, las curvas de nivel y el sombreado del relieve se generan por código. Una cronología general de la campaña guía los cambios principales.
- En `atlasShot`, cada clave de cámara guarda dos coordenadas del centro y escalas separadas para horizontal y vertical. En vertical, la cámara sigue el frente de norte a sur. La mesa usa su propio espaciado de fichas y su propia proyección en vertical. Pon todo el texto con `st.drawText` dentro de `st.safe`.
- En modo de captura, salta directo a un tiempo con `window.seekTo(t)`. Revisa el primer cuadro, los cuatro cortes y la pausa final en los dos formatos. Confirma que la fecha pase del 30 de junio al 1 de julio, que los cuatro números se queden sobre sus fichas y que, al volver al mismo tiempo, salga la misma imagen.
