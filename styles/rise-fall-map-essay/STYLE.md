# Personajes y mapas planos de historia con trazo grueso / Relatos históricos con personajes y territorios en estilo plano

La compra de Alaska sigue una sola figura. Primero aparece en una hoja de papel entre dos enviados. Al final llena el cuadro, cambia de color y recibe una bandera nueva. Si cambias el tema, mantén el papel y el territorio ligados al mismo contorno.

## Cómo dibujar a los personajes

Dibuja a los personajes de frente al público. Empieza con botas cortas, una sola silueta continua de abrigo y una cara ancha. Usa un contorno redondeado casi negro (`#181419`), un solo tono de piel durazno y dos ojos ovalados con brillitos diminutos. El ala de piel, la barba y la doble fila de botones identifican al enviado ruso. El estadounidense trae sombrero de copa y moño rojo. Primero se mueven los ojos; luego se inclina la cabeza o se balancea un brazo desde el hombro. Los pies no se mueven.

Las seis imágenes fijas incluidas proponen un fondo distinto para cada idea. Usa una orilla oscura y suave en el plano de dos personas en rosa (`#F57783`) y en el campo verde del dinero (`#067447`). Deja planas las caras y la ropa. Para el puerto, arma los muros, techos, abetos y el muelle con planos sólidos sobre azul medianoche (`#010026`). La división en diagonal usa menta, verde y ámbar. Deja el rojo solo para interrupciones pequeñas, como el sello de lacre y los signos de interrogación.

## El corte de 24 segundos

| Segundos | Acción | Cámara y composición |
| --- | --- | --- |
| 0–4.4 | Los enviados voltean hacia una escritura con el contorno de Alaska. | La cámara se aleja para hacerle espacio al papel. Se acerca cuando cae el sello. |
| 4.4–9 | Una goleta llega al puesto comercial mientras sube la bandera de la compañía. | Corte a una vista alta y paralela. Se abre para mostrar el muelle. |
| 9–13.4 | El comprador levanta la mano. Aparecen preguntas rojas entre billetes dorados. | Corte a un solo personaje y acercamiento a su reacción. |
| 13.4–18.4 | El sello cae sobre el acuerdo. El precio aparece un tiempo después. | Un campo verde en diagonal separa a los dos enviados. Acercamiento rápido y breve en el impacto. |
| 18.4–24 | Cae el año, cambia la bandera y el dorado llena Alaska. | La cámara se aleja cruzando el estrecho de Bering. El año se queda fijo mientras el mapa se mueve. |

Usa cortes directos. Las imágenes fijas dan el vocabulario visual. Los tiempos y los números gruesos con contorno son decisiones de esta demo. Solo el precio, el año y el nombre del lugar necesitan texto en pantalla. Ponlos con `st.drawText` dentro de `st.safe`. La lista de eventos une el papel, las preguntas, el sello y la entrega con efectos cortos sobre `docu_drone`.

## Diseños nativos y reproducción

En 1920×1080, el papel cabe entre los personajes. En 1080×1920, baja debajo de ellos. El puerto vertical usa una proyección más inclinada y montañas de fondo. Apila los tres campos de la negociación uno encima del otro y deja espacio debajo de las Aleutianas para la goleta que se va. Vuelve a calcular el diseño cada vez que saltes a un tiempo, para que cambiar de formato nunca dependa del cuadro anterior.

El escenario corre a 30 fps. Todas las poses, el ondear de las banderas, los movimientos de cámara y la ruta de navegación con curva Bézier en Three.js dependen del tiempo que se pide. El import map local trae Three.js. Todas las ilustraciones y la geometría vienen incluidas en el archivo. Imágenes fijas útiles para revisar: 0.4, 2.9, 6.8, 12.4, 16.1 y 23.5 segundos.

## Alcance histórico

El acuerdo fue de $7.2 millones en 1867 y el pago se hizo en 1868. El precio que sale en el video se refiere al acuerdo. Los enviados y el puesto comercial son ilustraciones de ficción. Las banderas y la frontera resumen un cambio de administración.

El mapa usa datos cartográficos de dominio público de tierra y líneas fronterizas a escala 1:50m, simplificados, en una proyección cónica equidistante centrada en 153° W y tangente en 63° N. La frontera oriental moderna es una aproximación visual para esta escena histórica.
