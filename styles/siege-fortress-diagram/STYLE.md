# Diagrama de fortaleza bajo asedio

[Demo de 24 segundos](demo/index.html) · [Vertical](demo/index.html?aspect=9:16) · [Metadatos](style.json)

Una figura con penacho y un gato blanco y negro están junto a un mapa de Candia. Mientras la cámara gira, los techos se levantan por encima de las calles. Un corte a través del bastión del sur deja ver la piedra y la tierra ocre. Después, el mapa cuenta los años de 1648 a 1669.

## Plan de tomas

| Segundos | Imagen | Sonido |
| --- | --- | --- |
| 0–4 | Abre con **21 YEARS / UNDER SIEGE** sobre el mar azul. Encuadra la figura contra la costa verde. | Un golpe grave y luego una vuelta de página |
| 4–9 | Sube a una vista de planta. Ubica a los venecianos y a los otomanos, y luego marca los siete bastiones uno por uno. | Trazo de pluma |
| 9–14 | Baja la cámara, gira hacia Martinengo y avanza el corte a través de su punta. Sigue el corte con la línea guía de la etiqueta. | Barrido y sello |
| 14–20 | Aléjate. Cuatro tics por segundo llenan 21 marcas de conteo mientras cambia el año. | Un tic por cada año que pasa |
| 20–24 | Cambia los estandartes de la ciudad y regresa a la ilustración inicial bajo **1669 / CANDIA FALLS**. | Golpe grave y vuelta de página |

El escenario expone los efectos de sonido con sus tiempos. El constructor del video usa el preset de música `docu_drone` de [style.json](style.json).

## Cómo dibujar la lámina

- Pon mayúsculas negras en Georgia sobre el agua azul celeste. Deja un contorno delgado color marfil y un halo blanco suave. Guarda las cintas de pergamino para los nombres y la leyenda del conteo.
- Usa los tonos más oscuros en el abrigo, los ojos, las letras y la mampostería más cercana. Deja que los techos de terracota, la piedra color arena y las banderas rojas resalten contra el suelo verde olivo. Mantén quieta la textura del papel mientras gira la costa.
- En horizontal, la figura ocupa el tercio izquierdo. En vertical, el título, el puerto y la figura se apilan uno sobre otro, con una rosa de los vientos del lado contrario al gato. En los dos formatos, `typeLayer` coloca el texto vivo a partir de `st.safe` y lo registra con `st.drawText`.
- `survey(t)` saca una base ortográfica de la cámara local de Three.js. El canvas dibuja las caras proyectadas, el grabado y las letras. `wall` y `tips` definen la planta. `sectionZ` ubica al mismo tiempo el borde de tierra, la piedra cortada y el ancla de la etiqueta. Si mueves el vértice de la punta, actualiza también los índices de los vértices vecinos en `cutStone`.
- Usa `?capture=1&aspect=16:9` o `?capture=1&aspect=9:16` en el servidor del repositorio. Los tiempos útiles para revisar son los segundos 1.5, 6.8, 12, 17.5 y 22.5. Salta directo al segundo 12 para ver el corte a toda su profundidad.

## Interpretación

El retrato, el gato, los edificios, los barcos y el terreno son dibujos procedurales originales.

Las fechas del asedio y de la toma otomana son históricas, igual que la planta triangular de las murallas venecianas, los siete bastiones y Martinengo en la punta hacia tierra adentro. El perímetro azul, las calles, el campamento, los materiales del corte y los escudos son ilustrativos. El conteo solo mide los años que pasaron.
