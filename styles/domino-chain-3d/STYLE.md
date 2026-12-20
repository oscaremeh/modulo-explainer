# El dominó número treinta

Una bola de acero rueda sobre el pasto recortado y tira un dominó de cinco centímetros. La cámara sigue el frente que avanza mientras las piezas crecen hasta rebasar a una persona que mira, los postes de luz del parque y, al final, los edificios de departamentos.

## Dirección visual

Pon losas claras y pesadas al aire libre con la luz dura de la tarde. Deja la cara cercana en una sombra fría, con luz cálida a lo largo del borde angosto. Los puntos son hoyos profundos con un borde brillante. Una barra hundida separa las dos mitades. El campo, el horizonte de edificios y el espectador se recrean de forma procedural. El espectador que sostiene el celular es una silueta fija que proyecta sombra.

## Plan de tomas

La demo dura 24 segundos a 30 fps. Las seis tomas siguen la misma caída continua.

| Tiempo en segundos | Cámara y acción |
| --- | --- |
| 0–3.35 | Empieza a ras del pasto. La bola a rayas pega a los 0.65 segundos. Un **5 cm** breve marca la escala. |
| 3.35–6.85 | Sube por encima de las piezas que se enciman. **×1.30** da el factor de crecimiento. |
| 6.85–10.50 | Sostén al espectador a la izquierda y luego acelera con la fila. No pongas texto en esta vista del campo. |
| 10.50–14.65 | Baja por debajo del punto de contacto. Encuadra los puntos y los bordes brillantes contra el cielo. |
| 14.65–18.10 | Mira la fila desde arriba para mostrar cómo crecen los espacios. |
| 18.10–24 | Encuadra las últimas tres piezas contra la ciudad. Muestra **101 m** un momento, luego sigue la caída final y eleva la cámara sobre el polvo. |

En vertical, la cámara avanza más a lo largo de la cadena y cambia el campo de visión vertical. Cada marca de escala usa el área segura del escenario y aparece sola. Deja el campo abierto y el aterrizaje sin subtítulos ni gráficos de reproducción.

## Geometría y tiempos

- Una unidad del mundo es un metro. La altura de la pieza **n** es **0.05 × 1.30ⁿ⁻¹** metros. La pieza 15 mide 1.97 m. La pieza 30 mide 100.77 m, que en pantalla se redondea a 101 m.
- El ancho es la mitad de la altura y el grosor es el 13%. El espacio libre es el 54% de la altura de la pieza que cae. Su borde delantero gira `asin(gap)` antes de tocar la cara trasera de la siguiente.
- La caída usa una curva de aceleración analítica con intervalos cada vez más largos. Resuélvela desde la última pieza hacia atrás en cada salto. Cerca del suelo, el apoyo pasa de la punta de la pieza que cae al talón de la siguiente. Es un modelo de contacto coreografiado con pivotes fijos.
- Los mismos tiempos de contacto controlan el polvo de gis, los pequeños golpes de cámara y los efectos de sonido sobre `minimal_pad`. La última losa empieza a caer a los 20.45 s y toca el suelo a los 22.50 s. Su contorno levanta la nube más grande.

## Cómo adaptar la demo

Edita juntos `firstHeight`, `growth`, `count`, `gap` e `interval`. Después de cualquier cambio, vuelve a revisar la posición del espectador, la distancia a la ciudad, el recorrido final de la cámara, la comparación hablada y las marcas de escala. La cámara de sombras sigue la acción, pero la dirección de la luz del sol no cambia. El pasto, los árboles y los edificios generados con semilla se construyen una sola vez a una escala de mundo constante.

Para una revisión con seis imágenes, compara los dos formatos en 0.35 s, 7.6 s y 21.4 s. Revisa la bola y la primera pieza, luego el espectador y la línea de sombra, y después el espacio libre arriba de la pieza gigante que se inclina frente a los edificios. Recorre el segundo 22.50 s para revisar el aterrizaje.
