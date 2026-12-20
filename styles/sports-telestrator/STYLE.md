# Telestrador deportivo · Juego de posición

**24 segundos · 30 fps · 1920×1080 o 1080×1920 · minimal_pad**

¿Puede un extremo crear un gol sin tocar el balón? Sigue al siete azul marino. El extremo
jala al cinco carmesí lejos del centro y le deja al diez un pase limpio hacia el nueve.
Mantén los mismos números de playera, la misma dirección de ataque y las mismas marcas
de la cancha durante toda la jugada.

## Arte

La portada abre con un entrenador ilustrado genérico (gorra roja, pelo oscuro en la nuca y barba
corta, sin parecido con una persona real), cielo menta, campo de entrenamiento al fondo y letrero
amarillo. La jugada táctica y el acomodo de la cámara son originales de esta demo.

- **Portada**: sombrea la cara con planos lisos de rosa, sombra tostada y malva. Guarda
  las líneas de tinta más finas para los ojos, las cejas y la boca. Deja el cuello en azul
  marino oscuro. Mueve el retrato del frente y el horizonte lejano a distinta velocidad.
- **Letras**: imprime una sola instrucción corta en negro sobre una franja amarilla de
  esquinas rectas (`#FFDA59`). Haz las mayúsculas altas y gruesas, con huecos interiores
  cerrados. Usa un picado de tinta fijo y anillos de tinta rotos. El alfabeto de títulos en
  `letters` tiene los glifos que usa este video. Agrega los trazos de cualquier letra nueva
  antes de cambiar el texto.
- **Cancha**: pasto esmeralda recién cortado (`#2BCE7D`) con sombra verde oscuro (`#128455`),
  gis blanco cálido (`#FFFEF2`) y la sombra diagonal del techo. Aunque el título tape parte
  de la imagen, la cámara debe seguir mostrando el balón y la presión sobre él.
- **Jugadores**: el azul marino ataca y el carmesí (`#ED3651`) defiende. Usa bordes crema,
  costados sombreados y una sombra proyectada corta. Mantén los números derechos. Dale al
  balón blanco con negro su propia sombra para que se lea su altura en el remate.
- **Plumón**: una línea punteada verde lima (`#F5FF40`) sigue al que corre. Una línea punteada
  carmesí sigue al marcador. Una línea lima continua lleva el pase. Una cuña translúcida
  muestra el carril de pase, incluso mientras el cinco todavía lo tapa. La pausa oscurece
  el pasto e ilumina a los jugadores importantes uno por uno.

## Lista de tomas

| Tiempo | Cuadro | Acción y sonido |
| --- | --- | --- |
| 0–3.2 s | Juego de posición (*Positional Play*) | Abre con la portada ilustrada completa. Cae un sello mientras las letras se acomodan. |
| 3.2–7.2 s | Mantén la amplitud (*Hold the width*) | Sigue a los diez jugadores hacia la portería. Encierra en un círculo al siete y luego dibuja el pase bloqueado del diez hacia el cinco. |
| 7.2–11.4 s | Arrastra al marcador (*Draw the marker*) | Corte tipo obturador a una pausa cerrada con cuatro jugadores. Traza la carrera del siete, la reacción del cinco y el espacio detrás del cinco. |
| 11.4–15.6 s | Abre el carril (*Open the lane*) | Regresa a la toma abierta. El siete se adelanta, el cinco lo sigue y el diez suelta el balón en 14.4 s. |
| 15.6–20.4 s | El remate (*The finish*) | Baja la cámara detrás del nueve, mirando hacia la tribuna. El portero da un paso al frente. Disparo en 17.2 s, la red se estira en 18.15 s y la afición se levanta con la campanita. |
| 20.4–24 s | La carrera señuelo (*The decoy run*) | Corta a una vista desde arriba y repite la misma jugada. Deja visibles las dos rutas punteadas y regresa la luz al siete. |

El escenario lleva la narración, las marcas de cada frase y los efectos de Foley. El texto
visible es la portada, las instrucciones de cada toma y los números de las playeras. No
pongas marcadores extra, tarjetas de estadísticas ni barras de capítulos en la imagen.

## Cámara y acomodo

La cámara en perspectiva local de Three.js proyecta una cancha medida en metros. La X positiva
apunta a la portería, la Y es la altura y la Z cubre el ancho. La pasada de Canvas entinta la
geometría proyectada, incluidos los hilos de la red y las gradas. Usa la misma cámara para el
gis, los jugadores, el plumón y el balón. La distancia de enfoque sigue el rango vertical en
`rig`. El reloj de la toma controla el movimiento, incluida la reacción de la afición y el rebote de la red.

- **Horizontal**: pon el retrato a la izquierda, centra el título sobre los dos tercios de la
  derecha y ataca hacia la derecha. Ancla los letreros posteriores al margen seguro izquierdo.
- **Vertical**: apila las dos líneas del título arriba del retrato. Gira la cancha para que
  la jugada avance hacia arriba y centra los letreros en la parte de arriba. Vuelve a componer
  la toma del remate detrás del delantero en los dos formatos.
- **Legibilidad**: registra cada bloque de palabras con contorno usando su rectángulo real
  de impresión en `st.frameTexts`. Usa `st.drawText` para cada número de playera.
  Revisa el balón contra el nueve cuando llega el pase, las puntas de flecha cerca de la
  línea de banda y el espacio libre del título arriba del entrenador. Revisa la pose final
  además de los cortes. El mismo salto de tiempo debe dar siempre la misma imagen.
