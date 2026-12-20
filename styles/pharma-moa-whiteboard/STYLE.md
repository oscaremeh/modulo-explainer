# 119 · Pizarrón de mecanismos de acción farmacológicos

**¿Cómo funciona la famotidina?** En 24 segundos, un plumón sigue una señal desde la pared del estómago hasta un solo receptor. Después de que el receptor queda ocupado, el público vuelve a ver el mismo estómago.

## Aspecto y composición

Usa un pizarrón de clase. Dibuja sobre blanco puro con la cámara de frente. Un corte rosa del estómago, un cerebrito comiendo chocolate, una flecha curva y una manga oscura le dan al público puntos fáciles de reconocer. Sombrea poco la anatomía. Guarda los brillos más fuertes y las sombras más profundas para el plumón, la mano y el modelo molecular.

En la apertura, pon una cuña cian contra el pizarrón, remarca la diagonal en negro y alarga la parte de abajo en una pestaña corta. Alterna palabras de pregunta en blanco y grueso con el nombre del fármaco en negro, con mayúsculas y minúsculas. Quita la cuña cuando empiece la explicación. El reproductor pone las franjas negras si hacen falta.

| Tinta o relleno | Significado |
| --- | --- |
| Blanco `#FFFFFF` y casi negro `#131315` | Pizarrón, contornos, puntas de flecha y círculos a mano |
| Cian `#39B7F6` y azul `#0876B5` | Fondo de la apertura y el fármaco que ocupa el receptor |
| Salmón `#F3B4A7` y verde `#247E55` | Pared del estómago y célula parietal |
| Violeta `#8346B5` y dorado `#FFCA25` | Hueco del H2 e histamina |
| Rojo `#C82B39` | Barra de inhibición, señal que baja y resultado final |

Usa Arial Rounded MT Bold para la pregunta y los enunciados numerados. Usa Chalkboard SE o Comic Sans MS para las etiquetas cercanas. Mantén las etiquetas en horizontal, incluso las que están junto a un diagrama girado. Dibuja las etiquetas con `st.drawText` para que el escenario mida cada una. La llave azul y la esfera dorada se distinguen por su forma además de por su color.

## Plan de tomas

| Segundos | Acción | Pista para leer |
| --- | --- | --- |
| 0–4 | Abre con la pregunta completa. Dibuja una flecha hacia el líquido ámbar y encierra en un círculo “Stomach acid” (ácido del estómago). | Nombra el fármaco y su clase antes de presentar la vía. |
| 4–10 | Une la muestra de tejido con dos células ampliadas. Suelta puntos dorados desde la célula enterocromafín (ECL). Traza su camino hasta el H2 de la célula parietal. | Sigue el plumón desde el mensajero hasta su blanco. |
| 10–18 | Muestra cómo la señal del H2 pasa por el AMP cíclico hasta la bomba de protones. Deja que la histamina salga del hueco, acomoda el bloqueador azul, dibuja la barra roja y haz más lento el flujo de H+ que sale. | El fármaco actúa en el H2. La bomba está más adelante en la cadena. |
| 18–24 | Regresa al corte original. Deja el fármaco en el receptor mientras sigue llegando histamina. Baja el nivel del líquido ámbar y señala el nuevo nivel. | Compara la producción de ácido con la vista anterior. |

Usa la música de fondo `editorial_pulse` a volumen de conversación. Alinea sonidos suaves de plumón con la punta, un clic pequeño con la unión y una sola campanita con el resultado. La demo expone la narración y los tiempos de los eventos en los metadatos del escenario para el renderizador.

## Acomodo y reutilización

- **1920 × 1080**: pon el órgano a la izquierda de sus células ampliadas. En el acercamiento, se lee desde el receptor a la derecha, pasando por la célula, hasta la luz del estómago a la izquierda.
- **1080 × 1920**: pon la cuña arriba del órgano. Apila el órgano y las células, y luego gira el acercamiento para que la señal viaje hacia abajo. Gira cada etiqueta en sentido contrario y pasa los símbolos de protones entre las dos anotaciones de abajo.
- **Movimiento**: usa la misma curva para cada trazo del plumón y para su punta. Proyecta el modelo de histamina con cálculos vectoriales locales de Three.js. Controla cada posición, cada estado de unión y cada nivel de líquido con el tiempo del escenario, para que al saltar a un momento se reproduzca el mismo cuadro.
- **Cómo adaptar el tema**: elige una señal fisiológica, un blanco y una consecuencia visible. Actualiza juntos el órgano, el dibujo molecular, la secuencia de unión, los títulos de capítulo y la narración. Mantén alineadas las vistas de antes y después. Vuelve a revisar en los dos formatos los símbolos en movimiento, la manga y el espacio libre alrededor de las etiquetas.

## Alcance médico

El diagrama simplifica una interacción competitiva. El hueco y la llave indican ocupación. El nivel del líquido y el ritmo de los protones ilustran un cambio relativo en la secreción. No representan dosis, tiempo de inicio ni tamaño medido del efecto. El dibujo de bolas y palitos muestra la histamina sin los hidrógenos.
