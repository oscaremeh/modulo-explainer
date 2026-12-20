# 26 · Golpe en línea de tiempo dividida

**Los diez segundos antes del aterrizaje** · 24 segundos · 30 fps · 720 cuadros

Un sedán dorado frena debajo de una ventana en arco. El espectador ve el salto dos veces: primero suspendido en el aire y luego en tiempo real, desde dos puntos de vista que se van juntando. Los tiempos y la secuencia del pasajero son una puesta en escena ficticia para esta demo.

La demo construye su propia geometría y no usa cuadros de video incrustados.

## Cómo construir la toma

- **Compón en diagonal.** Pon la cámara arriba de la calle, mirando hacia abajo desde la derecha hacia la fachada. Haz que la banqueta vaya de arriba a la izquierda hacia abajo a la derecha. En la toma abierta inicial, deja la ventana, la figura que cae y el coche a la izquierda, con un plano amplio de piedra libre para el titular.
- **Dale a la luz algo donde rebotar.** Hunde la abertura, bisela el marco de la ventana y deja que la hoja proyecte una sombra que se mueve. Usa una luz principal cálida y direccional, un contraluz frío, una textura mineral fina y una viñeta oscura. Unas franjas delgadas de reflejo deben recorrer el techo, el vidrio y el cromo mientras se mueve el lente.
- **Guarda el naranja para la persona.** Contra la piedra caliza clara y el vidrio casi negro, una sola figura naranja lleva la acción. El contorno de codos, rodillas, manos y zapatos debe leerse incluso en tamaño miniatura. Desvanece el brillo cuando el pasajero entra a la cabina.
- **Recorta el campo rojo a la medida de las palabras.** Pon mayúsculas blancas y gruesas sobre dos franjas bermellón pegadas. Calcula el tamaño de las dos líneas a partir de la más larga y centra la franja más corta. La flecha blanca curva señala primero a la persona y al final a la ventana vacía. Que su cola no toque la segunda línea.

| Material | Color |
| --- | --- |
| Piedra caliza y molduras claras | `#C5B8A4` · `#F5EBD6` |
| Ventana profunda y dorado reflejado | `#17232B` · `#EAB565` |
| Figura, campo del texto y letras | `#FF560B` · `#F32809` · `#FFFFFF` |

## Edición y sonido

| Segundos | Imagen | Marca de sonido |
| --- | --- | --- |
| 0–4 | Órbita alrededor de la figura en el aire, en cámara superlenta. “NEVER SEEN AGAIN” (“NUNCA MÁS SE LE VIO”) apunta de regreso al salto. | Obturador y luego un silbido hacia el flashback |
| 4–7.6 | Flashback a “10 SECONDS EARLIER” (“10 SEGUNDOS ANTES”). Sigue la parrilla y la llanta delantera mientras se acerca el coche. | Sello |
| 7.6–12.8 | Divide el cuadro. La hoja de la ventana se abre mientras el coche frena. Un solo reloj hace la cuenta regresiva en décimas. | Pestillo y un tic por segundo |
| 12.8–14.5 | Regresa a una sola vista de la calle. Sigue la caída hasta el techo y luego deja que la suspensión se asiente. | Ráfaga de aire y golpe grave en el segundo 14 |
| 14.5–19 | Sigue al pasajero hasta el pavimento, alrededor de la llanta trasera y hacia dentro del coche. Deja la imagen sin texto. | Pisada, pestillo y portazo |
| 19–24 | Sigue la parte trasera del coche. En el segundo 20.9, regresa a la toma abierta y sube con grúa hasta la ventana vacía. | Silbido de salida |

La música es `docu_drone`. Los metadatos del escenario llevan un borrador de narración y marcas de efectos de sonido (Foley) con código de tiempo para el armado del video.

## Acuerdo de cámara y diseño

La demo usa un solo mundo de Three.js y una cámara ortográfica. Cada vista define su propio alcance, centro de proyección y área visible. Durante la división, las dos cámaras toman la misma pose, el mismo giro de llantas, los mismos ángulos de puertas y el mismo mapa de sombras. Calcula cada transformación a partir del tiempo del escenario, para que al saltar al cuadro 420 las suelas caigan en el techo y el reloj marque cero.

| Formato | Apertura | Vistas sincronizadas |
| --- | --- | --- |
| 1920 × 1080 | Titular a la derecha de la figura | Ventana a la izquierda, calle a la derecha, reloj centrado sobre la unión de arriba |
| 1080 × 1920 | Titular arriba del arco, sedán debajo de la figura | Ventana arriba, calle abajo, reloj sobre la unión del centro |

Usa `st.isPortrait` para el encuadre y `st.safe` para el texto. Mide la fuente activa antes de pintar las franjas rojas. Manda cada palabra y cada dígito del reloj por `st.drawText` para que queden en el registro de límites del escenario. Conserva todo el lienzo en los dos formatos.

Para la revisión visual, compara la silueta y la flecha en el segundo 2, las dos vistas en el segundo 11.9 y la distancia de las llantas en el segundo 14, en los dos formatos. Revisa el regreso a la ventana vacía después de que se cierra la puerta.
