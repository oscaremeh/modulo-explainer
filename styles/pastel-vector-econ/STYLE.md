# Economía en vectores pastel nítidos

**Una bolsa, dos precios** sigue una bolsa de totopos de siete onzas desde el súper hasta la puerta de una casa. El video mide la diferencia entre los dos precios que se muestran. No dice nada sobre cuánto gana el repartidor ni cuánto cuesta el viaje.

## Referencia visual

El estilo mezcla tomas documentales con gráficos editoriales. Esta demo usa una comparación aérea del súper y un mapa en relieve dividido. Dibuja con código el paquete, la ciudad, el repartidor y el terreno. No usa logos ni empaques de marcas reales: la insignia de la tienda (disco coral con carrito) y la bolsa verde lima con ventana ovalada son diseños propios.

- Pon un paquete con borde blanco arriba del techo resaltado de la tienda. Apunta de regreso al techo con una flecha blanca corta. Deja el segundo paquete derecho, con sombra de contacto sobre la ficha blanca del producto. El tono cobalto se hace más fuerte hacia la ficha.
- En el relieve, deja los negros en verde (#191F18). Pon las cifras en blanco cálido (#F0F7EF) con una monoespaciada gruesa, y encima una leyenda más pequeña con espaciado amplio. Combina marcas verdes (#64C66A) con una línea luminosa angosta. Las dos marcas se refieren a los dos precios del ejemplo.
- A nivel de calle, simplifica todo a luz de día crema (#F9F4E8), carga terracota (#D56242), cabina verde azulado (#64AEA5) y sombras azul marino (#192D49). Pon la camioneta frente a un horizonte de edificios que se mueve más lento. Haz que su llanta delantera coincida con la moneda del final.

## Plan de tomas · 24 segundos a 30 fps

| Tiempo | Acción | Puesta en escena vertical |
| --- | --- | --- |
| 0–5.6 | Aléjate del techo, pon el recorte en su lugar y muestra la ficha de entrega a domicilio. El carrito confirma la selección. | La ficha se vuelve una franja horizontal debajo del mapa. |
| 5.6–9.8 | Corte al relieve sombreado. Muestra los dos precios en orden de lectura. | Gira la línea divisoria y apila las cifras. |
| 9.8–14.8 | Aléjate hasta ver la colonia. La línea azul sigue a la camioneta por las curvas hasta la casa. | Gira juntos el plano de las calles y la ruta. Deja los marcadores derechos. |
| 14.8–19.6 | Sigue a la camioneta de perfil. Muestra la diferencia de 82¢ y luego acércate a la llanta delantera. | Deja el cielo de arriba para la diferencia. |
| 19.6–24 | Convierte el rin en una moneda y muestra el sobreprecio en relación con el precio en tienda. | Pon la moneda arriba del porcentaje. |

## Cómo adaptar la demo

La ficha de ejemplo muestra $3.45 en tienda y $4.27 a domicilio. Este ejemplo usa un diseño de paquete ficticio y una geografía esquemática. Pon `shelf` y `online` en centavos enteros. La diferencia es 427 − 345 = 82 centavos, y 82 ÷ 345 redondeado da 23.8%. Cambia el texto si el precio en línea queda por debajo del precio en tienda.

Deja el súper en el origen del mapa. Si cambias la ruta, actualiza juntos las coordenadas del camino y `points`. Three.js da las curvas de las esquinas. La camioneta y la línea pintada usan la misma distancia acumulada. Las texturas del mapa y del empaque metálico que se guardan en caché usan semillas fijas. Toda la animación sale del tiempo del escenario.

Mira la demo en el servidor del repositorio con `?capture=1&aspect=16:9` o `?capture=1&aspect=9:16`. Los cuadros sugeridos para revisar son los segundos 0.8, 3.0, 7.8, 12.5, 17.0 y 22.0. Revisa el paso del cuadro 587 al 588 para confirmar que el rin quede alineado. La música preestablecida es `editorial_pulse`, con las marcas de tiempo en los eventos del escenario.
