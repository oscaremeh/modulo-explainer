# Física y funcionamiento de máquinas en 3D

**Motores y física en 3D de alta precisión** · `electromech-cutaway-3d` · 24 segundos · 30 fps

La carcasa exterior de un motor gira alrededor de seis bobinas de cobre que no se mueven. Separa las dos piezas, muestra qué bobinas llevan corriente y luego sigue el eje hasta un ventilador que mueve aire.

## Dirección visual

Muestra una campana de rotor oscura sobre una viñeta gris claro, bobinas de colores, flechas cian y tres gráficas alineadas. Deja espacio blanco entre las piezas y usa tiras pequeñas de texto en cian. La demo no carga imágenes ni recursos remotos.

## Materiales y luz

| Elemento | Color | Tratamiento |
| --- | --- | --- |
| Estudio | `#FCFCFC`, `#F2F2F2`, `#E8E8E8`, `#9E9E9E` | Degradado elíptico suave hacia las esquinas. Usa blanco liso para las dos piezas separadas y el ventilador. |
| Carcasa e imanes | `#35363A`, `#29292C` | Separa el borde oscuro de la carcasa de las caras hundidas de los imanes con anillos delgados de acero. |
| Dientes y eje | `#BFC1C3`, `#E1E2E3` | Zapatas polares laminadas y más ásperas alrededor de un eje pulido con cuñero. Refleja los paneles del estudio en las superficies cilíndricas. |
| Alambre | `#CB733B`, `#B5602B` | Dale a cada diente dos capas de once vueltas. Deja la capa interior, más oscura, visible en las curvas. |
| Fase A, B, C | `#F4AC19`, `#00C848`, `#FFED16` | Usa el mismo tono en cada par de bobinas, su letra y su gráfica. |
| Dirección | `#00F2FA`, `#FFCD20`, `#18E83A`, `#00BFE5` | Cian es corriente, dorado es campo magnético, verde es giro y azul es el aire que sale. |

Pon una luz principal cálida y amplia arriba al frente a la izquierda, un rebote frío detrás del borde derecho y un relleno suave de hemisferio. Usa el mapeo de tonos fílmico ACES, sombras en las uniones y un mapa de reflejos procedural con paneles de luz y franjas oscuras. Deja el fondo sin horizontes, sin líneas de cuadrícula y sin textura. Los valores hex de los materiales son datos de entrada para el modelo de iluminación.

## Cinco tomas

| Tiempo (s) | Cuadros a 30 fps | Indicación |
| --- | --- | --- |
| 0–4.2 | 0–125 | Empieza dentro de la campana abierta. Gira de 48° a 23° para mostrar las bobinas fijas. Deja que las marcas N y S se muevan con los imanes. |
| 4.2–8.8 | 126–263 | Corte a blanco. Desliza la campana y el estator en direcciones opuestas a lo largo del eje. Frena poco a poco y deja las piezas con sus etiquetas separadas. |
| 8.8–14.2 | 264–425 | Corte de regreso al motor armado. Gira hacia la cara del motor mientras las corrientes de fase avanzan un ciclo completo. |
| 14.2–19.4 | 426–581 | Cruza la línea central del eje. Vuelve a mostrar el cobre, enseña las líneas de campo entre polos vecinos y luego agrega las flechas verdes de giro mientras el rotor acelera. |
| 19.4–24 | 582–719 | Corte a lo largo del eje para mostrar el ventilador. Gira de 66° a 49° para que se vean juntas las aspas en movimiento y el aire que sale. |

El modelo de seis pasos usa dos fases que conducen al mismo tiempo. Cada gráfica repite los niveles +1, +1, 0, −1, −1, 0, recorrida dos pasos respecto a la fase anterior. Las flechas de corriente se invierten en el diente de enfrente. Los imanes que giran y el ventilador comparten la misma posición angular. Los arcos ilustran la dirección del campo y las flechas de aire indican el flujo. Su separación y su largo son esquemáticos.

## Encuadre y tipografía

- En **1920 × 1080**, pon el motor a la izquierda de sus líneas guía o gráficas. Muestra la campana separada a la izquierda y el estator a la derecha. Respeta el área segura de (96, 72) a (1824, 988).
- En **1080 × 1920**, gira la cámara sobre su eje óptico para las tomas de separación y del ventilador. El eje queda vertical. Acomoda las gráficas debajo del motor y deja las etiquetas entre (72, 140) y (1008, 1700).
- Calcula el tamaño de la cámara con los bordes proyectados, el eje y el contorno del ventilador. Las aspas sueltas y los tornillos nunca deben decidir el zoom.
- Usa Arial o Helvetica. Pon las etiquetas descriptivas de 41 a 52 px en peso normal, los nombres de las piezas en mayúsculas blancas en negritas sobre tiras cortas cian y las marcas de los polos en cian con contorno. Registra cada etiqueta con `st.drawText`.
- Usa cortes directos. Calcula el deslizamiento, el cursor de fase, el ángulo del rotor y el movimiento del aire a partir del tiempo del escenario. Usa `editorial_pulse` con clics suaves en cada cambio de fase.

## Revisión en el equipo

Revisa las líneas guía a los 2.8 s, el espacio entre las dos piezas a los 7.2 s, las gráficas a los 10.2 y 12.6 s, las flechas de campo a los 16.1 s y el ventilador a los 21.9 s. En las dos proporciones, confirma que las letras de los polos se queden sobre el borde oscuro, que cada vuelta de alambre se distinga y que los brillos metálicos conserven detalle. Corre el readcheck de doble proporción del repositorio en un equipo con navegador.
