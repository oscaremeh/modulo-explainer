# Diorama estilizado de historia financiera
Escenas en miniatura de historia financiera y relatos de la bolsa · Bombay, 1992 · El recibo del banco

Una multitud mira cómo sube un precio. Dos banqueros se pasan una hoja de papel fuera de horario. Cuando un sello rojo anula el recibo, el presidente pregunta a dónde se fueron los valores.

Los personajes, el documento y la curva del mercado son ilustraciones de ficción. La gráfica solo indica hacia dónde va el precio. La película no afirma nada sobre una operación, un precio o una persona en particular.

## Dirección de arte

Usa contornos finos color sombra tostada, sombras angulosas en las solapas de los trajes, luz reflejada en la piel y fibras visibles en el papel. Que la profundidad se entienda por cómo se enciman las cosas y por cómo se mueven unas respecto a otras. La ciudad queda detrás de los marcos metálicos de la ventana. Los actores se paran entre el vidrio y la orilla cercana del escritorio. Deja un espacio entre sus caras para la lámpara colgante.

| Elemento | Color | Uso |
| --- | --- | --- |
| Tinta y noche | `#19191F` · `#1C2335` | Siluetas contra ventanas iluminadas |
| Teca y latón | `#614136` · `#AB7954` | Mesas, herrajes de las estaciones y la luz que cae de las lámparas |
| Marfil y verde | `#F9F2D9` · `#45635D` | Pantalla de proyección, línea del mercado y grabado |
| Fecha clave | `#FFFEFA` · `#C95356` | Números blancos con el último dígito en rojo y una sombra corta |

Usa letra sans serif gruesa solo para la fecha y la pregunta final. Pon el encabezado del banco en una serif tipo grabado. Deja la cinta de cotizaciones dentro de la cornisa. Cada lámpara de cotización es una flecha, para que el tablero del mercado no tenga cifras de relleno.

## Hoja de cortes

| Tiempo | Toma | Movimiento y sonido |
| --- | --- | --- |
| 0–4 s | Andén del tren | La cámara avanza entre el vapor. Aparecen los cuatro dígitos uno por uno, y el último cae en 1.2 s. |
| 4–9 s | Piso de remates | La cámara pasa junto a los operadores que festejan. La curva verde sube hacia la mano levantada y se queda en el pico después de la campanada en 7.3 s. |
| 9–14 s | Trato privado | Corte de la luz del día al añil. La cámara va de la lámpara colgante hacia el apretón de manos y el papel que está abajo. |
| 14–18.5 s | Inserto del recibo | La hoja marfil empata con un escritorio visto desde arriba. El sello entra por la derecha. Golpea en 16 s y luego se levanta para dejar ver la tinta. |
| 18.5–24 s | Junta del consejo | La cámara se aleja con la luz de la mañana. Sigue el gesto del presidente hacia el corredor vestido de café. La pregunta se queda en pantalla hasta el último cuadro. |

El escenario de 24 segundos corre a 30 fps. El renderizador recibe la base musical `editorial_pulse` y los efectos de Foley sincronizados por medio de los metadatos del escenario.

## Encuadre y adaptación

- **1920 × 1080** — Compón sobre una apertura amplia de cine, con un margen negro de 112 px en cada orilla horizontal. Deja las caras, el apretón de manos, la fecha y el sello dentro del área visible.
- **1080 × 1920** — Abre la apertura a toda la altura. Sube el horizonte de la ciudad y la luz, trae a los dos personajes que hablan al centro y arma el primer plano de abajo con el escritorio, el libro de cuentas y la pluma. Pon la fecha arriba de la pareja y la pregunta dentro de la zona segura de abajo.
- **Proyección** — Three.js proyecta cada plano paralelo con una sola cámara en perspectiva. Canvas dibuja los cuadros y las caras sombreadas del sello sólido. Calcula la cámara a partir del tiempo local de la toma cada vez que saltas a un tiempo. Mantén el eje de giro del sello y su marca en las mismas coordenadas del papel.
- **Ilustraciones** — Las cinco capas se dibujan en canvas al inicio de `demo/index.html`, sin imágenes externas: figuras planas de papel sobre una cuadrícula de 720 × 360. Las tres primeras (multitud, intercambio de papeles y junta) tienen fondo transparente. La cuarta junta las vistas de noche y de día de una ciudad genérica, una arriba de la otra. La quinta es el fondo del andén. Respeta esa distribución si cambias las ilustraciones.
- **Tiempos** — Edita los límites de los capítulos y los efectos de Foley juntos. Deja todo el texto legible en `st.drawText` para que el escenario pueda reportar sus límites ya transformados. Revisa el primer y el último cuadro de cada corte, el cuadro de contacto en 16 s y el sello ya levantado en 17.7 s.
