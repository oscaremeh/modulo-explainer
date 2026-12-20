# Corte clínico 3D de tejidos
## Órganos y farmacología en corte 3D

**Dentro de la nariz • El viaje de una gotita** sigue un rocío que sale de un frasco de vidrio, entra por un conducto curvo y luego baja hasta la escala de la mucosa. La cámara cambia de escala cuatro veces. Una sola gotita que cae sobre la superficie une el interior oscuro con el corte iluminado.

**Dentro de la nariz • El viaje de una gotita** primero muestra, en un corte de perfil, dónde están la cavidad nasal y la faringe. Después pasa al frasco atomizador, a la fosa nasal y a la vista de endoscopio. Al final, la gotita cae sobre la mucosa, la cámara baja y deja ver la sangre que corre dentro del tejido.

### Cómo leer la referencia

El tratamiento visual usa la cara del corte muy iluminada, la superficie cálida y los reflejos fríos en el metal, además del perfil, el acercamiento a la cara y la luz de endoscopio. Esta secuencia original usa la nariz como tema de principio a fin. La duración de cada toma es una decisión de edición, deducida de imágenes fijas.

El modelo es una ilustración. Las gotitas y las células se ven más grandes de lo real para que se noten. El rocío se queda en la superficie y los glóbulos rojos dentro del vaso. Los dos movimientos deben verse claramente distintos.

### Plan de tomas · 24 segundos a 30 fps

| Cuadros (incluidos) | Segundos | Cámara y acción |
| --- | --- | --- |
| 0–161 | 0–5.4 | Empieza en un perfil de tres cuartos. Gira hacia el plano sagital mientras la vista sigue el flujo iluminado detrás del paladar. Conserva el contorno de la nariz y del labio. |
| 162–287 | 5.4–9.6 | Corta a un frasco de pie. Gira alrededor del engargolado y sube hacia el atomizador. El vástago baja y sale de la boquilla un cono corto de rocío fino. |
| 288–419 | 9.6–14 | Empata la boquilla con el acercamiento a la cara. Empieza casi de frente, sube el frasco y sostén el punto de contacto para el corte. |
| 420–557 | 14–18.6 | Mueve la cámara y la lámpara juntas por el conducto curvo. La pared cercana recibe luz por la izquierda. Los pliegues de la derecha se pierden en tono vino. |
| 558–719 | 18.6–24 | Corta a través de la superficie húmeda. Sigue la gotita que cae hasta una fila de cilios, el tejido conectivo pálido y las células que ruedan dentro de un vaso rojo. |

### Materiales y luz

| Superficie | Colores tomados de la referencia | Cómo usarlos |
| --- | --- | --- |
| Fondo del perfil | `#E4FFF6` · `#AADED1` · `#60AA9C` · `#204C3D` | Pon una zona amplia de luz blanca menta arriba y a la izquierda de la cara. Que se oscurezca a verde profundo del otro lado. |
| Corte | `#FDD0C5` · `#FBD4DA` · `#FBEF56` · `#A7364F` | Deja un borde cálido alrededor de la superficie cortada, lóbulos dorados irregulares, fibras finas y pálidas y un conducto oscuro continuo. |
| Producto | `#745F5E` · `#938F8C` · `#BBDFE6` | Usa una veta fina de parquet y sombras de contacto suaves. Que el engargolado refleje luces blancas amplias, una tarjeta cian y el rebote café del piso. |
| Endoscopio | `#FCB3AA` · `#71363A` · `#502628` · `#0B0F12` | Usa brillos húmedos cerca del lente, una luz rosa local, niebla con la distancia y una caída de luz suave en forma de elipse. |

Los colores describen los cuadros ya terminados. Los valores de los materiales compensan la iluminación. Guarda los bordes de brillo blanco para las vías respiratorias, el vidrio y las gotitas. Deja mate las zonas grandes de la cara. Las franjas negras y las marcas de agua quedan fuera de la composición.

### Encuadre e implementación

- En horizontal, pon el perfil de frente hacia el tercio izquierdo y deja espacio suficiente para la oreja. En vertical, aléjate para que quepan la coronilla y el cuello. Cierra el encuadre de la vista frontal posterior alrededor de la boquilla. Abre el campo de visión vertical para el endoscopio.
- Usa una sola etiqueta pequeña en blanco, con Arial o Helvetica, en el área segura de abajo a la izquierda. Mantén el contraste con una sombra suave. Usa `?nocap=1` para una toma limpia.
- El import map local de Three.js y `ExplainerStage` están en [demo/index.html](demo/index.html). El escenario entrega el tiempo del cuadro, las medidas y el área segura. Cada toma calcula la cámara y la posición de los objetos directamente a partir del tiempo. Las texturas y mallas con semilla se generan una sola vez.
- Si cambias el perfil, ajusta `headRows` y `facePoint` juntos. Vuelve a revisar el techo, el piso, la curva del flujo y el contacto con la boquilla. En la última sección, usa `ridge` para que los cilios, la película de la superficie y el punto donde cae la gotita sigan alineados.
- El fondo de sonido es `minimal_pad`. Un golpe suave de la bomba y una transición tranquila hacia el conducto marcan los dos cambios de escala.

### Imágenes fijas para la revisión del Paso 2

Revisa **3.4 s** para que la vía respiratoria se lea bien, **6.0 s** para el vidrio y la sombra de contacto, **7.9 s** para la nube de rocío, **12.9 s** para la alineación de la boquilla, **16.3 s** para los brillos húmedos y **21.4 s** para que la película de la superficie y el vaso se vean separados. En formato vertical, revisa también que el frasco entre desde abajo y que la etiqueta de abajo a la izquierda no tape el camino de la gotita.
