# Expediente minimalista color obsidiana
## Expediente oscuro y minimalista en espacio 3D

[El descanso de la escalera en George Yard](demo/index.html) · [Metadatos](style.json)

Un borde rojo alrededor de un retrato grabado ilustrativo (una figura inventada, no el retrato de Martha Tabram) se convierte en el contorno de un edificio y luego en una escalera. Dos testigos pasan por el mismo descanso con 75 minutos de diferencia. La cámara regresa al grabado mientras el informe de la investigación describe lo que el primer testigo alcanzó a ver.

### Plan de tomas

| Segundos | Cámara y acción |
| --- | --- |
| 0–4.5 | Abre en el grabado. Mueve la imagen a un lado mientras aparecen el nombre y la fecha. Deja que la cámara avance otro tres por ciento. |
| 4.5–9 | Corta a una vista en diagonal del plano de George Yard. Sigue la línea ámbar hasta la entrada. La planta del edificio se levanta y muestra en el plano dos tramos de escalera. |
| 9–14 | Corta a una luz de día pálida. Gira en arco hacia el frente abierto mientras se separan los cuatro pisos. Deja el cubo rojo de la escalera al centro. |
| 14–19.5 | Mira hacia abajo dentro del corte. El ala este se reduce hasta sus líneas de cimentación. Deja la línea guía pegada al descanso mientras el testigo cambia de Crow a las 03:30 a Reeves a las 04:45. |
| 19.5–24 | Regresa al grabado, ahora en un marco blanco como gis. Haz aparecer el informe línea por línea, con la frase final en rojo deslavado. |

### Materiales y tipografía

- El fondo de archivo es un neutro `#101010`. El grabado tiene un borde de papel irregular, fibras de grano fijas y un grano de película ligero aparte, muestreado a 30 fps. Guarda `#EAE9E5` para el papel y el texto más claro.
- Lleva un solo elemento en bermellón `#D83D43` a lo largo de los cortes. Deja los arcos del plano en cian apagado `#98B7BA` y la línea de llegada en ámbar `#C7AD79`.
- Empieza el yeso en `#C9CDD0`. Una luz principal alta y rasante proyecta sombras reales a través de los marcos de las ventanas. Un rebote rojo ilumina el descanso. Deja el centro nítido y suaviza las orillas de cerca y de lejos.
- Pon el nombre en una sans serif ligera con espaciado. Usa una serif cursiva para las fuentes, mayúsculas romanas espaciadas en el marco y números de máquina de escribir para los testimonios. Durante la captura, deja el resto del cuadro sin gráficos del reproductor.

### Adaptación y revisión

El escenario dura 720 cuadros a 30 fps con el fondo `docu_drone`. Todos los movimientos usan el tiempo absoluto de la toma. Si cambia el edificio, cambia juntos el rig de la cámara y el plano compartido de 18 × 9. Los tamaños, las calles vecinas, la línea de llegada, el número de pisos y la distribución de los cuartos son ilustrativos. No establecen la ruta de ningún testigo ni las medidas históricas del edificio.

En horizontal, el grabado y las pruebas van lado a lado. En vertical, el grabado sube, la cita va abajo del marco, la cámara se aleja del edificio y las horas quedan arriba de la escalera. Las dos versiones registran el texto con `ExplainerStage.drawText`.

Las imágenes fijas útiles para la revisión del anfitrión son 2.7 s (identidad), 8.4 s (plano), 13.3 s (pisos), 15.3 s y 18.9 s (etiquetas de los testigos) y 22.7 s (marco y cita). En los dos formatos, revisa las sombras de la escalera, que la línea esté bien pegada y el borde blanco contra el fondo oscuro.

### Notas sobre las fuentes

La demo no incrusta ninguna imagen. El grabado es una figura inventada que se dibuja en código con líneas de tramado y trazos de plumilla, igual que los marcos de papel, la tipografía, el plano, la arquitectura y los movimientos de cámara. Si adaptas la plantilla, cambia el dibujo del grabado en el bloque `print`.

La fecha, el lugar y las horas de los testigos siguen los informes publicados de la investigación. La frase final viene de la nota del 10 de agosto de 1888 en *The Times*, que cuenta el testimonio de Crow en tercera persona.
