# Reconstrucción 3D completa de un monumento antiguo

[Demo](demo/index.html) · 24 segundos · 30 fps · 16:9 y 9:16 · `minimal_pad`

## Dirección

Recorre la arquitectura desde el tamaño de una teja hasta el tamaño de la ciudad. La toma aérea muestra lo largo de la columnata. Un corte a la altura de los ojos convierte el extremo lejano en una fachada completa. Dentro de la sala, las columnas cercanas salen de cuadro mucho más rápido que la figura de bronce que está detrás de las puertas. Mantén esa figura en el eje óptico.

Los edificios, las esculturas, el paisaje y los movimientos de cámara son interpretaciones procedurales originales. La distribución y los colores pintados son ilustrativos; no pretenden tener precisión arqueológica.

## Plan de tomas

| Segundos | Cuadros, inclusive | Vista | Indicación de cámara |
| --- | --- | --- | --- |
| 0–5 | 0–149 | Partenón | Baja junto al costado largo. Deja ver al mismo tiempo la cumbrera del techo, los escalones y el frente de ocho columnas. |
| 5–9.5 | 150–284 | Frontón oriental | Acércate desde un poco fuera del eje y baja la mirada. Deja que el relieve pintado y las puertas cerradas queden simétricos. |
| 9.5–14.5 | 285–434 | Sala | Corta a una sombra fresca. Avanza hacia la puerta del otro lado. Usa las dos hojas con clavos de bronce para enmarcar la luz del día y la estatua al fondo. |
| 14.5–19 | 435–569 | Erecteion | Pasa junto al olivo hacia las seis figuras que sostienen el pórtico. Mantén el techo principal y el pórtico a alturas distintas. |
| 19–24 | 570–719 | Cerámico | Baja en diagonal hacia el patio de la puerta. Sigue el camino claro entre cuatro torres cuadradas. |

Corta directo de una vista a otra. Dentro de cada toma, la cámara interpola la posición del ojo, el punto al que mira y el campo de visión, con una mezcla de movimiento lineal y smoothstep. La arquitectura no se mueve. La música de fondo debe seguir tranquila en los cortes.

## Luz y superficies

Estos son **colores de pantalla** aproximados, tomados del JPEG de referencia. Los colores de las mallas compensan la luz direccional, el relleno del cielo y la sombra.

| Detalle del cuadro | Objetivo | Construcción |
| --- | --- | --- |
| Mármol a la luz del día | `#EEF2F5` | Columnas que se angostan con 20 estrías cóncavas, capiteles con anillos, tejas sobrepuestas una por una y vetas minerales sutiles |
| Cielo bajo y cerros | `#C4DBF2` · `#9094C0` | Franjas de nubes claras en una esfera de cielo y dos capas de cerros suavizadas por la niebla de distancia |
| Terraza | `#9D8F75` | Tierra ocre manchada, polvo ligero en el camino y pequeñas sombras de contacto bajo la base de las columnas |
| Friso pintado | `#312429` | Alterna triglifos azul profundo con metopas rojas. Guarda el dorado y el bermellón más fuertes para los detalles del relieve. |
| Puertas abiertas y piedra en sombra | `#3E2512` · `#483B46` | Veta vertical de madera, paneles hundidos, remaches de bronce y columnas interiores en gris violeta apagado |

Usa un solo sol direccional cálido y un relleno hemisférico frío. Conserva el detalle bajo la cornisa y a lo largo de los escalones. Los edificios comparten geometría instanciada según el material. El mapa de sombras del sol se actualiza cuando cambia el sitio activo. Si agregas objetos que se muevan, recalcúlalo en cada pose que cambie.

## Encuadre y tipografía

- **1920 × 1080** usa el lado largo del templo y una cámara frontal baja, casi centrada.
- **1080 × 1920** mira a lo largo del eje largo desde más arriba, se aleja para mostrar la fachada completa y sigue el camino en vertical en la puerta. Ajusta el riel `tall` por separado de `wide`.
- Cada punto final de cámara en `shots` guarda la posición XYZ del ojo, el XYZ del objetivo y el campo de visión vertical en grados. Los tiempos de corte van en segundos. Si cambias los tiempos, actualiza también los capítulos del escenario.
- Al presentar cada sitio, pon el griego arriba del inglés, en Arial blanca y negrita, con una sombra oscura pequeña. Ancla las dos líneas base abajo a la izquierda de `st.safe`. No pongas texto sobre la fachada ni en la sala.
- Llena el cuadro con el mundo. No incluyas en la captura marcas de agua, barras negras, tarjetas de título ni elementos de interfaz.

## Revisión en el servidor

Sirve desde la raíz del repositorio. Agrega `?capture=1&aspect=16:9` o `?capture=1&aspect=9:16` a la URL de la demo. Salta a los segundos 1.0, 7.5, 10.2, 13.8, 16.6 y 21.8 para comparar la toma aérea, la fachada, las dos etapas del recorrido interior, el pórtico y la puerta. Revisa que el techo no parpadee, que la silueta de la puerta tenga contraste y que las dos líneas de cada nombre de lugar queden dentro del área segura.
