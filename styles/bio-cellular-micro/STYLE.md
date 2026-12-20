# Anatomía clínica y cortes celulares

**Dentro del páncreas** dura 24 segundos a 30 fps. La cámara empieza fuera de los órganos digestivos, entra a un grupo de células secretoras y luego sigue el jugo pancreático hasta el duodeno. Las seis tomas comparten una luz principal cálida, brillos de tejido húmedo y la misma orientación: la cabeza del páncreas siempre del lado izquierdo de la pantalla.

## Dirección visual

En la composición inicial, un hígado grande color rojizo llena la parte de arriba a la izquierda. El estómago rosa cruza por encima de un páncreas pálido con lóbulos finos. El duodeno se curva alrededor de la cabeza del páncreas. Vasos rojos y azules se pierden hacia el bazo, a la derecha. Deja espacios abiertos entre los órganos para que el fondo azul claro separe sus siluetas. Llena todo el cuadro, sin barras negras.

Deja libres de texto los primeros 1.45 segundos y luego nombra una estructura a la vez, en sans serif blanca y en negritas, con una línea guía fina. Al aislar lo microscópico, conserva los colores del tejido y usa el dorado para seguir la secreción cuando cambia la escala.

| Color | Uso |
| --- | --- |
| `#CDE7FA` | Fondo frío con un centro blanco suave que se desvanece en azul |
| `#9F4225` | Hígado, con la parte de abajo más oscura y una fisura hundida |
| `#F2ACA3` | Estómago y duodeno con reflejos blancos angostos |
| `#EBC184` | Lóbulos irregulares del páncreas con uniones sombreadas |
| `#922E48` | Bazo, ramas finas de arterias y sombras cálidas del tejido |
| `#414990` | Vasos profundos detrás de la glándula |

## Plan de tomas

| Tiempo en segundos | Cámara y acción | Etiqueta |
| --- | --- | --- |
| 0–4.5 | Presenta el abdomen. La cámara avanza hacia la cabeza del páncreas mientras el estómago empieza a girar hacia arriba alrededor del píloro. | Páncreas |
| 4.5–8.5 | Corte a una vista oblicua. La cámara avanza hacia el cuerpo de la glándula hasta que las uniones entre lóbulos dominan la imagen. | Lóbulos |
| 8.5–13.5 | Corte a un ácino visto en sección. La cámara rodea la abertura central. Los núcleos violeta quedan cerca de la base ancha de cada célula, y los gránulos dorados, cerca de la punta angosta. | Células acinares, luego Luz |
| 13.5–18.5 | Regresa al mismo órgano con la superficie abierta. La cámara avanza a la izquierda por el conducto que se ramifica mientras pequeños marcadores se juntan. | Conducto pancreático |
| 18.5–21.5 | Sigue la curva hacia los pliegues de la mucosa. Mantén a la vista al mismo tiempo la salida y el intestino que la recibe. | Duodeno |
| 21.5–24 | Corte de regreso a la glándula completa; la cámara se aleja mientras el estómago se acomoda. Termina en una vista limpia. | Páncreas |

Las superficies cortadas, el tamaño de los marcadores y su movimiento son esquemáticos. Los marcadores solo indican hacia dónde va el flujo. En la vista celular, la luz del ácino se ve más grande para que se note.

## Cómo armar y adaptar la escena

- Usa el import map local de Three.js. Dibuja la capa WebGL transparente dentro del canvas del escenario antes de trazar las líneas guía. Así todo el cuadro queda disponible para la captura del canvas.
- Define los perfiles de los órganos en el campo de referencia de 480 × 270. El rango vertical visible va de 45 a 315. La profundidad positiva apunta hacia la cámara. Recorre anillos elípticos a lo largo de una spline y vuelve a muestrear su superficie para sacar los vasos pequeños que se ramifican.
- Usa sombras direccionales, una contraluz fría y un rebote cálido desde abajo. Deja los reflejos amplios en el hígado y más cerrados en el tejido liso del intestino. Guarda el relieve fino solo para el páncreas. Revisa los brillos en las superficies que se mueven cuando la cámara cruza la luz principal.
- Calcula el movimiento a partir del tiempo del escenario. Genera una sola vez, con semillas fijas, la textura de poros, el relieve de los lóbulos y la posición de los gránulos. Vuelve a calcular la cámara, la transformación de los órganos y la posición de los marcadores en cada salto de tiempo.
- En horizontal, mueve el origen de la línea guía entre las esquinas de abajo. En vertical, usa el área segura de arriba, un campo más angosto y una vista en diagonal hacia abajo por la glándula. Proyecta el extremo de la línea guía desde el modelo en movimiento. Registra cada etiqueta con `st.drawText` y limita su ancho con `st.safe`.
- Usa `editorial_pulse` debajo de la narración. Mantén cortos los sonidos de transición y guarda la campanita final para el regreso a la vista completa del órgano.

## Revisión en el host

Revisa la apertura en 0 s, el relieve de los lóbulos en 6.3 s, el ácino en 9.6 s, el conducto en 16 s, la salida en 20 s y el plano abierto de regreso en 22.9 s. En ambas orientaciones busca extremos de vasos sueltos, líneas guía rotas, brillos que borren el detalle del tejido y texto fuera del área segura.
