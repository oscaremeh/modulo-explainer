# 87 · La palanca asimétrica del 80/20

En el gancho, primero se lee la línea azul de arriba y luego las palabras rojas bajan hasta la quinta parte levantada del pastel. Un centro blanco brillante y unas esquinas sombreadas le dan profundidad al pizarrón. Deja que el dibujo llene el cuadro, sin franjas negras.

Mantén la tinta negra alrededor de cada letra, en el borde inferior del pastel y en la silueta de la máquina. Usa el rojo para el esfuerzo pequeño y el azul para el resultado más grande. En la toma de comparación, cada porcentaje tiene su propio pastel, porque las tareas y los resultados tienen totales distintos. La palanca es una analogía del impacto desigual. Los porcentajes son ilustrativos.

## Plan de tomas

| Segundos | Acción y cámara |
| --- | --- |
| 0–4 | Abre con “DO MORE BY DOING LESS” (“Haz más haciendo menos”). Inclina el pastel hacia el espectador y haz que el sector rojo de 72° salte de su lugar. |
| 4–8.5 | Corta a un par de pasteles. Traza la flecha del 20% de las tareas al 80% de los resultados. Deja en gris la parte que no se usa de cada pastel. |
| 8.5–12 | Acércate al brazo corto. Cuatro placas de hierro caen en los segundos 8.8, 9.4, 10 y 10.6. El soporte se mece con cada golpe. |
| 12–15.5 | Sigue la bola dorada mientras baja por dos rieles de latón. Su costura oscura gira al pasar por el brillo. |
| 15.5–20 | Corta a una toma abierta para mostrar toda la palanca. La bola llega al tope en el segundo 17.9. La carga sube y la viga se acomoda. |
| 20–24 | Regresa al sector rojo. Sostén “FIND YOUR 20%” (“Encuentra tu 20%”) mientras la flecha se dibuja hacia la rebanada elegida. |

## Cómo armar otra toma

- Mantén la línea de tiempo de 24 segundos a 30 fps. Pon la música de fondo en `minimal_pad`. Los tiempos de capítulos, las marcas de narración y los efectos de sonido viven en los metadatos del escenario.
- Compón el horizontal en 1920 × 1080 y el vertical en 1080 × 1920. En vertical, parte el gancho después de “MORE”, apila las comparaciones una sobre otra y mira a lo largo de la viga para que quepan los dos extremos. Revisa la cuarta placa que cae contra “WEIGHTS” en el segundo 10.44.
- Cada letra dibujada a mano tiene un avance y un trazo SVG sobre una altura de mayúscula de 100 unidades. Agrega a `letters` las letras que falten antes de cambiar el texto. La función `label` ajusta una línea completa de forma proporcional y registra los límites de la tinta en `stage.frameTexts` para la revisión de lectura (readcheck).
- Three.js proyecta el mecanismo con una cámara ortográfica. Canvas pinta las caras visibles, las sombras, la tinta y los brillos. Mantén fijo el pivote en el espacio del mundo. Usa las coordenadas de la viga para la charola, las placas, los rieles, el tope y la bola. El radio de rodamiento depende de la separación entre rieles. Si cambias la geometría de contacto, cambia juntos `radius`, `railOffset` y `rampHeight`.
- Controla el movimiento con el tiempo del escenario. La inclinación y la reacción a los golpes están coreografiadas. Después de cambiar la elevación, revisa la bola contra el tope, el extremo bajo contra el piso y el largo total contra el cuadro.
