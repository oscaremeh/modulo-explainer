# Visualizador de planetas del espacio profundo
## Render de planetas del espacio profundo y divulgación espacial

**24 segundos · 30 fps · 16:9 y 9:16 · docu_drone**

Una luna cruza frente a Júpiter mientras su sombra corre delante de ella. Un corte a Saturno muestra una nave diminuta. Cuando la cámara se acerca, el punto brillante se convierte en una antena plateada. Su señal es lo último que se mueve antes del título.

### Decisiones visuales

Usa un sobrevuelo en CGI y una antena iluminada, colores de polvo fríos y cálidos tipo collage de archivo y letras blancas y delgadas. La secuencia de tomas sigue el viaje de la Voyager 1 más allá del borde del sistema solar.

Llena todo el cuadro con cielo. Deja que el borde del planeta se salga del cuadro cuando la cámara se acerca. Mantén la sonda fácil de ver contra el lado oscuro del planeta o contra un pedazo de cielo abierto. Usa el reflector brillante para guiar la mirada a través del corte seco en el segundo 10. Limita el texto en pantalla a los nombres de cada objeto y al título final.

### Color y luz

| Muestra | Uso |
| --- | --- |
| `#04060A` | Campo de estrellas entre las franjas de polvo |
| `#141C35` | Fondo azul frío detrás de la transmisión |
| `#404A57` | Neblina gris pizarra detrás de la antena |
| `#828377` | Gris ocre apagado en las nubes altas de Saturno |
| `#D5EEFD` | Luz del cielo reflejada y frentes de onda de radio delgados |
| `#563A3C` | Polvo color óxido alrededor del título |
| `#F5FCFD` | Texto blanco y los brillos más intensos del esmalte |

Mantén el lado nocturno lo bastante oscuro para que el borde del planeta se distinga contra el cielo. Solo el borde iluminado por el Sol lleva un brillo atmosférico fuerte. En Saturno, conserva el hueco entre los anillos principales y la cuña de sombra detrás del planeta. En la sonda, usa luz fría reflejada para resaltar las varillas y las carcasas de los instrumentos. Deja oscuro el hueco alrededor del alimentador de la antena.

### Plan de tomas

| Tiempo | Imagen y movimiento | Texto |
| --- | --- | --- |
| 0–5 s | La cámara avanza hacia Júpiter. Ío cruza el borde iluminado mientras la Gran Mancha Roja gira hasta quedar a la vista. | Júpiter e Ío |
| 5–10 s | Corte a una vista inclinada sobre los anillos de Saturno. La cámara se aleja del planeta mientras la Voyager pasa más cerca de la cámara. | Saturno |
| 10–15 s | Corte al reflector cóncavo. La cámara gira hacia su eje óptico y muestra la estructura y la plataforma de cámaras. | Antena de alta ganancia |
| 15–19.5 s | Se invierte el ángulo de vista. Cuatro frentes de onda pálidos salen de la antena mientras la sonda se aleja contra el polvo azul. | Deja libre la transmisión. |
| 19.5–24 s | Corte a un fondo más cálido. Deja que primero se acomode el título, con letras muy espaciadas, y luego presenta el lugar. | VOYAGER 1 / Interstellar space (espacio interestelar) |

La forma de la sonda, los patrones de las nubes, las distancias de los sobrevuelos y la velocidad de la señal son ilustrativos. Trata las nebulosas como un fondo de documental. La secuencia resume el viaje y no describe efemérides ni un registro real de radio.

### Tipografía y encuadre

- Pon los nombres de los objetos en Avenir Next Regular con un borde oscuro delgado. Usa Optima con espaciado amplio para el título. Si esas fuentes no están, ambas caen en fuentes sans serif locales.
- En horizontal, usa la esquina inferior izquierda para los nombres de los planetas y el espacio abierto a la izquierda del reflector para la etiqueta de la antena. Deja el título final centrado dentro del área segura.
- En vertical, inclina más los anillos de Saturno, haz que Ío entre por la izquierda y mueve la sonda en una diagonal que sube. Deja la etiqueta de Júpiter debajo del planeta. Sube las demás etiquetas por encima del objeto para que no choquen con el arco inferior de los anillos ni con las varillas largas de la antena.
- Registra todo el texto con `st.drawText`. Los cambios de tamaño pasan por `maxWidth`. Prueba el título completo con la línea de apoyo visible, incluso con las fuentes de respaldo.

### Implementación y revisión

El renderizador local de Three.js dibuja un shader de cuadro completo y un modelo en perspectiva dentro del canvas del escenario. Guarda en caché una textura de nubes o de nebulosa por cada toma activa. La posición de la cámara, la iluminación, el tránsito, la profundidad de los anillos y la posición de los frentes de onda se calculan a partir del tiempo pedido del escenario. La caché se puede reconstruir en cualquier corte. Las texturas del cielo y del reflector usan generadores con semilla.

Cambia los tiempos de corte en `chapters`, los recorridos de cámara en `frame` y la posición del texto en `lettering`. Mantén las señales de sonido en los metadatos del escenario sincronizadas con su corte o su transmisión. Usa el servidor del repositorio con `?aspect=16:9&capture=1` o `?aspect=9:16&capture=1`. Revisa el borde en movimiento a los 2.5 s, cómo se tapan los anillos a los 7.5 s, las sombras de la antena a los 12.5 s, los frentes de onda a los 17 s y el título completo a los 22 s. Recorre la línea de tiempo hacia atrás a través de un corte para confirmar que vuelve la misma composición.
