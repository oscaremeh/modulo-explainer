# 70 · Mapa en timelapse de conquista de mercado

**Cómo un almacén podría ganar el 74% de los paquetes de EE. UU.** sigue a Parcel West, una paquetería ficticia. Seis tomas de cuatro segundos cubren de 2012 a 2026. La demo dura 24 segundos a 30 fps, con la música de fondo `docu_drone`.

## Dirección visual

La composición combina un titular blanco sobre negro con una segunda línea negra sobre naranja. Una lupa blanca conecta un solo punto del mapa en relieve con la maquinaria que hay detrás. Aquí la marca de la esquina es un paquete, el agua es verde azulado, y dentro de la lupa aparecen una locomotora y una grúa de transferencia. Los territorios se rellenan por etapas.

## Lista de tomas

| Tiempo | Nuevo almacén | Cámara y acción |
| --- | --- | --- |
| 0–4 s | Portland · 2012 | Un tren sale del patio mientras se encienden los primeros puntos de servicio en la costa del Pacífico. |
| 4–8 s | Denver · 2016 | Una vista oblicua muestra la primera ruta que cruza las Rocallosas. |
| 8–12 s | Dallas · 2019 | La cámara gira hacia el sur mientras el ramal de Denver llega a Texas. |
| 12–16 s | Chicago · 2022 | Dos arcos se juntan. La grúa levanta un contenedor, cruza las vías y lo baja sobre el segundo chasís. |
| 16–20 s | Atlanta · 2024 | Dallas y Chicago alimentan el cruce del sureste. |
| 20–24 s | Newark · 2026 | La cámara se aleja y muestra seis almacenes y ocho conexiones. En vertical, el tren vuelve a aparecer debajo del mapa. |

## Qué mide el mapa

El año y la participación se interpolan entre los hitos ficticios de `hubs`. El 74% final se refiere al volumen de paquetes. El naranja muestra un radio de servicio ilustrativo, los puntos amarillos marcan destinos locales y los anillos blancos grandes señalan los almacenes. Ni la superficie de tierra ni el número de puntos definen la participación. La costa, las fronteras, los ríos y las cordilleras están dibujados para este esquema. Usa datos verificados antes de adaptarlo a una historia real.

## Cómo adaptar la demo

- Edita `hubs` y `links` al mismo tiempo. Cada conexión usa los índices de dos almacenes y se dibuja cuando abre el más reciente. Mantén la participación final y el año del titular de acuerdo con el escenario.
- Ajusta los dos juegos de coordenadas de `mapView` cuando muevas un almacén. El punto de anclaje del destino es una fracción del cuadro. La escala, el rumbo y la inclinación lo siguen. El corte vertical pone las etiquetas debajo de las rutas que llegan y deja espacio bajo el mapa para el patio.
- `bakeAtlas` construye el relieve una sola vez, con elevación generada por semilla y luz desde el noroeste. `rig` proyecta el mapa, las rutas elevadas y la geometría sólida del patio con las matrices de una cámara ortográfica de Three.js. Canvas dibuja las caras proyectadas, las sombras y el texto. Todo es local y cada elemento que se mueve usa el tiempo del escenario.
- Usa `st.drawText` a través de `type` para todo el texto visible. Prueba los dos tamaños nativos, incluido el instante antes y después de cada corte. La narración opcional está en los metadatos del escenario. El titular, el año en movimiento, la participación y los nombres de las ciudades cuentan la historia en pantalla.
