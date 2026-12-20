# 34 · Corte 3D de un nodo de cómputo (`exploded-3d`)

**Por dentro de un superchip de IA y un nodo de cómputo con enfriamiento líquido**

24 segundos · 30 fps · 720 cuadros · `editorial_pulse`

¿Por qué un nodo con enfriamiento líquido necesita ventiladores? Empieza lo
bastante cerca para ver girar los dos impulsores. Sigue el refrigerante bajo la
cubierta y luego levanta el sistema de enfriamiento para mostrar la electrónica
que está debajo. Termina con todo el conjunto abierto para que quien lo vea pueda
seguir el camino del calor hasta su origen.

El nodo es un diseño híbrido ilustrativo. La separación de las aletas, el tamaño
de los contactos, el recorrido de las capas y la velocidad del flujo están
exagerados para que se entienda mejor. Los dos dies y las ocho pilas HBM3e
describen este modelo. No representan especificaciones de ningún producto.

## Cuatro capítulos

| Segundos | Cámara y acción mecánica | Qué se debe leer |
| --- | --- | --- |
| 0–3.7 | Pasa de una vista de tres cuartos al frente del nodo armado. Mantén los impulsores girando bajo el título. | Las dos entradas de aire y las conexiones de líquido por separado |
| 3.7–8 | Sube la cámara y corta la cubierta más allá de los dos rotores. | Sigue la entrada azul por tres pasadas dentro del cobre hasta el retorno naranja. |
| 8–18.5 | Retrae las guías y levanta en orden la plataforma de ventiladores, el disipador y las capas del encapsulado. Empieza a acercarte mientras las capas exteriores se desvanecen. Vuelve a levantar el silicio para mostrar el interposer. | El aire rodea el disipador hasta las etapas de potencia. A los 13 s el enfoque pasa a las ocho pilas de memoria. Sigue los pulsos color menta hacia el interposer y de regreso a los pads de lógica. |
| 18.5–24 | Aléjate por el mismo recorrido de cámara mientras el conjunto vuelve a aparecer. Corta el frente y el encapsulado a distintas profundidades, sin tocar los rotores. Deja la cámara quieta para los 22.92 s. | El calor sube desde los dies. La etiqueta de la cámara de vapor da paso a las aletas de cobre a los 21.31 s. Mantén etiquetados las microvías, los dies y la cubierta hasta el último cuadro. |

## Modelo y acabados

Usa Y para la separación y Z positiva para el frente. Deja todas las medidas
locales de cada nivel en su posición de armado. Anima los grupos desde un mismo
punto cero de referencia. La tarjeta se queda sobre la base durante las tomas abiertas.

- Dale a la carcasa de aluminio anodizado dos perforaciones pasantes. Usa la
  cuerda de la perforación a la profundidad del corte actual para cerrar el metal
  expuesto sin tapar ninguna de las aberturas. Cada rotor lleva 21 álabes curvos,
  un buje escalonado y una marca de referencia. Deja ver los siete soportes fijos
  a través de las aspas.
- Pon la cámara de vapor debajo de los canales de líquido. Cuatro bancos de
  aletas de cobre rodean un tubo continuo con uniones hexagonales y bandas de
  compresión en los extremos.
- Coloca dos dies de lógica con patrón entre dos filas de cuatro pilas de memoria
  en capas. Dibuja una sola vez las máscaras de los dies, el ruteo del interposer y
  el arte de la tarjeta con texturas de canvas generadas con semilla. Instancia las
  piezas repetidas, incluido el campo de vías doradas de 31 × 15.
- Usa una luz principal cálida, un contraluz frío y bajo, y un relleno frontal
  suave, con el entorno procedural y el mapeo de tonos ACES. Evita que el brillo
  caiga sobre la cara ancha cepillada de la cubierta. Suaviza el reflejo de la
  tarjeta y oscurece el área de contacto justo debajo del PCB sobre la base.

| Acabado o señal | Color | Pista de lectura |
| --- | --- | --- |
| Fondo de estudio | `#101C29` | Un charco suave de luz separa la silueta del fondo. |
| Aluminio | `#C7D4DE` | La carcasa exterior y el borde delgado de las aberturas atrapan el contraluz. |
| Cobre maquinado | `#E58649` | Las puntas brillantes separan cada aleta de los canales más oscuros. |
| Refrigerante | `#42D7FF` a `#FF9957` | Los pulsos avanzan por el tubo desde la entrada hasta el retorno. |
| Aire | `#9BD6FE` | Tres caminos translúcidos por lado conectan los ventiladores con las etapas de potencia. |
| Datos de tensores | `#63F5BD` | Las pistas cercanas bajan al interposer y suben hacia los pads de la GPU. |
| Oro | `#FFC266` | Los contactos se repiten a lo largo del borde del encapsulado y debajo del interposer. |

## Reglas de cámara y anotaciones

Usa el import map local de Three.js y los módulos de runtime del escenario, de
movimiento y del mundo físico. Todos los parámetros de cámara, corte, rotores y
shaders salen del tiempo solicitado. Vuelve a calcular la proyección de la cámara
antes de dibujar las líneas guía. Proyecta un punto de cada pieza móvil con su
matriz de mundo y la cámara activa. Mantén el texto alineado con `st.drawText`.
Usa la misma proyección en las dos capas del desvanecido para que los dies sigan
alineados durante todo el movimiento.

- **1920 × 1080** usa un campo de visión vertical de 21°, que se abre a 24° para
  el inserto del encapsulado. Pon los nombres de los componentes en columnas a los
  dos lados. Deja el margen seguro inferior para una sola frase de explicación.
- **1080 × 1920** usa 36° y 39°, respectivamente. Aumenta 1.66× las distancias de
  elevación de la toma abierta y mueve las etiquetas a filas en pareja arriba y
  abajo del hardware. Encuadra el encapsulado en diagonal, con hasta 48° de giro y
  63° de elevación. Lleva las líneas guía largas por fuera de la pila. Corta los
  subtítulos donde termina cada frase y deja la parte baja del área segura para
  las dos líneas.
- Usa `?nocap=1` para quitar solo los subtítulos de la narración. Deja las
  etiquetas físicas y el título de entrada. La hoja de entradas da el texto con
  tiempos y los datos de la narración. Vuelve a alinearla si una voz grabada
  reemplaza estas entradas.

## Revisión

Revisa las dos aberturas en 0 s, el canal de líquido abierto en 6 s, los niveles
separados en 11.5 s, las rutas de memoria expuestas en 17 s y las caras cortadas en
23.5 s. Revisa en los dos formatos que las etiquetas tengan espacio, que los bordes
de metal estén cerrados, que se lea bien la dirección de los pulsos y que la cámara
final quede estable. Regresa a los mismos cuadros para comprobar que se repiten
igual.

Las pruebas en el navegador del servidor son `node core/render/readcheck.mjs exploded-3d --aspect both`
y `npm test`. Esta última también prueba todo el catálogo de estilos.
