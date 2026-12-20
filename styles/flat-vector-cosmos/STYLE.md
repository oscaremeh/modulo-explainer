# Cosmos vectorial audaz de caricatura científica

**Un arcoíris en un cristal** sigue a una piloto y a un robot mientras sacan un cristal de entre la espuma del mar, lo ponen a prueba y ven cómo la luz blanca se separa en colores. La demo dura 24 segundos a 30 fps. Sus cinco tomas comparten un mismo ancla visual: un prisma lila con un destello blanco en la punta de arriba.

La puesta en escena combina la línea del agua, la luz de la pantalla y el cuarto de máquinas verde oscuro. Abajo van las caras a tamaño fijo, la mano entre ellas y el cielo marmoleado.

## Color y luz

| Pintura | Dónde usarla |
| --- | --- |
| Cielo `#78EBF9` · agua `#56FFE8` · espuma `#F2FFFA` | Separa el cielo y el mar con un horizonte delgado en turquesa oscuro. Trazos largos y blancos pasan rápido en primer plano. |
| Casco `#12547A` · sello del visor `#304B65` | Pon junto a cada objeto claro un vecino oscuro. Haz el borde más grueso debajo de la lancha y dentro del casco. |
| Laboratorio `#153E32` · violeta de pantalla `#3D1662` · magenta `#ED278F` | Deja oscuras las esquinas. Junta la luz verde sobre el escritorio y deja que la pantalla magenta recorte la silueta del ala. |
| Traje `#58A697` · menta `#A5D6BE` · limón `#F8FD55` | Repite la menta en las hombreras y el casco. El amarillo calienta la cara desde abajo. |
| Coral `#FF5770` · dorado `#FFD349` | Lleva la bufanda de la piloto y el caparazón dorado del robot a las franjas del planeta final. |
| Índigo `#364085` · lavanda `#C692C6` · durazno `#FFBC84` | Mezcla estos tonos en el cielo lejano. Conserva siluetas nítidas delante de él. |

Usa formas Bézier amplias y redondeadas para caras, alas y armaduras. Solo el prisma lleva facetas con ángulos. Reserva la luz radial suave para el sol, el cristal, la pantalla y el color reflejado. Deja que las formas más oscuras toquen los rellenos brillantes sin un contorno negro parejo. Llena cada cuadro nativo de orilla a orilla.

## Plan de tomas

| Tiempo | Acción y cámara | Revisión visual |
| --- | --- | --- |
| 0–4.5 s | La cámara va junto a una lancha. El robot levanta el cristal mientras la piloto se asoma. Acelera hacia el destello. | La estela se mueve más rápido que los bancos de nubes. Las dos manos quedan debajo de la piedra. |
| 4.5–9 s | Corta a un laboratorio iluminado por una lámpara. Un pájaro teclea. El rayo pega en el prisma virtual y el lente se mete en la pantalla. | El ala llega a la tecla antes de que aparezca el espectro. Deja los objetos del escritorio debajo de la pantalla. |
| 9–13 s | Corta a un acercamiento de la piloto. Sigue sus ojos mientras un reflejo verde barre el visor y pasa la barbilla. | Los ojos se mueven antes que la cabeza. Mantén visible la cara a través del reflejo. |
| 13–18.5 s | Acércate mientras el guante levanta y gira el cristal. Aléjate poco a poco para mostrar los colores que se extienden hacia el robot. | El blanco entra por la izquierda. El rojo sale arriba del violeta. Los ojos del robot se vuelven ámbar. |
| 18.5–24 s | Invierte a los personajes y aléjate del cristal. Un mundo con anillos sube sobre el rayo en un cielo de remolinos. | Deja que los dos personajes miren hacia arriba la misma muestra. Mantén la vista abierta hasta el último cuadro. |

El rayo es un diagrama cualitativo. Siete franjas pegadas hacen que el orden se lea aunque se vea pequeño. Sus ángulos y anchos están exagerados. El cielo final es una visión imaginaria del espectro.

## Encuadre nativo y letras

- **1920 × 1080** mantiene el texto dentro de x 96–1824 y y 72–988. Sigue la lancha completa, encuadra al pájaro a la izquierda de la laptop y luego enmarca el cristal entre dos caras grandes. Las dos etiquetas usan el espacio libre de arriba a la derecha.
- **1080 × 1920** mantiene el texto dentro de x 72–1008 y y 140–1700. Sube el horizonte respecto a la cubierta, pon el mouse y los diagramas debajo de las teclas, escalona las caras y baja la mano. Apila en vertical el planeta, el prisma y la tripulación. Centra las etiquetas arriba de la acción.
- Casi no hay texto en pantalla. Usa solo **White light** (luz blanca) y **Dispersion** (dispersión). Cada una sube a su lugar y desaparece antes del siguiente corte. Usa una sans geométrica de peso 800 con `st.drawText` y un ancho medido con `st.safe`. Deja las letras fuera de las transformaciones de cámara.

## Reproducción y revisión

`ExplainerStage` elige la toma según el tiempo absoluto. `st.isPortrait` controla el acomodo en cada salto de tiempo. Arma la tabla de espuma una sola vez a partir de una semilla fija y genera el marmoleado una sola vez a partir de un campo de color continuo. Todas las poses, las posiciones de luz y los movimientos de cámara salen del segundo que se pide. El `Vector2` local de Three.js da las normales del rayo. Canvas 2D dibuja la ilustración.

Usa `editorial_pulse` debajo de la campanita al levantar el cristal, el tecleo y la revelación final. La narración, las marcas de subtítulos y los efectos de sonido viven en los metadatos del escenario. La demo deja la ilustración libre de subtítulos quemados.

Para los seis cuadros fijos del anfitrión, toma muestras en **2.0, 6.7, 10.25, 14.25, 16.9 y 22.0 segundos**. Los dos acercamientos del cristal muestran el cambio de un solo rayo al espectro. Revisa los cuadros más cercanos a cada lado de cada corte seco y comprueba las dos etiquetas con las fuentes del anfitrión.
