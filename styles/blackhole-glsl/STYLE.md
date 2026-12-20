# 33 · Cayendo hacia un agujero negro

Usa la vista desde el casco. Las botas le dan al espectador un cuerpo y una idea de la escala. La luz más brillante cruza en diagonal por la parte superior derecha. Un borde blanco separa una sombra violeta profunda del disco. En las tomas del casco, el único texto es la luz roja de grabación con un **REC** blanco.

La demo es una secuencia de 24 segundos a 30 fps. La [demo](demo/index.html) construye toda la imagen con geometría y código de shaders.

## Lista de tomas

| Segundos | Cámara y sujeto | Qué cuidar |
| --- | --- | --- |
| 0–5 | Con los pies por delante, mirando más allá de un guante izquierdo que flota. El lente gira hasta nivelarse mientras la sombra crece. | Haz que los dedos floten de forma independiente de las botas. Mantén naranja la luz sobre la manga izquierda y frías las puntas de las botas. |
| 5–11 | Corte a toma abierta y subida por encima del plano del disco. | Marca primero el lado cercano. Muestra el lado lejano cuando el arco sale de la sombra. Las dos etiquetas siguen el mismo radio del disco. |
| 11–16 | Corte a una vista más inclinada y desplazamiento sobre el disco. | El gas que se aleja es ámbar, a la izquierda. El gas que se acerca es más brillante y más azul, a la derecha. |
| 16–19 | Corte por debajo del plano. La franja del frente sube por encima del centro. | Pon “La sombra” en la abertura oscura y deja libre el borde brillante. |
| 19–24 | Regreso al traje; luego la cámara se inclina y acelera hacia la sombra. | Mantén fija la luz de grabación mientras se inclina el horizonte de la cámara. Deja que el disco brillante salga del cuadro. |

La música es `editorial_pulse`. La lista de marcas en `stage.meta.events` le da un golpe grave a la revelación exterior y al regreso al traje. Usa el campo de narración para una pista de voz. Las palabras en pantalla son etiquetas de elementos.

## Cómo se hace la imagen

- **Trayectorias de la luz.** En unidades del radio de Schwarzschild, el fragment shader integra la ecuación de órbita nula `u'' = 1.5u² − u` con `u = Rs/r`. La variable independiente es el ángulo dentro del plano orbital del rayo. RK4 avanza 0.126 radianes por paso y registra hasta tres cruces del ecuador. Los rayos que escapan toman el color del cielo en la dirección en que salen, y eso dobla el campo de estrellas alrededor de la sombra.
- **Un solo disco luminoso.** El gas empieza en 3 Rs. Capas de turbulencia siguen una velocidad orbital que depende del radio. La velocidad en la línea de visión controla un factor Doppler al cubo y un cambio de color exagerado. El borde de la sombra se proyecta a partir del parámetro de impacto crítico. Un brillo óptico delgado lo resalta. Ese borde nunca debe etiquetarse como el horizonte de eventos físico.
- **Punto de vista.** La trayectoria de la cámara y el campo de visión están dirigidos para cada toma. El shader toma direcciones de vista locales y estáticas en cada radio. Es una visualización de la lente gravitacional con un descenso ilustrativo; no incluye un modelo de aberración en caída libre ni radiometría espectral calibrada.
- **Traje.** Cilindros con perfil tienen pliegues, costuras, puños y anillos en las articulaciones. Cada pierna tiene muslo, espinilla y bota como mallas separadas, cada una con su propia pose. El guante tiene cinco dedos que giran. Deja suficiente contraste para que se lean las solapas de los bolsillos y la banda alrededor de la muñeca.
- **Exposición.** Usa negro violáceo `#090519` en la sombra; brasa `#FF5321` y ámbar `#FFBF52` a la izquierda; cobalto `#3865FC`, pasando por cian `#8EEBFF`, hasta blanco a la derecha. Compón el primer plano antes de muestrear la cadena de mipmaps para la dispersión de luz. La exposición más caliente del visor es solo para las dos tomas en primera persona.

## Encuadre y revisiones

El lado corto define la escala óptica. En horizontal, la sombra inicial queda a la derecha del centro. En vertical, el disco sube por encima del espectador, la muñeca se mueve hacia adentro y el traje se extiende hacia abajo. Los dos formatos usan todo el lienzo, sin franjas negras integradas.

Usa Arial o Helvetica en negritas y en blanco. Todo el texto va en el lienzo del escenario, después del pase de lente. Una marca de grabación de 78 px va dentro de la esquina segura superior izquierda. Las etiquetas exteriores miden 50 px en horizontal y 61 px en vertical. Las dos líneas guía ocupan esquinas opuestas. Sus puntas siguen rayos calculados de regreso hasta 3.65 Rs.

Para una revisión de capturas, observa los segundos 1, 8 y 13 en cada formato. Revisa el guante contra la luz de grabación, el arco superior contra su línea guía y el borde azul contra su etiqueta. También recorre los segundos 16 y 19 para revisar los cortes de cámara. Si saltas dos veces al mismo momento, debe salir la misma pose, el mismo campo de estrellas, el mismo grano y las mismas etiquetas. Usa la revisión de lectura en ambos formatos del sistema anfitrión para las medidas finales del texto en el navegador.
