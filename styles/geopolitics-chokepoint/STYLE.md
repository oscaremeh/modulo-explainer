# 29 · Atlas de estrechos marítimos

**21 millas de ancho: el estrecho por donde pasa el 20% del petróleo del mundo** dura 24 segundos a 30 fps. La cámara sigue la misma curva de la costa desde el globo hasta dos carriles de navegación y luego se aleja para mostrar a dónde va el petróleo.

## Plan de tomas

| Tiempo | Cámara y acción | Orden de lectura |
| --- | --- | --- |
| 0–5 s | Gira el globo hacia el golfo Pérsico. Empieza a bajar en cuanto termina de dibujarse el primer subrayado. | Lee el ancho y luego sigue el alfiler rojo hasta Ormuz. |
| 5–11.5 s | Inclina la cámara sobre Musandam mientras dos filas de petroleros giran en direcciones contrarias. | Relaciona las flechas con los carriles. A los 8.45 s, la clave cambia del nombre del lugar a “2 miles per lane” (2 millas por carril). |
| 11.5–17.5 s | Pasa el tráfico a cámara lenta poco a poco y cierra el calibrador entre los barcos que pasan. | Sigue las dos etiquetas de la costa hasta la regla. La tirita de papel da el ancho mínimo de todo el estrecho. |
| 17.5–24 s | Aléjate y haz un paneo al este. Una sola ruta por el estrecho se divide en tres rutas ilustrativas hacia el oeste de la India. | Lee la parte del consumo mundial de petróleo y luego el volumen diario y el año. |

## Materiales y movimiento

La tierra es una hoja de papel ocre en relieve (`#DBC39A`). La luz lateral resalta las crestas, las costas pálidas y las fronteras entintadas. Franjas de plataforma, una dentro de otra, se desvanecen hacia un gris pizarra marino (`#0B2531`). Las líneas de latitud y longitud se hacen más finas conforme el lente se acerca al agua.

El dorado (`#FFDA36`) marca el tráfico de petróleo que sale y las pinceladas debajo de las cifras clave. El cian (`#71E9ED`) identifica el tráfico que entra y el barrido de patrulla. El bermellón (`#FF4A32`) lleva la mirada del alfiler de ubicación al paso angosto y a los anillos de retraso que se expanden. Usa papel crema (`#F4EBD4`) para el localizador, la clave de tráfico, la medida del ancho y la tirita con el año del dato.

- La misma malla de Three.js lleva el mundo y la entrada del golfo. Sus coordenadas de textura no lineales le dan más muestras a Ormuz. Los trazos SVG incluidos usan esta proyección, así que mantén su origen y escala sincronizados con `coordinates()`.
- `terrain()` suaviza el relieve y limita las pendientes fuertes cerca del agua. La línea de costa impresa conserva su detalle fino. El shader del mapa dibuja el barrido cian y el anillo rojo de medición debajo de los cascos y las estelas.
- `fly()` interpola la distancia de la cámara de forma logarítmica. `pin()` proyecta las dos costas y otros puntos geográficos. El mapa gira debajo del texto. Los bordes de papel, las líneas guía y los trazos de marcador usan pixeles lógicos del canvas.
- `sail()` calcula la posición de los 44 petroleros a partir del tiempo transcurrido y la distancia sobre una curva compartida. Si cambias la curva o el número de barcos, vuelve a revisar los espacios en la regla y la línea guía de Omán durante toda la toma de medición. La textura, las fibras del papel y los pliegues de roca usan semillas fijas.
- El import map local y los trazos dentro de `demo/index.html` hacen que la demo no dependa de nada más que del runtime del repositorio y de Three.js. No necesita servicio de mosaicos ni fuentes descargadas.

## Encuadre y sonido

**Horizontal, 1920 × 1080.** Pon el globo de la apertura a la derecha del número. Deja la tirita del ancho a la izquierda del calibrador y las cifras finales al oeste de Ormuz.

**Vertical, 1080 × 1920.** Aumenta la distancia de la cámara y el campo de visión vertical. Pon el título de apertura arriba del globo, las notas de papel arriba del punto de interés y retrasa el paneo al este hasta que la cámara se haya alejado de la entrada del golfo. Deja el área segura de abajo para los subtítulos.

Todo el texto visible pasa por `st.drawText`. Las marcas de subtítulos también dan el guion de la narración. Usa `?nocap=1` para tener un mapa limpio con las anotaciones geográficas completas. La pista `docu_drone` lleva trazos de marcador, vueltas de papel, pings de radar, un clic del calibrador y un golpe grave al alejarse la cámara.

## Datos e interpretación

- Un perfil publicado del estrecho da un ancho mínimo de 21 millas y dos millas por cada carril de navegación en un sentido. El calibrador ilustra ese ancho publicado.
- Una estimación de flujo para 2024 da un promedio de 20 millones de barriles diarios por Ormuz, más o menos el 20% del consumo mundial de líquidos de petróleo. La cifra final usa ese promedio histórico. Los anillos ilustran cómo los retrasos podrían afectar a los compradores en Asia.
- La geografía incluida usa versiones simplificadas de datos cartográficos de dominio público: tierra a 1:10 millones y fronteras terrestres a 1:50 millones. Los islotes pequeños, el relieve vertical, las franjas de profundidad, la separación entre barcos, los arcos de patrulla y las rutas de navegación son esquemáticos. Este mapa es solo para explicar.
