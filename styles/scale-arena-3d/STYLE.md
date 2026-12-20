# Arena de escalas 3D en estudio oscuro

Una cámara avanza hacia la derecha a lo largo de una fila de lunas y planetas enanos. Cada mundo descansa sobre el mismo piso gris carbón, y el siguiente cuerpo, más grande, entra por la derecha. El primer cuadro pone al pequeño e irregular Hiperión junto a Mimas, Encélado y Ceres.

Usa fondo negro, la línea del horizonte del piso, las sombras de contacto suaves y tres líneas de texto sin recuadro. La [demo](demo/index.html) usa superficies propias generadas por código.

## Escenario y luz

| Elemento | Indicación |
| --- | --- |
| Fondo | `#000000` puro. Deja vacío el espacio arriba del horizonte, salvo por las etiquetas. |
| Piso | Gris neutro, más o menos `#545454` en el borde lejano y `#343434` cerca del lente. Agrega grano fino, una sombra amplia que cae hacia atrás a la derecha y un centro oscuro más pequeño en el punto de contacto. |
| Reflejo | Refleja la cámara debajo del piso. Suaviza el reflejo con niveles mip y deja que el color se pierda hacia quien mira. |
| Superficies | Usa roca mate cerca de `#C0B9B3`, hielo azul cerca de `#BABDC4` y depósitos minerales cálidos cerca de `#C3B09C`. Deja que cada cuerpo ponga su propio color. |
| Iluminación | Pon una luz principal cálida arriba a la izquierda, un relleno frío a la derecha y una luz trasera suave sobre el borde de arriba. Deja la parte de abajo lo bastante oscura para que se lea como un volumen. |

Genera el terreno una sola vez a partir de la semilla de cada cuerpo. Estampa cuencas de cráteres, paredes y material expulsado en mapas esféricos. Usa rasgos distintivos para diferenciar tamaños parecidos, como el corazón claro de Plutón, las llanuras oscuras de la Luna y las manchas color azufre de Ío. Estas superficies son ilustrativas.

## Cámara y tiempos

La demo dura **24 segundos a 30 fps**. Pon todos los centros sobre la misma línea de profundidad y define el radio como el diámetro mostrado en kilómetros dividido entre 2,000. Un corte cambia la distancia de la cámara, pero el último sujeto sigue a la vista como referencia de escala. Dentro de cada toma, avanza a velocidad constante. Los cortes llevan efectos suaves de whoosh sobre el fondo musical `docu_drone`.

| Segundos | Cuadros | De izquierda a derecha | Comparación |
| --- | --- | --- | --- |
| 0–4.8 | 0–143 | Hiperión, Mimas, Encélado, Ceres | La silueta se vuelve redonda mientras el diámetro crece más del triple. |
| 4.8–9.6 | 144–287 | Ceres, Tetis, Dione, Rea | Los tres primeros casi coinciden antes de que Rea llene el lado derecho. |
| 9.6–14.4 | 288–431 | Rea, Titania, Eris, Plutón | Eris y Plutón solo se diferencian por 51 km en las cifras que se muestran. |
| 14.4–19.2 | 432–575 | Plutón, Europa, la Luna, Ío | La Luna de la Tierra queda entre dos lunas de Júpiter. |
| 19.2–24 | 576–719 | Ío, Calisto, Titán, Ganímedes | La neblina lisa de Titán cruza el cuadro antes de la última superficie llena de cráteres. |

Los diámetros de las lunas usan el doble del radio medio publicado en tablas de satélites, redondeado a kilómetros. Hiperión usa un diámetro medio por su forma irregular. Ceres usa su radio medio publicado. Plutón y Eris usan diámetros aproximados publicados. Por eso hay pequeñas diferencias con cifras más viejas que aparecen en pantalla.

## Etiquetas flotantes y formatos

Centra el **nombre**, la clasificación y el **diámetro con su unidad** encima de la parte más alta de cada cuerpo proyectado. Usa Helvetica Neue Bold con Arial como respaldo, blanco casi puro `#F4F4F4` para el nombre y el valor, y `#DADADA` para la línea de en medio, que es más chica. Registra cada línea con `st.drawText`. Mantén juntas las tres líneas cuando la etiqueta se desvanezca cerca de un borde.

- **1920 × 1080** usa un campo de visión vertical de 26°, un horizonte entre el 30 y el 36% de la altura del cuadro y el contacto cerca del 86%. Empieza con 57 / 29 / 47 px para las tres líneas. Deja espacio para dos a cuatro etiquetas.
- **1080 × 1920** usa un lente de 35°, un horizonte cerca del 38% y el contacto cerca del 78%. Vuelve a calcular el recorrido de la cámara para pasar más cerca de uno o dos sujetos. Empieza con 69 / 36 / 57 px. Una etiqueta puede moverse hacia adentro mientras su esfera cruza el borde, siempre que la columna de al lado esté libre.

Para otra fila de objetos, ordénalos por diámetro, deja todos apoyados en el piso y haz que el primer índice de cada toma sea el último índice de la anterior. Revisa los dos formatos en cada corte y a la mitad entre centros vecinos, que es donde queda menos espacio para las etiquetas.
