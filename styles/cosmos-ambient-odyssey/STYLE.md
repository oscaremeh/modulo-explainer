# Odisea cósmica ambiental

Usa el centro blanco de una esfera como punto de giro para un viaje entre escalas. El borde azul de arriba se lleva casi toda la luz. La mitad de abajo casi desaparece en el negro y solo deja destellos cortos color cobre. Mantén ese desequilibrio aunque la cámara se mueva.

| Tiempo | Imagen y movimiento | Texto y escala |
| --- | --- | --- |
| 0–5.5 s | Acércate despacio a una cáscara translúcida sobre una cuadrícula azul deformada. Gira las filas de luz cercanas y lejanas para que se crucen entre sí. | Apila tres líneas blancas y gruesas arriba a la izquierda. En vertical, baja la esfera debajo del titular. |
| 5.5–13 s | Haz coincidir el centro con el abultamiento cálido de una galaxia. Inclina la cámara a lo largo de dos brazos espirales azules con nudos rosas donde nacen estrellas. | Fija una sola línea de etiqueta fina a un brazo, en el espacio del modelo. |
| 13–20 s | Vuela entre cúmulos dorados siguiendo filamentos que se ramifican. Deja que el espacio oscuro entre ellos se agrande. | Señala un cúmulo y luego el vacío. Desvanece cada etiqueta antes de la siguiente. |
| 20–24 s | Aléjate hasta ver toda la cáscara. Suaviza la cuadrícula y deja que el borde se asiente antes de medirlo. | Haz que los extremos de la barra del diámetro coincidan con el borde proyectado. |

**Render.** Una proyección de cámara de Three.js con semilla alimenta dos buffers de Canvas. El buffer de tamaño completo guarda las estrellas nítidas y una capa a un cuarto del tamaño reparte la luz en el gas de alrededor. Recompón la imagen según el lado corto de cada formato. Mantén cada texto dentro del área segura del escenario y acepta `?nocap=1` para sacar una imagen limpia.

**Sonido.** Deja espacio para un narrador tranquilo sobre una mezcla baja de `editorial_pulse`. Guarda los barridos suaves para los cambios de escala y el timbre para el regreso.

**Escala.** La esfera marca el límite de lo que podemos observar. El vuelo es ilustrativo y cambia de escala entre tomas.
