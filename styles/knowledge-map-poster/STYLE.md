# Escalera de una materia

Sube por una materia escalón por escalón. Tres bloques planos de color forman una escalera sobre un fondo nocturno con una retícula fina de puntos. Cada escalón tiene un año, un nombre, una demostración grande en movimiento y una barra crema con la ecuación. En el primero, una bola rueda por un plano inclinado con sus flechas de fuerza y aceleración. En el segundo, un reloj de luz en reposo junto a una copia en movimiento, más un pequeño estallido de masa a energía. En el tercero, un electrón baja de nivel y suelta un fotón ondulado. Al final, la cámara se aleja y muestra la escalera completa con las tres ecuaciones.

Todo es geometría plana dibujada en Canvas: rectángulos, líneas finas, círculos y texto sans muy grueso. No hay texturas ni letras dibujadas a mano. La física de las tres demos es correcta: la fuerza y la aceleración apuntan igual y la bola recorre distancias que crecen con el cuadrado del tiempo. El fotón del reloj en movimiento siempre va a velocidad c sobre su camino inclinado, así que ese reloj marca más lento (γ = 1.25 a 0.6c). La caída más grande de nivel suelta la onda de longitud más corta.

## Cómo dirigir los 24 segundos

| Tiempo | Cámara y escena |
| --- | --- |
| 0–2.6 s | Vista completa. El título **PHYSICS IN THREE STEPS** entra línea por línea mientras los tres bloques suben desde su lugar. En horizontal, al final aparecen el piso y el contorno de la escalera. |
| 2.6–7.9 s | Sube al primer escalón. La bola rueda con las flechas **F** y **a** paralelas. La barra **F = ma** entra deslizándose a los 5.2 s. |
| 7.9–13.5 s | Pasa al segundo escalón. El reloj en movimiento deja una trayectoria en zigzag y marca menos veces que el de reposo. La barra **E = mc²** entra a los 10.6 s. |
| 13.5–19.7 s | Pasa al tercer escalón. Se alternan una caída 3→2 (onda larga, f baja) y una 3→1 (onda corta, f alta). La barra **E = hf** entra a los 16.4 s. |
| 19.7–24 s | Aléjate hasta ver la escalera completa con las tres barras. Los últimos dos segundos la cámara se queda quieta. |

Usa la pista `editorial_pulse`. Los cambios de escalón llevan un `paper_flip` o un `whoosh` suave. Haz coincidir el `marker` con la entrada de cada barra y deja un `chime` cuando ya se ve la escalera completa.

## Cómo dibujar la escena

- El fondo es `#14122B` con una retícula de puntos crema muy tenue que se mueve con la cámara. El texto principal y las reglas finas van en crema `#F7F3E3`.
- Hay tres bloques sólidos: ámbar `#F4A259`, coral `#F25C54` y turquesa `#5BC0BE`. El violeta `#8E7DBE` es solo un acento, para los numerales grandes en vertical. Cada cara mide 560 × 430 unidades. Tiene una sombra plana desplazada y, en horizontal, una contrahuella más oscura que baja hasta la línea del piso.
- Dentro de cada cara, en tinta nocturna, van el año y `STEP n` sobre una regla fina, el nombre en sans muy grueso, la demo y la barra crema con la ecuación en negro y una frase corta que la explica.
- En 1920 × 1080, los bloques suben en diagonal de abajo a la izquierda hacia arriba a la derecha, sobre un mismo piso. El título ocupa el hueco de arriba a la izquierda. En 1080 × 1920, el título va arriba en dos líneas y los escalones suben en zigzag por la página. En los huecos laterales van un numeral violeta y su año.

## Cómo adaptar la demo

Edita `steps` para cambiar los años, nombres, ecuaciones, frases, colores, tiempos de las barras y la función que dibuja cada demo. Cada demo dibuja en coordenadas locales de la cara: la zona libre va de y = 135 a y = 345, y la barra ocupa de 352 a 412. Si mueves los bloques, ajusta `layout()`. La cámara toma sus destinos de esas mismas posiciones y calcula el zoom con los límites seguros.

Todo depende del tiempo absoluto: la bola usa `t % 2.7`, los relojes usan `T0 = 0.8 s` y `T1 = γ·T0`, y el átomo repite un ciclo de 3 s. Así cualquier salto hacia atrás da el mismo cuadro. Todo el texto pasa por `txt()`, que llama a `st.drawText` y desvanece cualquier etiqueta que la cámara empuje fuera del área segura. Mientras un bloque sigue subiendo, no registra el texto que todavía está oculto.

Revisa la portada, cada escalón y la vista final en las dos proporciones con `node core/render/readcheck.mjs knowledge-map-poster`.
