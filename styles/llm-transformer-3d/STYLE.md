# Dentro de un LLM · llm-transformer-3d

**24 segundos · 30 fps · 1920×1080 y 1080×1920 · editorial_pulse**

Sigue una sola instrucción (prompt) a través del modelo. Cuatro palabras se vuelven cuatro columnas de números. Un camino de atención resaltado conecta “river” con “its”. La cámara gira para mostrar las capas que se repiten y luego una distribución de las posibles continuaciones. La última toma completa la frase.

## Composición

La apertura usa esta composición: cinco lomos plateados se alejan detrás de una placa oscura al frente. Nueve paneles con renglones tienen coeficientes rojos y verde azulados, vectores columna claros y una sola fila dorada cada uno. Cinco hojas tenues siguen hacia el espacio negro detrás del título.

Los arcos en movimiento trazan una conexión desde el token anterior hacia la posición que recibe su información. Dale a ese camino suficiente espacio para que se entienda su dirección. Deja visibles los caminos más tenues como contexto.

| Elemento | Tratamiento |
| --- | --- |
| Fondo | Un campo casi negro alrededor de `#080808`, con un poco más de luz detrás de la geometría |
| Letra principal | Times New Roman, Liberation Serif o Times en peso normal, en `#FAF9F5`. Haz “LLM” unas 1.75 veces más grande que “Inside an” |
| Identidad de cada token | Cian `#58C4DD` para “river”, verde `#83C167` para “broke”, amarillo cálido `#FFE36A` para “its” y para la palabra elegida |
| Coeficientes | Valores positivos en tonos fríos y negativos en coral, con el signo a la vista. Deja los números chicos en los planos impresos y ejemplos legibles en los corchetes grandes |
| Iluminación | Luz principal cálida y en movimiento desde arriba a la izquierda, borde frío por detrás y relleno neutro de hemisferio. Conserva las caras negras y los bordes laterales brillantes |

## Plan de tomas

| Segundos | Cámara y acción |
| --- | --- |
| 0–4 | Empieza con la portada completa. Desplázate hacia una vista de frente, quita el título y luego entra a la matriz. |
| 4–8 | Cuatro cubos de tokens se acomodan. Flechas bajan hacia vectores entre corchetes. Una onda resalta un componente tras otro. |
| 8–12.5 | Los mismos cubos bajan. Tres grupos de tubos de Bézier trazan conexiones de las palabras anteriores a las posteriores. Atenúa los caminos secundarios cuando la flecha dorada llega a “its”. |
| 12.5–17 | Corta a seis capas separadas. Veintiún hilos llevan una franja de luz en movimiento a través de los planos impresos. Muestra la atención y la red feedforward como partes de cada capa. |
| 17–21.5 | Separa los logits del ejemplo, normalízalos y proyecta los porcentajes encima de las torres. Deja la distribución final el tiempo suficiente para comparar las cuatro palabras. |
| 21.5–24 | Regresa al ángulo del inicio. Cambia el título por “The river broke its” y revela “banks” en dorado. Dibuja el subrayado de izquierda a derecha. |

## Cómo adaptar la demo

- Deja cuatro tokens cortos en `words`. Actualiza al mismo tiempo `vectors`, `inks`, el origen y el destino resaltados en `attentionPaths`, la frase final y la narración. Los puntos verticales representan las coordenadas que se omiten.
- Los pesos, vectores, límites de tokens y caminos de atención ilustran un ejemplo. La demo usa un vocabulario de cuatro resultados con logits inventados. Con la separación completa, las probabilidades se redondean a 72%, 14%, 9% y 5%. Si cambias los datos, deja primero al candidato ganador. Las barras y las etiquetas usan los mismos valores normalizados.
- El import map local trae Three.js. Tres texturas de canvas con semilla dan la impresión decorativa de la matriz. `expose()` pone el buffer de WebGL sobre el escenario antes de que `st.drawText` pinte las etiquetas legibles. Cada salto en el tiempo define la cámara, las transformaciones, los rangos de dibujo y el estado de los materiales a partir del tiempo pedido.
- En horizontal, el título va a la derecha y la señal cruza el cuadro. En vertical, el título va debajo de la pila, los arcos son más altos, la señal sube y la ecuación de softmax queda debajo de su encabezado. Calcula los anchos de texto y los márgenes a partir de `st.safe`. Conserva estas dos composiciones por separado cuando cambies el lente.
- Los metadatos del escenario guardan la música, los momentos de transición y la narración opcional. Los diagramas usan etiquetas directas. No metas insignias, rieles ni paneles de subtítulos en la composición.

## Revisión

Revisa los segundos 2, 6, 10.6, 14.8, 20 y 23. Fíjate en los lomos plateados contra el negro, los signos dentro de los corchetes, la flecha que entra a “its”, la separación entre los seis planos, los índices de softmax y el subrayado dorado. Verifica los dos formatos con `node core/render/readcheck.mjs llm-transformer-3d --aspect both` y corre `npm test` en una máquina que tenga navegador.
