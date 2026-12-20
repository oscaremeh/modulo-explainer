# El problema logístico de Hawái

Un contenedor dorado va rumbo a Hilo. ¿Por qué su barco se detiene en Honolulu? La cámara sigue la caja por el muelle y luego se aleja para mostrar el segundo viaje.

[Demo en horizontal](demo/index.html?aspect=16%3A9) · [Demo en vertical](demo/index.html?aspect=9%3A16) · [Metadatos del estilo](style.json)

## Dirección

En la composición inicial, un carguero cruza en diagonal un agua turquesa abajo de un cabo volcánico. Pon tres líneas apretadas de letra blanca pesada sobre rectángulos negros escalonados. Cierra la esquina de abajo a la derecha con franjas amarillas, naranjas y rojas; no pongas logo ni emblema de canal. Deja la imagen a sangre, llenando todo el cuadro.

En la carta, cambia la luz del día por agua azul profundo, plataformas iluminadas y una luz cálida que se mueve. Usa iluminación selectiva: deja una sola ruta iluminada en movimiento a la vez. Guarda las placas negras para los momentos clave de la historia y los puertos. Pon los nombres de las islas más chicas con espaciado, directamente sobre el relieve.

| Tiempo | Cámara y acción |
| --- | --- |
| 0–4.2 s | Acércate mientras la proa gira frente al título. El sol pega en el puente, en los contenedores acanalados y en la espuma. |
| 4.2–8.4 s | Corta a Oʻahu. Baja hacia Honolulu mientras la línea de llegada rodea la costa. |
| 8.4–13 s | Levanta el contenedor dorado. Corta por debajo de la grúa pórtico para el cruce y luego cambia a la barcaza que lo recibe para la bajada. |
| 13–18.6 s | Sigue al remolcador más allá de Lānaʻi y Maui. La mancha de luz viaja con el remolque. |
| 18.6–24 s | Sube por encima de los dos puertos mientras el remolcador llega a Hilo. Quédate en la ruta completa bajo “ONE BOX. TWO VOYAGES.” (“Una caja. Dos viajes.”). |

## Cómo adaptar la escena

- **Geografía**: `geo` recibe grados oeste y norte. Edita juntos los vértices de la costa y los picos volcánicos en `islands`. La distancia con signo a la costa controla las franjas de la plataforma y la costa elevada. Las costas, las alturas, las rutas, la escala de los barcos y el traslado con grúa son ilustrativos.
- **Movimiento**: actualiza `inbound` y `onward` junto con las coordenadas de los puertos. Revisa las curvas interpoladas contra cada costa. La ruta, el reflector y el remolcador usan la misma fracción de longitud de arco. Mantén la caja dorada aparte alineada con el lugar vacío de la pila al recogerla y con la carga en la cubierta de la barcaza al soltarla.
- **Encuadre**: `coastalShot` y `atlasShot` usan posiciones de lente distintas para cada formato. En horizontal, la proa queda a la derecha del título. En vertical, queda arriba del título y la cadena de islas gira a lo largo del eje largo. Deja el texto en `st.safe` y registra cada línea con `st.drawText`.
- **Reproducción**: la demo dura 24 segundos a 30 fps con `docu_drone`. La geometría usa ruido con semilla. Cada movimiento se calcula a partir del tiempo del escenario, incluidos la estela, la grúa, el rastro y los pulsos. La demo usa Three.js local y módulos del runtime, sin recursos remotos.
