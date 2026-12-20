# La vía de recompensa de la dopamina

24 segundos · 30 fps · `editorial_pulse`

La apertura usa un fondo negro, una terminal nerviosa translúcida color cobalto y una membrana receptora azul brillante. Los puntos amarillos son la dopamina. Las proteínas verdes de la célula que envía marcan el camino de regreso. Deja el título blanco en dos líneas, con **DOPAMINE** arriba de **Reward Pathway**. Las etiquetas más chicas siguen la anatomía con líneas blancas delgadas.

Los acercamientos van paso por paso y se apoyan en diagramas sencillos.

## Lista de tomas

| Segundos | Cámara y acción | Qué debe leerse |
| --- | --- | --- |
| 0–4 | Una órbita leve muestra la terminal del axón, las vesículas, las mitocondrias y dos membranas frente a frente. | Relaciona la clave amarilla con las partículas en el espacio entre células. Ubica el transportador verde. |
| 4–8 | Acércate a una vesícula y luego sigue a las moléculas liberadas hacia abajo, rumbo a la célula receptora. | La línea de la etiqueta va de la vesícula a la abertura mientras el texto cambia a **Fusion pore**. |
| 8–12 | Corta a una toma baja que cruza la membrana azul. Una vista más cercana separa las filas de receptores. | Una molécula se acomoda en un hueco y la proteína se ilumina. |
| 12–16 | Invierte el ángulo y mira hacia la parte de abajo de la célula que envía. | Sigue a las moléculas amarillas de regreso por los transportadores verdes. |
| 16–20 | Aléjate hasta ver toda la sinapsis. Dibuja una respuesta de recompensa color durazno sobre un eje de tiempo. | La línea se dispara, baja por debajo de la línea base punteada y se recupera. |
| 20–24 | Deja la gráfica fija mientras la cámara se mueve alrededor de la sinapsis. | Una segunda línea, color menta, sube más despacio y se queda arriba más tiempo. |

## Dirección y tiempos

- Mantén la anatomía como un esquema. La secuencia muestra cómo se funde la vesícula, cómo se une la dopamina al receptor y cómo el transportador la recoge de vuelta.
- Conserva **Illustrative model** en las dos tomas de la gráfica. Las formas de `reward` y `effort` son hipotéticas. No representan niveles medidos de dopamina, umbrales clínicos ni unidades de tiempo real. Deja las dos líneas sobre los mismos ejes.
- Usa `cameraCut` para el encuadre. La cámara en perspectiva de Three.js proyecta el perfil de la terminal, los filamentos, los puntos de unión y las rutas de las partículas. Canvas dibuja las capas translúcidas y sombrea las proteínas según su profundidad. La geometría se genera una sola vez con una semilla fija. El movimiento sale del tiempo del escenario que se pide.
- En 1920 × 1080, deja el lado izquierdo para el titular durante los acercamientos. En 1080 × 1920, pon el titular arriba del objetivo y la gráfica de comparación debajo de la sinapsis. Deja libre la zona de subtítulos en los dos formatos.
- Cada entrada de cuatro segundos en `shots` trae una frase de narración. Sus dos partes forman las líneas en vertical. Usa `?nocap=1` para quitar los subtítulos y dejar las etiquetas del diagrama. Si cambias la cámara o la fuente, revisa la etiqueta de liberación alrededor de los 6.02 segundos.

## Papel de cada color

| Elemento | Color |
| --- | --- |
| Fondo y texto | `#000000` y `#FFFFFF` |
| Terminal nerviosa y membrana receptora | `#081478` y `#244BFF` |
| Dopamina y transportador | `#FFF576` y `#48C474` |
| Recompensa y esfuerzo | `#FFA36D` y `#81E6CA` |
