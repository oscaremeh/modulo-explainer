# 30 · La máquina del interés compuesto

El inicio pregunta cómo se construye la riqueza. Un sueldo se divide en dos y la cámara sigue a la parte más pequeña durante cuarenta años. Todos los números del video salen de ese depósito.

Sus detalles más importantes son la franja grabada de un billete inventado, las fibras del papel que se ven a los dos lados de la rasgadura y la sombra negra gruesa debajo de las letras blancas. El mecanismo de la bóveda, la animación del libro de cuentas y la coreografía de las monedas siguen el mismo lenguaje de papel, latón y tinta.

## Composición y acabado

- **El papel de portada** es papel teñido de verde (`#395E3D`) con fibras cortas, manchas gruesas y grano fino. El inicio llena la imagen activa.
- **El detalle del billete** es un billete inventado dibujado en código (`genericNote`): guilloché de ondas cruzadas, rosetas, un medallón central con 100, numerales en las esquinas y una banda de seguridad, sin retratos, palabras ni diseño de ninguna moneda real. Un filtro de tramado lo convierte en grabado. Solo se ve la franja central del billete. Dos orillas rasgadas independientes, un centro de papel claro y sombras de contacto quedan encima del grabado que se desliza. En vertical, deja visible el medallón.
- **Los titulares** usan contornos de mayúsculas condensadas dibujadas a mano, con una altura de mayúsculas de 44 unidades. La tinta blanco cálido (`#FFFDF7`), una línea oscura y una sombra suave desplazada conservan el contraste de la portada. Cambia las palabras con la función `print`. Agrega cualquier letra que falte a la tabla de contornos. La función escala toda la línea por igual y registra sus límites en `st.frameTexts`.
- **Las tomas de la bóveda** oscurecen el papel a `#051B14`. El dorado estriado (`#F6C15A`) sigue a la parte invertida. El verde apagado (`#86BBA0`) representa el gasto. Líneas de guilloché repiten el grabado alrededor del sello y del volante.
- **La iluminación** combina una luz principal cálida que se mueve, un contraluz frío, rebote de latón, reflejos del entorno, sombras suaves y mapeo fílmico ACES. Un movimiento de cámara en diagonal muestra la profundidad entre la caja exterior, los pernos, los rayos y el signo de dólar en relieve. La toma de comparación usa una cámara ortográfica para que los valores iguales tengan la misma altura.

## Plan de edición · 24 segundos a 30 fps

| Tiempo (s) | Imagen y movimiento | Orden de lectura |
| --- | --- | --- |
| 0–3.2 | La rasgadura se abre y deja ver el billete. El papel y el grabado se mueven por separado. | HOW TO ACTUALLY / BUILD WEALTH (“Cómo construir riqueza de verdad”) |
| 3.2–7.2 | Dos listones se desenrollan desde un sello de latón. Los anchos siguen un reparto de 80/20. | Un sueldo de $1,000 paga $800 de gastos y un depósito de $200. |
| 7.2–11.6 | Corte a la bóveda. La manija acelera contra tres flechas que regresan. | Con una tasa supuesta de 8% anual, $200 ganan $16 el primer año y $17.28 el segundo. |
| 11.6–16.2 | Corte a un libro de cuentas rasgado. La línea verde marca el interés acumulado. Un lápiz rojo encierra en un círculo el primer punto anual que queda arriba de la línea punteada del capital. | En el año 10, el interés acumulado llega a unos $232. |
| 16.2–20.8 | Cuatro pilas suben en orden de década mientras la cámara baja y la luz principal cruza sus orillas. | Los saldos en los años 10, 20, 30 y 40 son, redondeados, $432, $932, $2,013 y $4,345. |
| 20.8–24 | Regreso a un encuadre más cerrado del mismo medallón. El resultado y sus supuestos se quedan en pantalla hasta el último cuadro. | $200 se vuelven unos $4,345 en 40 años al 8% anual. |

El ejemplo supone interés compuesto anual, que se reinvierte todo el interés y que no hay comisiones, impuestos ni depósitos posteriores. Ilustra la aritmética con una tasa hipotética constante. Usa `balance(n) = 200 × 1.08ⁿ` antes de redondear. El libro de cuentas resta los $200 originales. Las pilas muestran los saldos totales. En el año nueve, el interés acumulado todavía es de $199.80.

La base musical es `docu_drone`. Sonidos de papel volteándose presentan el billete y el libro de cuentas. La bóveda se cierra con el impacto, unos clics cuentan cada abono anual y el sello del lápiz cae en el punto de cruce. Los eventos y el texto de la narración están en los metadatos del escenario.

## Encuadre nativo y revisión

| Cuadro | Composición |
| --- | --- |
| 1920 × 1080 | Mantén el texto entre x 96–1824 y y 72–988. Usa dos líneas largas de portada, una bifurcación de izquierda a derecha, una bóveda a la izquierda con el saldo a su derecha y cuatro pilas con el mismo espacio entre ellas. |
| 1080 × 1920 | Mantén el texto entre x 72–1008 y y 140–1700. Divide el inicio en cuatro líneas cortas. Pon la bifurcación en vertical, centra la bóveda arriba de su cifra, haz más alto el libro de cuentas y sube las pilas por encima del margen seguro de abajo. |

Usa `st.isPortrait` y `st.safe` cada vez que saltes a un tiempo. El tiempo que recibe cada toma es el tiempo del escenario menos su punto de corte. Semillas fijas controlan el grano del papel. Las piezas en movimiento, la posición de las luces y los ángulos de cámara salen del tiempo. El import map local de Three.js y los módulos de ejecución son las únicas dependencias de código.

Imágenes fijas útiles para la revisión en la plataforma: **1.6, 5.5, 10.5, 15.4, 19.9 y 22.5 segundos**. Revisa en ese orden el recorte del medallón, las uniones de los listones, los brillos del volante, el dato encerrado en círculo, la pila más alta y el monto final. El renderizador necesita WebGL 2. Revisa los dos formatos con el modo de captura activado.
