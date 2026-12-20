# Tecnología 3D y escala cósmica

Saltos de la ciencia de frontera y escalas del espacio en 3D · [Más allá de las nubes](demo/index.html) / Sobre el mar de nubes

Un avión de investigación pulido refleja el sol arriba de un banco de nubes. Un cambio de escala convierte ese destello en una protuberancia solar y luego en el centro luminoso de una galaxia. Una Tierra pequeña le da al público una medida conocida antes de que la cámara deje el Sol.

La demo usa geometría original y texturas procedurales. La secuencia de aviación es ficticia: el avión lleva una librea civil genérica, sin insignias, letras ni números.

## Guion de tomas

| Segundos | Cámara y acción | Indicación de luz |
| --- | --- | --- |
| 0–4.4 | Sigue al avión desde el frente en diagonal hasta verlo de costado. Deja que el ala cercana barra las cimas de las nubes. | Cielo frío en la parte de arriba del fuselaje, reflejo cálido del suelo bajo la cabina. |
| 4.4–8.8 | Corta al lado contrario. Gira hacia la nariz mientras una sección angosta en cian pasa sobre el fuselaje. | Ilumina las hélices por detrás y lleva el destello del ala a una transición cálida. |
| 8.8–14 | Aléjate de los arcos de plasma que suben. Haz entrar la Tierra junto con su etiqueta. | Cielo negro, borde rojo profundo y filamentos con centro blanco amarillento. |
| 14–19.4 | Atraviesa el disco de estrellas inclinado hasta que se vean las dos capas que lo rodean. | Un centro blanco dispersa la luz en polvo violeta y nudos cian. |
| 19.4–24 | Corta a un horizonte azul tenue y deja que la cámara casi se detenga. | Deja oscuro el centro para la comparación final. |

Usa el fondo `docu_drone`. Los tiempos de los capítulos y del Foley están en el constructor del escenario. Haz el primer corte seco y guarda las dos transiciones de luz para los cambios de escala.

## Color y tipografía

- Combina el gris nube `#525E69` con la bruma alta `#CFD4C4` y el plateado con sol `#F9F6E8`. Refleja el horizonte a lo largo del fuselaje curvo. Deja el esquema en movimiento pegado a su superficie.
- Arma el borde del Sol con `#B1110C` y `#E87F36` sobre negro. Conserva huecos oscuros entre los filamentos aun en el punto de más brillo.
- Lleva `#483C6C` y `#3D84B2` al campo abierto. Reduce la última capa a un borde tenue de `#112732`.
- Usa una sans serif ligera y espaciada junto a la Tierra y una letra blanca, pesada y condensada para la frase final. Deja las dos sobre la imagen, sin paneles de fondo ni títulos fijos. Todo el texto pasa por `st.drawText`.

## Controles de cámara y escala

- La cámara local de Three.js proyecta las mallas del avión. La demo sombrea sus superficies visibles en un búfer de profundidad por software. Las coordenadas de las estaciones controlan las uniones y el escaneo, y los ejes proyectados de los rotores controlan los arcos del obturador.
- Si cambias el avión, cambia juntos `span`, `az` y `el`. En vertical, se usa un punto de vista más alto y la cámara se inclina para que las alas crucen en diagonal el cuadro alto.
- El Sol y la Tierra comparten el factor de zoom y una proporción de radios de aproximadamente 109 a 1. El marcador de la Tierra solo compara tamaños. Su posición no representa la distancia de la órbita. Las capas posteriores son ilustraciones conceptuales.
- En vertical, pon la Tierra arriba del plasma y divide la conclusión antes del signo de comparación. En horizontal, pon la Tierra arriba a la derecha y deja la conclusión en una sola línea. Ajusta el texto a `st.safe` en cualquier orientación.
- Haz que las semillas y las funciones de cámara no dependan del historial de reproducción. Prueba un salto hacia atrás a través de cada corte, además de la reproducción normal. La demo dura 720 cuadros a 30 fps, en 1920×1080 o en 1080×1920.
