# Siete segundos en el Cuarto B (versión del director)

Una reconstrucción ficticia de una caminata de 6.60 m por el pasillo de una bóveda. El primer paso, el momento en que se corta un rayo rojo y la última huella le dan a quien ve tres momentos para comparar. El plano final muestra la ruta vista desde arriba.

**24 segundos · 30 fps · 720 cuadros · `docu_drone`**

| Tiempo del video | Cámara | Acción |
| --- | --- | --- |
| 0–6 s | Órbita y luego acercamiento hacia la rueda | La lámpara ilumina el libro de registro. Las tres tarjetas de evidencia se doblan y se van mientras se desvanece el título. |
| 6–11.5 s | Sigue la rueda y luego retrocede a través de la puerta | La puerta se abre hacia adentro y deja ver la figura contra una pared esmerilada. La pared cercana baja de 9.93 a 11.06 s cuando empieza la caminata. |
| 11.5–17.5 s | Avanza junto a la figura | El lente queda más cerca a los 14 s, cuando un reflejo rojo brilla sobre la pierna de adelante. La cámara se aleja suave cuando la figura frena. |
| 17.5–24 s | Sube hasta un plano con medidas | Regresan las tarjetas. El arco de la puerta y las marcas de medición aparecen alrededor de las huellas. El último cuadro se queda con el hallazgo de los siete segundos y el conteo de cuadros. |

## Tiempo y distancia

El reloj de arriba muestra el tiempo ficticio de la escena en horas, minutos, segundos y cuadros. La regla de abajo sigue el centro de la figura. Sus 44 divisiones miden 15 cm cada una. A la mitad del recorrido, el pie de adelante llega al rayo 30 cm antes que el cuerpo.

| Evento | Cuadro del video, desde cero | Tiempo de la escena | Distancia |
| --- | --- | --- | --- |
| Primer paso | 315 | 02:18:00:00 | 0.00 m |
| Corte del rayo | 420 | 02:18:03:15 | 3.30 m |
| Postura final | 525 | 02:18:07:00 | 6.60 m |

## Dirección de arte y reutilización

- Mantén una base fría de acero y concreto. Guarda el ámbar para el escritorio, el cian para el barrido de la cámara de seguridad y el rojo para el cruce. Una sola luz principal que proyecta sombras define los bordes del corte.
- Arma los detalles repetidos con `part` antes de `assemble()`. Las instancias comparten geometría y acabado dentro de cada objeto padre que se mueve. Deja la bisagra, la rueda y los cerrojos deslizantes en pivotes separados.
- La caminata usa doce apoyos de pie e IK de pierna de dos segmentos. Si cambias `X0`, `X1`, `Z` y las constantes de tiempo, cambia también las marcas del piso, los avisos de eventos y los subtítulos. Deja las suelas impresas y los pies sobre las mismas coordenadas de apoyo.
- `wide` acomoda el corte proyectado dentro del área reservada para el modelo. El formato vertical gira hacia el lado largo y apila el título arriba del cuarto. El plano se proyecta con la misma cámara. Si mueves paredes, actualiza al mismo tiempo sus bordes de corte y `bounds`.
- `blendShot` suaviza la cámara entre composiciones en 4.07–6.49 s, 10.48–12.55 s y 17.5–22.58 s. Interpola la distancia de forma logarítmica para que el acercamiento final sea suave. Conserva esas superposiciones entre los cambios de capítulo.
- Deja las tarjetas en las vistas abiertas y la franja de subtítulos lejos del rayo. En vertical, deja una fila aparte debajo del subtítulo para la regla de distancia. El cronómetro final va al lado del cuarto en horizontal y arriba de él en vertical.
- Toda la geometría, los mapas, las partículas y los volúmenes de luz son locales. Salta directo a un momento con `window.seekTo(t)`. Usa `?capture=1&aspect=9:16` para el cuadro vertical o `?nocap=1` para ocultar los subtítulos de la narración.

[Demo](demo/index.html) · [Metadatos del estilo](style.json)
