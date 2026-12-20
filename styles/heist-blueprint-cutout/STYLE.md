# Storyboard de un robo en papel recortado

Storyboard de un caso en caricatura de papel · [El zorro desaparecido](demo/index.html)

Un guardia del teatro encuentra una campanita colgando de un cordón rojo trenzado que se rompió. Tres minutos separan una foto de una máscara de zorro en exhibición de otra donde la trae puesta un actor. El actor se levanta la máscara y se delata.

Es un caso de ficción. La historia, el diseño de la máscara, la duración de los cortes y las horas impresas son originales de esta demo.

## Cómo dibujar la escena

- Arma la cara alrededor de una frente ancha, cachetes redondos y una barbilla corta. Afila las cejas y los párpados de arriba hasta que terminen en punta. Deja los iris pequeños, recórtalos dentro de lo blanco del ojo y haz que la mirada llegue antes de que cambie la boca.
- Respeta las distintas fuentes de luz de cada cuarto. Usa piel ámbar `#EEB474` sobre un uniforme verde olivo `#38452B` en el cuarto del guardia. En la puerta, enfría la piel a `#CECCDA` y pon el abrigo color ciruela `#4E2B4B` contra azul `#476C96` y tinta profunda `#030109`.
- En la última toma, haz que la máscara marfil `#FAF3ED` y el listón rojo `#B53031` resalten contra un vino casi negro `#10070A`. Dibuja una sola sombra dura debajo del pelo y la quijada. Deja las sombras suaves solo para el papel, los alfileres y la máscara levantada.
- Mantén fijo el grano del papel. Usa un oscurecimiento suave en las orillas, con la zona más clara alrededor de los ojos o de la pista. No pongas texto en los retratos. El único texto en la imagen es la hora en monoespaciada gruesa, en el margen de abajo de las dos fotos.

## Hoja de cortes

La demo dura 720 cuadros a 30 fps. Cada corte empieza en el primer cuadro indicado.

| Cuadros | Segundos | Cámara y acción |
| --- | --- | --- |
| 0–134 | 0–4.5 | La cámara se acerca mientras el guardia levanta la campanita. Primero abre los ojos y luego se le cae la quijada. |
| 135–269 | 4.5–9 | Corte a una puerta fría. La compañía da un paso al frente y el protagonista mira de reojo. |
| 270–410 | 9–13.7 | La cámara sigue una línea de lápiz rojo por el teatro. El zorro vuelve a aparecer en la puerta del fondo. |
| 411–554 | 13.7–18.5 | La cámara se aleja de la primera foto. Cae la segunda y luego se encierra en un círculo la máscara junto a la cara del actor. |
| 555–719 | 18.5–24 | La máscara pintada empata con un acercamiento. Se levanta hasta la sien, deja ver los ojos y la cámara se queda en la sonrisa. |

Usa la base musical `docu_drone`. Los eventos del escenario marcan la campanita, la reacción, el papel, el lápiz, el obturador y el levantamiento final de la máscara. Deja la última campanada lo bastante bajita para que quede espacio para la pausa.

## Diseño y reutilización

En 1920 × 1080, los testigos quedan a los lados del protagonista y las fotos van una junto a la otra. En 1080 × 1920, los testigos se paran más arriba en la puerta, el plano gira un cuarto de vuelta con los símbolos de máscara derechos y las fotos se apilan dentro de la altura segura. Registra las dos horas con `st.drawText` para que los límites reportados incluyan la cámara y la rotación de las fotos.

Para un caso distinto, reemplaza `fox()` una sola vez y cambiarás la pista que se repite. Deja su centro cerca del origen y su silueta dentro de unas 390 × 380 unidades de dibujo. Si cambias la arquitectura, actualiza al mismo tiempo las aberturas de los muros en `theatre()` y los puntos de paso en `trail()`. La ruta avanza según la distancia, así que un pasillo corto toma menos tiempo que uno largo.

[Metadatos del estilo](style.json) · [Horizontal](demo/index.html?aspect=16%3A9) · [Vertical](demo/index.html?aspect=9%3A16)

