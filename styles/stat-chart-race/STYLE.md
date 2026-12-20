# 154 · Carrera de gráficas estadísticas

La demo usa **porcentajes simulados entre diez causas**. Las curvas ilustran cambios en el ranking y no tienen valor histórico ni médico.

## Composición

- Deja la cámara fija. Mantén quieta la línea del cero y fija la escala de porcentajes. Dale a cada causa un solo color y un pictograma dibujado a mano que se mueve con la punta de su barra.
- Usa fondo blanco, el espaciado apretado, la pregunta en tres colores y la etiqueta azul del año. Una calavera de azúcar original con corona de flores queda lejos de las etiquetas. Sus cempasúchiles giran en un 3D ligero bajo una cámara ortográfica.
- En horizontal, las barras se leen a la izquierda y la pregunta a la derecha. En vertical, sube la ilustración, la pregunta y el año arriba de la gráfica a todo lo ancho. Deja el texto en vivo dentro del área segura del escenario.
- Usa la franja oscura de abajo para una segunda lectura. Cada banda sigue el mismo color a lo largo del tiempo, en un orden de apilado fijo. El cursor luminoso separa el tiempo que ya pasó de la vista previa apagada.

## Movimiento y datos

A 30 fps, cada tramo de 1.5 segundos avanza una muestra con fecha. Interpola los porcentajes, suaviza los rebases verticales y haz sonar el cursor sobre la pista `cyber_grid`. La línea de tiempo le da más espacio a la historia reciente: cada muestra ocupa lo mismo y los intervalos entre años son más cortos hacia el final. Deja fijo 2026 de los 22.5 a los 24 segundos.

Para adaptar la carrera, mantén las columnas de `samples` alineadas con `causes`. Los valores son pesos relativos que se normalizan a 100% en cada muestra. Actualiza juntos la pregunta, los íconos, la etiqueta de los datos y las marcas de año. Si usas estadísticas publicadas, revisa el denominador y cita la fuente en pantalla.
