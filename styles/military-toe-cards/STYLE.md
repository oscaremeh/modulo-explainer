# 115 · Tarjetas militares de organización y equipo (TO&E)

**¿Por qué agregar un tercer camión?** Un pelotón médico ficticio tiene tres equipos de cuatro personas y dos ambulancias de campo. El equipo Charlie tiene un lugar vacío para vehículo. Al llenarlo, cada equipo tiene su camión y la lista de personal se queda en doce.

**La idea en corto:** el árbol de organización marca el lugar vacío del equipo Charlie, una sola tarjeta muestra cómo se agrega el vehículo y al final unos íconos a la misma escala comparan el antes y el después. Las cantidades de personas y vehículos son solo de ejemplo.

## Lenguaje visual

La portada sigue esta composición: pon una pregunta corta en negro en el lado izquierdo, que es el más claro, con una luz ámbar por detrás y una sombra verde profunda detrás del sujeto. Dibuja una línea blanca, como hecha a mano, hacia el objeto. El parche médico en forma de rombo y la insignia con alas se repiten en todas las tarjetas.

| Tinta | Uso |
| --- | --- |
| `#101913` y `#0B3531` | Letras negras, contornos, mapa oscuro y encabezados de tarjetas inactivas |
| `#F8EBC7` | Papel cálido, encabezados de la tabla y conectores del árbol |
| `#697345` | Carrocería verde olivo, cascos y uniformes del personal |
| `#F6A435` | Rama activa, cambio en el inventario y nuevo conteo |
| `#C33922` | Marcas médicas y etiqueta del vehículo que falta |

Usa mayúsculas gruesas para la pregunta y los nombres de las unidades, letra angosta en negritas para los conteos y una letra manuscrita para las dos notas a mano. Deja las tarjetas con esquinas rectas y hojas de respaldo desfasadas. El lugar punteado siempre ocupa la misma posición que el vehículo que lo llena.

## Secuencia de 24 segundos

| Tiempo | Acción | Qué conservar |
| --- | --- | --- |
| 0–5 s | La cámara se acerca a una ambulancia de campo. La flecha se dibuja arriba de la cabina. | Deja las tres líneas de la pregunta lejos del parabrisas. |
| 5–11 s | El pelotón se divide en Alpha, Bravo y Charlie. El foco recorre la lista de personal. | Cuatro retratos por equipo. Solo Charlie tiene un lugar vacío. |
| 11–17 s | La tarjeta de Charlie cae sobre el mapa. Un camión llena el lugar y aparece la etiqueta +1. | Deja al personal en su lugar mientras cambia el número de vehículos. |
| 17–24 s | Los camiones se estampan en dos filas alineadas y se dibuja el subrayado debajo del número de personal, que no cambia. | Un segmento de barra por vehículo. Deja vacía la tercera posición en la primera fila. |

La exportación usa `docu_drone`. Los eventos del escenario marcan vueltas de papel en los cortes, sellos cortos cuando algo llega y clics cuando cambia la unidad resaltada.

## Diseño e implementación

- **1920 × 1080** — Deja la pregunta a la izquierda de la cabina. Pon una rama horizontal encima de tres tarjetas altas. En la tarjeta agrandada de Charlie, pon al personal y al vehículo lado a lado.
- **1080 × 1920** — Sube la pregunta encima del vehículo. Baja el árbol por el margen izquierdo de tres tarjetas anchas. En la tarjeta agrandada, apila al personal encima del camión. Pon los dos encabezados de comparación arriba de sus filas.
- `ExplainerStage` controla el tiempo, los límites seguros y el registro del texto. Three.js proyecta los ejes locales de cada tarjeta con una cámara ortográfica. Canvas dibuja la hoja proyectada y su contenido con la misma transformación.
- `paintTruck` crea el sprite del vehículo y lo guarda en caché. `medic` dibuja un retrato del personal. El grano del papel con semilla, la luz y el terreno no cambian al saltar en el tiempo. Todos los resortes, cambios de foco y apariciones de líneas usan el reloj del capítulo.
- Para adaptar el ejemplo, actualiza al mismo tiempo los nombres de los equipos, los retratos, las cantidades y las filas finales. Revisa que la suma de cada equipo coincida con la unidad superior y usa la misma escala de íconos en las filas de comparación.

Para revisar, abre `/styles/military-toe-cards/demo/index.html?capture=1&aspect=16:9` o cambia a `aspect=9:16`. Salta a los segundos **2.4**, **9.65** y **21.9** en cada formato para sacar seis capturas. También puedes revisar la tarjeta agrandada en los segundos **12** y **15.3**.
