# 111 · Recorrido por arquitectura histórica · Paseo en 3D por edificios antiguos

[Foro y columnata: reconstrucción piedra por piedra](demo/index.html) dura 24 segundos a 30 fps. Cinco movimientos de cámara siguen los compases de 4.8 segundos de `docu_drone`.

## Dirección de arte

Usa una vista aérea en diagonal, un mar de techos de terracota y títulos en serif blanca con orilla oscura. Deja visibles como puntos de referencia el frontón del templo, los estandartes rojos y el patio con diseños. Un sol bajo del poniente resalta las estrías de las columnas y proyecta sombras largas sobre el empedrado. La luz más fría del cielo conserva los relieves dentro de la arcada.

El foro es un estudio original de arquitectura romana. Las medidas corresponden a este modelo. Para reconstruir un sitio real se necesitarían datos de levantamiento.

## Plan de tomas

| Segundos | Cámara y estructura |
| --- | --- |
| 0–4.8 | La cámara baja sobre las calles de tejas hacia el templo de seis columnas y el patio con incrustaciones. |
| 4.8–9.6 | La cámara recorre el pórtico de piedra caliza. Marca 4 m entre los ejes de las columnas. |
| 9.6–14.4 | Mide el claro libre de 3 m y luego pasa por debajo del arco de mármol y su bóveda de cañón con casetones. |
| 14.4–19.2 | Corte sobre el pórtico este. Diez armaduras de madera giran hasta quedar de pie, una tras otra. Marca los 8 m entre apoyos mientras vuelven las hileras de tejas. |
| 19.2–24 | La cámara se acerca a los quince escalones en el eje del templo. Quita las letras para la vista final. |

## Encuadre y reutilización

Usa las claves de cámara separadas `wide` y `tall` para que la estructura principal se vea en cada formato. Deja los encabezados y las explicaciones cortas en la zona segura de abajo. Proyecta cada marca de metro desde el modelo, para que las divisiones se vean más juntas con la distancia. Si cambias un tramo, actualiza su geometría y los extremos de la regla al mismo tiempo.

Los mapas de superficie con semilla fija, la cantería repetida por instancias y las armaduras del techo en movimiento comparten una sola escena de Three.js. El escenario da el tiempo para cada cámara, cada paso de la construcción y cada etiqueta. Todo el paisaje se genera de forma local.
