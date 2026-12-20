# 55 · Radar de vuelo y cronología de la caja negra

Reconstrucción con radar y caja negra · **Después del último eco** · 24 segundos · 30 fps

El vuelo 721 desaparece de la pantalla del radar durante un giro en descenso. El registrador de datos de vuelo (FDR) muestra que el avión se nivela, y el registrador de voz de cabina (CVR) aporta la llamada de la tripulación. El vuelo, el diálogo por radio, la onda de audio, el mapa y las mediciones son ficticios.

## Cámara y tiempos

| Tiempo del video | Toma | Qué cambia |
| --- | --- | --- |
| 0–4.5 s | Llamada de radio inicial | Una cámara baja de seguimiento rueda junto con el avión de cuatro motores. La cita escalonada llena el cielo azul del lado opuesto a la nariz. |
| 4.5–8 s | Repetición del control de tráfico aéreo (ATC) | La cámara se acerca a la carta de la costa. El barrido del radar pasa sobre N721 mientras el avión gira hacia el noreste. |
| 8–10 s | Último eco | En T−36 s, el símbolo del avión se vuelve una cruz roja. La posición se queda en 13,920 ft y 278 kt mientras el reloj de la repetición sigue avanzando. |
| 10–14 s | Llamada de cabina | Corte a una vista sobre el ala. Una traza del CVR en movimiento y la altitud del FDR en vivo siguen el mismo reloj mientras el horizonte se nivela. |
| 14–20 s | Primer plano del registrador | La cámara gira alrededor de la carcasa naranja. Un solo cursor recorre la altitud, la velocidad indicada y el audio de cabina, y cruza la marca punteada de pérdida de contacto. La altitud se estabiliza en 12,000 ft. |
| 20–24 s | Ángulo inverso | El avión cruza la capa de nubes en la dirección contraria de la pantalla. El título final dice cuánto dura el registro que sobrevivió. |

## Dirección visual

En la composición inicial, mantén el fuselaje blanco cálido bajo un sol fuerte, la panza en tonos fríos y el horizonte de nubes en diagonal. Usa texto blanco y grueso sobre bermellón, con hombros redondeados donde la cita se hace más angosta. Deja un bloque aparte para el número de vuelo.

El avión usa secciones modeladas por perfiles, texturas pintadas de ventanas y alas, tomas de aire hundidas y soportes de motor con sombra. Un campo de nubes generado con semilla se mueve a distintas velocidades según la profundidad. La cámara ajusta el contorno proyectado de cada modelo a su toma. En vertical, el avión queda entre la cita y el número de vuelo, la lectura del ATC va debajo del barrido y las gráficas se colocan debajo del registrador.

## Cómo reutilizar la cronología

- Edita `TRACK` en orden ascendente. Cada fila tiene los segundos del registrador, las posiciones este y norte normalizadas, la altitud en pies y la velocidad indicada en nudos. El fragmento termina en cero.
- `LOSS` y `END` son segundos del video. `LAST` es el tiempo del registrador en el que se congela la posición. La repetición corre a 6× hasta que se pierde el contacto, y luego a 3× hasta el final del fragmento. Si cambias los datos, mantén coherentes la ventana de la carta, los rangos de valores, las envolventes de las llamadas en `voice()` y el título final.
- La onda simulada ilustra la llamada. Las marcas de narración, los efectos de sonido (Foley) con tiempo y la música de fondo `docu_drone` son metadatos del escenario para el proceso de audio. La demo solo carga Three.js local y los módulos de ejecución.
- Para revisar seis imágenes fijas, toma muestras en 2 s, 8.5 s y 17 s en cada formato. Revisa la punta del ala contra la cita, la posición congelada contra el reloj que avanza y el cursor compartido contra las dos trazas.

[Demo horizontal](demo/index.html?aspect=16%3A9) · [Demo vertical](demo/index.html?aspect=9%3A16) · [Metadatos del estilo](style.json)
