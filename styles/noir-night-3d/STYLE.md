# La segunda luz

Un helicóptero recorre un lago de montaña a las 02:17. Desde la orilla, un testigo ve cómo el agua se pone color ámbar. El contraplano revela una segunda nave. Cuando la imagen regresa al helicóptero, solo queda el reflector de búsqueda. Y se apaga.

Este es un encuentro ficticio. La dirección visual se apoya en el vuelo bajo la luna, la luz cálida sobre el testigo y el casco de metal oscuro detrás de las figuras.

## Plan de tomas

| Tiempo | Cámara y acción |
| --- | --- |
| 0–5 s | La cámara va junto al helicóptero. Mantén la nariz debajo de la luna y la línea azul de la sierra justo debajo del fuselaje. La hora aparece poco a poco sobre el lago oscuro. |
| 5–9.5 s | Corta a una toma baja y cercana. Ve de las carcasas del motor hacia el parabrisas mientras la aeronave se inclina. El reflector con soporte giratorio barre el cuadro. |
| 9.5–14 s | Mira por encima del hombro del testigo. Cambia el foco hacia el helicóptero que pasa. El testigo mira hacia arriba mientras una luz ámbar se extiende por la neblina. |
| 14–19 s | Abre el plano desde la misma orilla. Un acercamiento lento revela la parte de abajo del disco. Las costillas que giran y el borde exterior fijo se mueven a distinta velocidad frente a la cabeza que se levanta en primer plano. |
| 19–24 s | Regresa a la luz fría y aléjate. El reflector se apaga en 20.06 s. Mantén el título sobre el lago mientras el helicóptero se aleja. |

## Luz, superficie y letras

- Usa los azules nocturnos de muestra `#021627`, `#1F3A53`, `#3C5E7D` y `#82A1B9` desde la línea del agua hasta el halo de la luna. Mantén la línea de árboles cerca de `#062024`. Rompe el cielo con bancos de nubes delgados empujados por el viento.
- Guarda `#46120C`, `#CC8C48` y `#E5CF99` para el encuentro. Deja que la luz llegue al cabello, la chamarra y el agua antes de mostrar de dónde viene.
- La hora y el título usan letras claras, discretas y con mucho espacio entre ellas. Deja libres de texto las tres tomas de en medio. Todas las letras pasan por `st.drawText` dentro de `st.safe`. Usa `?nocap=1` para tener una imagen limpia.
- Mantén la cámara lo bastante cerca para ver los reflejos de la cabina y la luz de la cola. En vertical, aleja la cámara, abre el campo de visión vertical y acorta el cruce. Pon al testigo y al disco a distintas alturas en el cuadro.

## Implementación

[Demo](demo/index.html) · [Metadatos](style.json) · 24 segundos a 30 fps · `docu_drone`

Sirve la raíz del repositorio para que el *import map* encuentre el módulo local de Three.js. La demo usa un búfer de escena lineal con una textura de profundidad. La segunda pasada integra el reflector a lo largo del rayo de visión hasta la superficie más cercana. El soporte del reflector, el haz y el brillo en el agua comparten posición y dirección. Mantenlos juntos si cambias la ruta de vuelo en `compose`.

Los dos formatos usan la misma geometría con semilla y la misma línea de tiempo. Para revisar cuadros fijos, usa `?capture=1&aspect=16:9` o `?capture=1&aspect=9:16` y llama a `window.seekTo(seconds)`. Se sugieren muestras en 2.5, 7, 11, 13.6, 16.5 y 22 segundos.
