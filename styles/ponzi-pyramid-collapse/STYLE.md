# 57 · Colapso de liquidez de una pirámide Ponzi en 3D

[¿Quién le pagó al primer inversionista?](demo/index.html) · 24 segundos · 30 fps · `docu_drone`

Sigue un fajo de $100 con su faja, desde Ben, el inversionista nuevo, hasta Ada, la inversionista que entró primero. La pirámide muestra quién depende del dinero nuevo. En este ejemplo nadie gana comisión por reclutar.

## Dirección de arte

En la composición inicial, un borde rojo profundo rodea un papel blanco con esquinas redondeadas. Pon el título en Trebuchet negrita con un solo énfasis en rojo. Coloca a un promotor con camisa naranja y una promesa en madera inclinada a la izquierda, una multitud de figuras con contorno negro a la derecha y una pila de billetes verdes al frente. El promotor es una ilustración original. Todo el arte se dibuja de forma local.

Mantén a Ben en verde lima y a Ada en azul cielo en todos los cortes. Dale a la pirámide franjas amarillas, lima, azules y escarlata, de la base a la punta. Una luz direccional cálida, un contraluz frío, uniones doradas y reflejos en movimiento les dan profundidad a las caras de vidrio. Guarda el destello dorado brillante para el pago. Explica la transferencia con una sola cantidad.

## Guion de tomas

| Tiempo | Cámara y acción |
| --- | --- |
| 00–04 | Acércate a toda la multitud. El letrero promete un rendimiento del 100%. |
| 04–08 | Corta a una vista alta junto a Ben. Sigue su dinero hasta la base amarilla. |
| 08–12 | Voltea hacia Ada. El mismo fajo sube por la esquina de enfrente, ilumina la punta y hace un arco hacia ella. |
| 12–16 | Mira hacia abajo entre los dos inversionistas. Repite la transferencia en una sola línea para revelar de dónde salió el pago de Ada. |
| 16–20 | Baja la cámara mientras la pila de dinero se vacía. Unas grietas rojas siguen las uniones. Aléjate mientras los soportes se separan. |
| 20–24 | Corta a una vista arriba del impacto. Los billetes se dispersan, la punta roja cae entre los pedazos y la cámara se detiene en Ben. |

## Cómo adaptar la escena

- Edita `shots` para las dos líneas del título y la frase hablada. Conserva el espacio de separación en una de las líneas. Los capítulos, la narración y los subtítulos comparten los mismos seis tiempos de cuatro segundos. Si agregas una voz final, alinea las entradas con ella.
- En `frame`, cambia juntos el ángulo de la cámara y la posición del sujeto. En horizontal se usan acercamientos encontrados. En vertical, la pirámide queda arriba de los personajes y el zoom del lente se limita con las esquinas proyectadas de la base. Revisa el título y los subtítulos contra `st.safe`.
- Haz que el billete con faja se reconozca durante todo `cashflow`. Su recorrido de subida proyecta la misma esquina que se usa para construir la pirámide. Si cambias las proporciones, actualiza juntos `heights`, `radius` y las alturas de la transferencia.
- Los cuatro niveles se rompen en 16, 9, 4 y 1 pedazos. Los pedazos vecinos comparten el perfil de la fractura. Los parámetros de lanzamiento generados con semilla, la rotación, el contacto con el suelo y el rebote se calculan a partir del tiempo transcurrido en cada salto.
- Para la revisión visual, revisa el letrero inicial, el depósito de Ben, el destello de la punta, la transferencia directa, la base agrietada y los escombros en los segundos 0.5, 5.6, 9.45, 13.65, 18.85 y 21.5. Revisa los brillos del vidrio y las sombras proyectadas en el render WebGL del servidor.
