# 142 · Atlas político año por año / Mapa de territorios que cambia cada año

Una sola toma continua de mapa con el lenguaje de un atlas animado año por año. Los primeros califatos se extienden de Arabia a la península ibérica en 90 pasos anuales, de 632 a 721 d. C. Deja fijas la fecha y la leyenda para que se pueda seguir el borde verde que avanza.

## Dirección de arte

- **Cámara**: usa una vista ortográfica con el norte arriba y un acercamiento lento hacia el Mediterráneo. En horizontal, abre mostrando toda Eurasia. En vertical, sigue la frontera hacia el oeste y junta la leyenda con un recuadro de detalle más grande abajo del mapa.
- **Mapa**: pon rellenos políticos saturados sobre agua color carbón y tierra en gris medio. Usa fronteras muy finas, ríos apagados y nombres de lugares pequeños con contorno. El verde no cambia cuando cambia la dinastía en 661.
- **Detalle**: haz que el punto del mapa coincida con el recuadro circular de borde blanco. Corta entre lugares antes de cada evento. Un solo anillo marca su fecha. Deja vacío el tercio de abajo entre subtítulos.
- **Ritmo**: corre a 30 fps durante 24 segundos. La fecha avanza cada ocho cuadros, con un `data_tick` suave sobre `docu_drone`. Los dos mapas usan el mismo año fraccionario. Los últimos ocho cuadros se quedan en 721 d. C.

## Cómo reutilizar el mapa

Edita `east`, `west` e `iberia` como filas con fecha de pares de longitud y latitud que se corresponden. Mantén el mismo número de puntos y el mismo orden dentro de cada secuencia. Usa `details` para las vistas locales y `milestones` para los subtítulos. Cada entrada de recuadro indica su primer año, nombre, longitud, latitud, año del evento y ancho en grados.

Las costas, lagos y ríos incluidos son trazos físicos simplificados a escala de continente. El relieve sombreado es una imagen de dominio público incrustada en el demo, muestreada a 10 celdas por grado. Los contornos políticos son ilustrativos y se interpolan entre fechas elegidas. La tierra gris incluye zonas que este relato deja fuera. Para comparar áreas con números, usa un conjunto de datos de fronteras con fecha.

La cronología sigue las fechas generales de las conquistas de los primeros califatos; verifica cada fecha con fuentes históricas propias antes de publicar.
