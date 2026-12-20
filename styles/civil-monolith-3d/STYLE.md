# Explicación arquitectónica en 3D estilizado
## Reconstrucción divulgativa con modelos puramente en 3D y look de cine

[El camino que se eleva](demo/index.html) · [Metadatos del estilo](style.json) · 24 segundos · 30 fps

Un barco se acerca a un puente que queda más bajo que su mástil. La cámara sigue un cable que pasa sobre una rueda y baja hasta una pila de placas de hierro. Cuando las placas bajan, el camino sube. El barco pasa por debajo y el tráfico vuelve a circular.

Es un puerto ficticio y un puente levadizo vertical simplificado. La paleta parte de imagen real, relieve rojo y efectos en blanco y negro, y guía los materiales del modelo. El CGI arquitectónico, los movimientos de cámara y el texto siguen las indicaciones escritas.

### Plan de tomas

| Segundos | Cámara | Señal física |
| --- | --- | --- |
| 0–4.5 | La cámara entra en barrido desde atrás del barco hacia el eje del canal | Las plumas con franjas bajan. El mástil queda más alto que la estructura baja del puente. |
| 4.5–9 | Corte a un giro cercano alrededor de la polea iluminada por el sol | El rodamiento se queda quieto mientras los rayos ocre giran detrás. |
| 9–14 | Sigue un contrapeso rojo mientras baja por sus guías | La estructura del puente sube del otro lado del mismo pilar. |
| 14–19 | Corte al nivel del agua; la cámara retrocede delante de la proa | La franja de cielo arriba del mástil muestra el espacio libre que hay. |
| 19–24 | La cámara sube como grúa hasta una vista alta de tres cuartos | La popa termina de pasar, el camino se asienta, las plumas suben y los coches cruzan. |

### Luz, color y escala

- Usa la luz principal cálida y direccional para separar las caras angostas de las torres. Deja más fría la luz de contorno y haz que el sol proyecte una sombra continua sobre la estructura y el agua.
- Empieza con concreto color gis `#DEDBCD`, rojo óxido `#944347`, ocre `#C98A37`, carbón `#12181E` y un verde casi negro `#1F2520`. Guarda `#F3F6F5` para barandales, pintura y texto. Estos son colores de entrada. La atmósfera, ACES y las sombras cambian los pixeles que se ven al final.
- Marca la escala con detalles pequeños que se repiten, como las juntas de cimbra, los postes de amarre, los peldaños de las escaleras y las líneas de los carriles. Deja sencillos los techos lejanos. El mástil debe leerse bien contra el hueco que queda debajo del camino.
- El agua usa una cámara de reflejo a media resolución, con distorsión de la superficie en coordenadas del mundo. El grano de pantalla se queda fijo cuando pausas un cuadro.

### Diseño y movimiento

Usa una sola etiqueta por toma, con mayúscula solo al inicio, en Helvetica Neue o Arial. Una línea guía fina termina en un pequeño alfiler de dos tonos proyectado desde una coordenada del modelo. Deja la etiqueta dentro de `st.safe` y dibújala con `st.drawText`. La última toma no lleva etiqueta hasta que la plataforma casi termina de asentarse.

La vista abierta separa el barco y las torres en diagonal. En vertical, la cámara gira hacia el eje del canal, abre más el campo de visión vertical y deja cielo libre para la etiqueta. El acercamiento mantiene los dos tramos de cable y la polea en una sola composición vertical.

Al adaptar el modelo, mantén la plataforma, el largo de los cables, los contrapesos y el giro de la rueda atados a la misma distancia de elevación. Los tramos de cable opuestos cambian de largo en la misma cantidad. Divide el recorrido entre el radio de la ranura para girar cada rueda en radianes. Revisa la popa contra el borde lejano del claro antes de empezar el regreso.

### Revisión en el host

Sirve la demo desde la raíz del repositorio para que su import map local funcione. Revisa los dos formatos en los segundos 1.8, 7.8, 10.8, 13.4, 17.5 y 23.8. Fíjate en el espacio libre del borde, en el alfiler de la etiqueta en movimiento, en el cielo arriba del mástil y en las juntas del camino después de que baja. La música usa `docu_drone` con acentos mecánicos sincronizados en la lista de eventos del escenario.
