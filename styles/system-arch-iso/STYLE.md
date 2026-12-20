# Diagrama isométrico de nube · system-arch-iso

El estilo es el de una guía de entrevistas de diseño de sistemas. Empieza con un mapa completo y fácil de leer. Sigue una solicitud a través de unos cuantos detalles ampliados y luego regresa al mismo mapa, para que el espectador note qué trabajo desapareció. La demo sigue dos lecturas del mismo perfil de usuario.

## Cómo dibujar el tablero

| Elemento | Tratamiento |
| --- | --- |
| Título | Franja negra (#050505), una línea verde menta de 16 px (#71E1BE) y texto blanco en negritas con solo la primera letra en mayúscula. Usa Arial o Helvetica Neue. Deja fijo el titular mientras se mueve la cámara. |
| Diagrama | Papel blanco con flechas de dirección oscuras y delgadas. Un contorno punteado agrupa los servidores de la API. Deja espacio libre alrededor de cada cruce. |
| Cliente | Muestra la misma silueta de perfil en una computadora de escritorio y en un celular, dentro de un panel verde menta. Reutiliza esa silueta cuando se escribe el registro. |
| Cómputo | Apila tres módulos azules por servidor. Dibuja las rejillas, el chip y las luces de estado en las coordenadas locales de cada cara. El verde menta marca el servidor elegido. |
| Almacenamiento | Dale a la caché una pila violeta de tres módulos de memoria con contactos dorados y un rayo en la tapa, y a la base de datos un cilindro azul con tapas elípticas. Usa íconos genéricos propios, nunca logos de productos reales. Usa bordes dorado cálido (#EED48B) para los componentes con nombre. |
| Tráfico | El azul va de salida, el rojo marca un fallo de caché y el verde lleva la respuesta exitosa. Muestra la dirección con puntas de flecha y el estado con palabras, para que el color no sea indispensable. |

Mantén el mapa en el espacio de la pantalla. Para el hardware, usa la cámara ortográfica local de Three.js y proyecta las esquinas de cada sólido en Canvas. El frente, el costado y la tapa usan degradados distintos bajo una luz principal desde arriba a la izquierda. Un brillo delgado sigue a la cámara. Las sombras de contacto se quedan en el tablero cuando las piezas se separan. Mantén los nombres de los servicios en horizontal y fuera de los volúmenes proyectados.

## Lista de tomas · 24 segundos a 30 fps

| Tiempo | Encuadre y acción |
| --- | --- |
| 0–4 s | Mapa completo. Traza la solicitud desde Client App, pasando por el proxy (círculo azul con una flecha que se abre en tres) y API 2, hasta la caché. Adelanta el fallo de caché. |
| 4–9 s | Corte al balanceador de carga. Sigue `GET /users/42` por la rama de en medio. Atenúa las otras dos flechas mientras API 2 toma la solicitud. |
| 9–14 s | Encuadra API 2 frente a los dos almacenes. Separa las capas del caché cuando falla. Activa la ruta a la base de datos solo después de que regresa el fallo. Levanta los discos cuando vuelve el perfil. |
| 14–19 s | Acércate a la escritura en el caché. Mantén legible `user:42` mientras el ícono del perfil viaja hacia la caché. Cierra la pila y marca el registro como guardado en caché. |
| 19–24 s | Regresa al mapa completo. La segunda consulta sí encuentra el dato en la caché. Invierte las flechas a través de API 2 y el proxy hasta el cliente. Deja inactiva la rama de la base de datos. |

Usa `editorial_pulse` debajo de la secuencia. Alinea clics cortos con las salidas, pings con las llegadas y el último tintineo con la entrega. El escenario expone el texto de la narración, los tiempos de capítulos y las marcas de sonido. La demo funciona sin sonido.

## Diseño y adaptación

- **1920 × 1080** — Mantén la franja de título de 208 px arriba de un flujo de izquierda a derecha. Apila los servidores de la API en vertical y reparte los dos almacenes entre el carril de arriba y el de abajo. En la toma de detalle, cada almacén tiene su propia flecha de solicitud y de respuesta.
- **1080 × 1920** — Usa la franja de 363 px con un encabezado de dos líneas pensado a propósito. Apila el cliente y el balanceador arriba de una fila horizontal de servidores. Pon la caché y la base de datos una junto a la otra. Durante el fallo de caché, pon cada acción entre su camino de ida y su camino de regreso.
- Ancla el título a `st.safe`. Dibuja cada palabra con `st.drawText` y un límite de ancho. Ajusta la etiqueta traducida más larga antes de mover la cámara. No pongas en el tablero métricas que no vengan al caso.
- Controla todo el movimiento con el tiempo que se le pasa a `ExplainerStage`. Usa la longitud de arco en las curvas y la longitud acumulada de segmentos en los tramos rectos compartidos. Al saltar a un cuadro, debe salir el mismo paquete, la misma iluminación y la misma selección.
- Cuando adaptes la topología, revisa el viaje de ida y el de regreso. Revisa la franja del título, el borde punteado, las puntas de flecha cerca de las etiquetas y el instante en que cada respuesta cambia de dirección. Revisa los dos formatos en los cortes y durante el movimiento.
