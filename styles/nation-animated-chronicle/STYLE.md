# Crónica animada de una nación

Una comedia de corte se convierte en un atlas histórico en movimiento. Dibuja el elenco, el vestuario, la escenografía y el mapa con trazos. Los cortesanos son personificaciones ficticias.

## Imagen y movimiento

- **0–4.5 s**: encuadra el mapa entre cortinas de terciopelo con pliegues profundos. Una peluca empolvada, sombreros de tres picos y una gorra con plumas les dan a las cuatro figuras siluetas distintas. Antes de cada movimiento de mano hay una mirada. Proyecta el atlas con una cámara en perspectiva de Three.js e inclina la hoja hacia el público.
- **4.5–19.2 s**: avanza por 1772, 1793 y 1795. Deja fija Varsovia mientras el azul de Prusia, el verde de Rusia y el ocre de Austria se extienden sobre la Mancomunidad carmesí. Un borde brillante en movimiento muestra cada traspaso. Una línea punteada conserva el contorno anterior. La regla marca los capítulos a intervalos iguales.
- **19.2–24 s**: un barrido blanco y rojo lleva la mirada a una bandera que se alza sobre Varsovia. Separa los techos, la torre del reloj y el cielo con efecto de paralaje. Termina con la fecha y el regreso de la independencia.

## Letras y sonido

Usa letras gruesas color marfil con un contorno de tinta oscura. En horizontal, deja al personaje que habla junto al atlas. En vertical, pon al personaje dentro de un pequeño retrato dorado arriba del mapa y arma los subtítulos en dos líneas cortadas según el sentido. Registra todas las letras en el registro de texto del escenario. Usa la música de fondo `docu_drone` con sonidos de páginas, golpes de sello y una campanita al final.

## Reutilización

La demo dura 24 segundos a 30 fps. Cambia juntas las fechas de los capítulos, las parejas de líneas de subtítulos y los arcos de las fronteras. Los polígonos vecinos reutilizan los mismos bordes en orden inverso. El tiempo, el grano con semilla y las poses calculadas definen cada cuadro.

Las fronteras son esquemáticas.
