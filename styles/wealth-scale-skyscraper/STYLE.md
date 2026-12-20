# ¿Cuántos cubos de un millón de dólares hacen mil millones?

Una torre de oro sube desde un pedazo de ciudad suspendido sobre la Tierra. Corte a la persona que está en su base. Cada cubo vale $1 millón. Para cuando la cámara regresa a la órbita, el espectador ya vio cómo contar la torre por pisos.

## Escala y secuencia

Una unidad de la escena mide cuatro metros. Es una convención visual para comparar cantidades de dólares. El oro le da a los cubos una superficie fácil de reconocer. Los cuatro terrenos son ejemplos independientes y comparten el mismo frente a la calle.

| Tiempo | Cámara | Conteo al final de la toma |
| --- | --- | --- |
| 0–3.2 s | La cámara se inclina hacia el pedazo de ciudad. La flecha roja señala la pila más alta contra el borde azul de la Tierra. | La apertura pregunta cuántos cubos hacen $1,000 millones. |
| 3.2–6.8 s | La cámara avanza a la altura de los ojos y pasa junto a un observador vestido de naranja. La regla mide en metros el cubo con el sello. | 1 cubo representa $1 millón. |
| 6.8–10.1 s | Empieza abajo y luego sube la cámara mientras cinco pares salen del pavimento. Ahora la regla cuenta pisos. | 2 × 1 × 5 = 10 cubos |
| 10.1–13.8 s | La cámara gira por la orilla izquierda para mostrar la segunda fila detrás de la primera. | 5 × 2 × 10 = 100 cubos |
| 13.8–18.6 s | La cámara sube con la torre que crece. Deja que la flecha pase por encima del techo mientras la cámara mira hacia abajo, sobre la cuadrícula. | 8 × 5 = 40 cubos por piso |
| 18.6–24 s | Corte de regreso a toda la ciudad. La marca de arriba dice **25 FLOORS** (25 pisos). | 40 × 25 = 1,000 cubos, o sea $1,000 millones |

## Dirección de arte

Encuadra un corte de terreno contra el planeta. La sección expuesta tiene calles, una zona de oficinas y una base de roca que se angosta hacia abajo. Una luz de contorno fría separa la ciudad del espacio. Una luz principal cálida y direccional resalta los biseles y proyecta sombras sobre el pavimento. Mantén legibles contra los dos fondos la cantidad en amarillo, el señalador rojo, el conteo blanco inclinado y la línea fina del perímetro.

En horizontal, deja el lado derecho para la cantidad y pon la comparación a la izquierda. En vertical, sube el titular arriba de la torre, pasa el señalador a la derecha de la regla y aleja la cámara. El conteo va debajo del tema principal. Todo el texto usa el registro de texto del escenario. El sello de dólar del cubo es un relieve dibujado.

## Edición y revisión

La demo dura 720 cuadros a 30 fps con la música `editorial_pulse`. Edita `shots` para los tiempos de corte y el texto, `lots` para el ancho, la profundidad y el número de pisos, y `direct` para el lente y el recorrido de la cámara. Las instancias se ordenan del techo hacia abajo, para que cada hilera salga al nivel de la calle sin estirar los cubos. Las texturas del fondo y la ciudad usan semillas fijas.

Para la revisión en el host, revisa la silueta en 1.5 s, al observador en 4.5 s, las pilas completas en 9.4 s y 13.2 s, el techo en 18 s y el conteo final de pisos en 22 s. Usa `?aspect=9:16&safe=1` para ver las guías en vertical o `?hud=1` para recorrer la línea de tiempo.
