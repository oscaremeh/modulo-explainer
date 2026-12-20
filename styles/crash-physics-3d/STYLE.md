# Trayectoria de vehículos en 3D y física de impactos

Dinámica de vehículos en 3D y simulación de choques · 06-science-3d

Un coupé amarillo roza la pared del túnel. Su esquina delantera se dobla, el frente se regresa cruzando el carril y unos conos sueltos siguen rodando por el camino. Dos repeticiones muestran cómo la dirección del golpe es distinta a la dirección en la que iba el coche.

## Apariencia y encuadre

Busca tomas de persecución con lente baja, pintura brillante y visibilidad que cambia. Los coches y el camino de **Golpe de refilón** son modelos originales hechos por código en Three.js, con parrilla genérica (una boca ancha y baja con lamas horizontales) y sin rasgos de ninguna marca real. La imagen va a sangre, de orilla a orilla, sin bandas negras.

| Elemento | Color de referencia | Tratamiento |
| --- | --- | --- |
| Coupé | `#D8E233` | Amarillo azufre, barniz transparente, vidrios oscuros, faros divididos y rines pulidos |
| Camino abierto | `#A8D3EA` · `#C4BDB7` | Cielo azul, concreto cálido, malla de alambre, textura en el pavimento y sombras duras |
| Túnel | `#24272B` · `#5A181F` | Asfalto carbón, tiras de luz fluorescente en el techo y charcos de luz roja alrededor de las calaveras |
| Contacto | `#FBF3B7` · `#A0E9CF` | Chispas muy calientes contra una flecha de fuerza color menta fría |

Deja la captura sin títulos, telemetría ni subtítulos. Las señales de dirección usan símbolos de flecha. Si agregas una etiqueta en una versión derivada, usa una sola línea corta en sans serif, registrada con `st.drawText` dentro de `st.safe`.

## Lista de tomas · 24 segundos a 30 fps

| Tiempo (s) | Posición de la lente y acción |
| --- | --- |
| 0–4.4 | La cámara va junto a la llanta delantera sobre una hilera de chevrones. Se adelanta cuando se abre la curva. |
| 4.4–8.4 | Corte a una vista baja de frente. La patrulla más cercana se empareja, y otra queda entre las dos, más al fondo. |
| 8.4–12.4 | La cámara sigue al alerón dentro del túnel. Suelta el acelerador, choca contra la barrera en 11.1 s y el movimiento de salida se hace más lento. |
| 12.4–18.4 | Vista hacia abajo desde debajo de las luces del túnel. Dos listones dorados dibujan la trayectoria. En 14.4 s, la flecha menta crece desde el punto de contacto. |
| 18.4–24 | Repetición del golpe en 19.6 s desde el nivel del camino. La cámara sigue la esquina dañada mientras el coche se desvía y vuelven a aparecer las luces de la patrulla. |

## Movimiento y reutilización

- En `demo/index.html`, `simulationTime(t)` convierte cada corte en segundos desde el contacto. Los tres cuadros de contacto comparten `u = 0`. Los modelos avanzan sobre Z positivo, con Y hacia arriba.
- `path(u)` da el desplazamiento lateral, el avance y el giro (yaw). Si cambias la trayectoria, cambia también el punto de contacto. La malla del listón usa la misma función. La flecha muestra la dirección de la reacción de la pared. Su largo no tiene escala de fuerza.
- La desviación, la suspensión y el daño en las láminas son aproximaciones hechas a ojo para que se vean bien. Los pedazos que salen volando usan condiciones de lanzamiento con semilla fija y arcos balísticos. Esta demo es ilustrativa y no trae datos de choques medidos.
- `direct()` cambia la distancia de la lente, el campo de visión y el punto de mira para vertical. Usa el centro óptico de la zona segura del escenario. Mantén la cámara de la repetición debajo del techo y revisa la esquina trasera de salida cada vez que cambies la trayectoria.
- Revisa la vista previa con el servidor del repositorio en `/styles/crash-physics-3d/demo/index.html?capture=1&aspect=16:9` o `?capture=1&aspect=9:16`. Usa `window.seekTo(seconds)` para inspeccionar cuadro por cuadro. Three.js viene del import map local. No hace falta descargar modelos, texturas ni fuentes.

Las imágenes fijas sugeridas para la plataforma, a 30 fps, son los cuadros **30, 201, 332, 360, 450 y 612**. Cubren la curva, la persecución, las luces de freno, la separación, el vector de contacto y la repetición desde abajo.
