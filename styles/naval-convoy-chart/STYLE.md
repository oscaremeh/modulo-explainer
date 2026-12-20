# 121 · Carta náutica de convoy naval

**Estación** 05-business-maps · Negocios, dinero y mapas del mundo

Quien mira empieza detrás de un avión, ve la travesía en una carta náutica y luego baja a la altura de la cubierta para entender qué significó perder un barco. La última toma regresa al mismo mar inclinado. Los huecos entre las estelas cuentan la historia.

## Referencia y jerarquía visual

La demo no carga ninguna imagen externa, logo, cuadro de video ni recurso de red.

- Deja la esquina superior derecha para el bloque plateado **HI-71**. Sus cinco contornos tienen una extrusión oscura, un brillo angosto, un centro grafito y un segundo reflejo plateado cerca de la base. Mantén el título derecho aunque el horizonte se incline.
- Equilibra el título con un avión verde olivo y dos siluetas más pequeñas a la izquierda. Las alas llevan una insignia neutra (disco gris oliva con aro claro, sin bando identificable). Un alfiler cálido en la carta es el único rojo intenso antes de la escena nocturna.
- La luz entra entre las nubes un poco a la derecha del centro. El mar va de un horizonte pálido a azul pizarra y a un primer plano casi negro. La textura, los destellos y las estelas en forma de V distinguen el movimiento del agua del movimiento de la cámara.
- Usa mayúsculas condensadas color marfil, con mucho espaciado y un contorno claro, sobre un borde inferior sombreado. Las fechas van junto a una brújula. Deja derechas las etiquetas de la carta y une el número de escoltas, que va cambiando, con una línea guía fina.

| Color | Uso |
| --- | --- |
| `#121725` | Quilla, sombra y borde del título |
| `#454F65` | Mar abierto |
| `#B6B9C2` | Reflejos de acero y claros entre las nubes |
| `#F4EDDA` | Nombres, fechas y brújula |
| `#AB3026` | Alfiler y puertos |
| `#EBA755` | Detalles de la ruta, tonelaje y reflejo del fuego |

## Plan de tomas de 24 segundos

| Tiempo | Imagen y movimiento | Momento de la historia |
| --- | --- | --- |
| 0–5.5 s | Inclínate sobre la formación. El avión más cercano se aleja girando mientras el horizonte se mueve. | Presenta el código del convoy y la amenaza. |
| 5.5–11.5 s | Corte a vista cenital. Un grupo de cascos en movimiento sigue la ruta dorada. La línea punteada apunta hacia Manila. | Cinco escoltas se unen en Mako. El 18 de agosto, dos se regresan. |
| 11.5–18.5 s | Acércate al buque de pasajeros bajo una lluvia fuerte. Un destello corto a los 14.2 s da paso a humo que flota y reflejos rotos. | Identifica al **Teia Maru** y sus 17,537 toneladas de registro bruto. |
| 18.5–24 s | Regresa al ángulo del inicio con poca luz. Deja fijo el título mientras los rumbos de los barcos se separan. | El convoy se dispersa. |

Usa la pista del catálogo `docu_drone`. El escenario publica en `EXPLAINER_META.events` los tiempos de subida, obturador, ping, zumbido y golpe. Deja espacio para la narración entre los sonidos. El HTML trae la animación y la hoja de sonidos; la mezcla de audio la hace aparte el renderizador.

## Notas de producción

- Córrelo desde la raíz web del repositorio. El único módulo fuera de `/core/runtime/` es `three`, que se resuelve con el import map local. Three.js transforma los vértices del avión. Canvas pinta los paneles ordenados por profundidad, el aparejo, la carta y el texto sobre la misma superficie de captura.
- Todo valor que depende del tiempo se calcula a partir del segundo que se pide. Reconstruye las muestras con semilla en el mismo orden en cada salto. La placa de nubes y mar se genera una sola vez a resolución fija y se reutiliza al cambiar de proporción.
- Para otra travesía, edita juntos los arreglos de costa en orden longitud/latitud, las funciones compartidas `project` y `route`, las etiquetas de los puertos, las fechas de los eventos y el acomodo de las dos flotas. Respeta la diferencia entre la ruta ya recorrida y la proyectada. Revisa el espacio que ocupa toda la flota al pasar entre islas.
- En 1920×1080, pon el avión debajo del tercio izquierdo y el título dentro de la esquina superior derecha. En 1080×1920, centra las letras grandes debajo de la fecha y alarga la columna del convoy. El título pequeño de la carta se queda en la fila de la fecha. Recalcula cada composición con `st.isPortrait` y `st.safe`.
- Deja el texto normal en `st.drawText`. El título dibujado a mano registra una sola caja con `st.frameTexts`. Si cambias el texto, vuelve a revisar el contorno del título, la fecha, los nombres de los puertos, la línea guía y el pie a los dos lados de cada corte.

## Alcance histórico

La carta resume la travesía. Los cascos son representativos, la línea es esquemática y los tiempos en pantalla son decisiones editoriales. Las cifras de escoltas describen los cambios del grupo. El tonelaje bruto es de un solo barco y mide volumen cerrado, no peso.
