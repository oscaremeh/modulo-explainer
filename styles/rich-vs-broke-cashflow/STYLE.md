# 63 · La fuga del sueldo contra el volante de activos

**Dos caminos para un mismo sueldo** dura 24 segundos a 30 fps. La composición inicial pone a dos personajes espalda con espalda frente a dos horizontes. Las tomas que siguen los usan para explicar un crédito de auto, un posible dividendo y la reinversión.

## Dirección de arte

Deja al personaje de traje mirando a la izquierda, frente a rascacielos violeta. Sus lentes blancos, su barba oscura y su corbata amarilla deben reconocerse aun en tamaño miniatura. El otro personaje mira a la derecha, frente a un horizonte de ciudad color rosa. Su gorro tejido rojo, las cejas bajas, la taza y la mano abierta definen la pose. Una franja delgada color crema separa los dos horizontes detrás de sus hombros.

Usa una banda color ciruela a todo lo ancho, mayúsculas doradas y gruesas para la primera frase y mayúsculas blancas y finas para la segunda. Los dos pesos usan los mismos contornos geométricos. Deja ver la ciudad por los espacios abiertos entre los objetos. Mantén iguales los símbolos de dinero en todos los cortes. Flechas verdes giran alrededor de la fábrica, mientras una vía roja se lleva el dinero.

## Mapa de tomas

| Segundos | Titular | Acción |
| --- | --- | --- |
| 0–4 | Rich Habits / Poor Habits | Acércate a los dos perfiles mientras los edificios cercanos se deslizan frente a los techos lejanos. |
| 4–7.5 | Un sueldo / Dos caminos | Un sobre de pago abierto alimenta la rueda de la izquierda y el auto de la derecha. |
| 7.5–11.5 | Crédito de auto / Sale dinero | Corta al horizonte rosa. Las monedas bajan por la vía hasta el auto. |
| 11.5–16 | Acciones / Entra dinero | Corta al horizonte violeta. La fábrica se queda de pie mientras gira la rueda y las monedas regresan hacia el accionista. |
| 16–20 | Dividendos / Reinvertidos | Acércate a los dos sentidos del recorrido entre el sobre y la fábrica. |
| 20–24 | Activos / Pasivos | Regresa a la ciudad dividida. Compara las monedas que circulan con el pago que sale del cuadro. |

El crédito es el pasivo. Los dividendos no están garantizados y el ciclo ilustra la decisión de reinvertirlos. Las monedas en movimiento muestran la dirección, sin indicar una tasa de rendimiento.

## Notas de producción

- Edita `shots` para cambiar los tiempos de corte, las frases del título y las frases de narración. La narración y los subtítulos son metadatos del escenario. El titular lleva el texto en pantalla. La música de fondo es `docu_drone`.
- La ilustración usa una cuadrícula horizontal de 480 unidades. En 1920 × 1080 el título comparte una misma línea base y los objetos se reparten por el cuadro. En 1080 × 1920 las frases se apilan, los retratos se acercan y el ciclo de reinversión corre en vertical.
- `headline` ajusta las mayúsculas con contorno al área segura del escenario. Amplía `letters` cuando agregues una letra nueva. Deja registrados los límites en `st.frameTexts` para los dos grupos del título.
- `relief` proyecta sólidos de poco relieve en el canvas con una cámara en perspectiva de Three.js. `rail` toma muestras de una curva cúbica tanto para su tinta como para la posición de las monedas. Mantén el centro de la rueda, el giro de las flechas y las monedas que orbitan en la misma fase.
- Calcula las poses, los desplazamientos de cámara y los barridos de brillo directamente en el tiempo pedido. La ciudad usa semillas fijas y la textura de papel se queda quieta durante los movimientos de cámara.
