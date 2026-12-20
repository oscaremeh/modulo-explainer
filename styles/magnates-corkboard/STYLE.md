# 22 · Tablero de pruebas de investigación

**Tras el rastro del libro contable de medianoche de $3.42 mil millones** sigue una sola transferencia por una pared de corcho. Un apartado postal numerado lleva a una foto de las oficinas centrales de Atlas. El mismo edificio aparece en el periódico al final. Las empresas, los registros y la historia de esta demo son ficticios.

La [demo](demo/index.html) dura 24 segundos a 30 fps. Sus 720 cuadros comparten un mismo set de Three.js, más una pose final a los 24.0 segundos a la que también se puede saltar. La [ficha del catálogo](style.json) pertenece a la estación 04, Investigaciones, estafas y crímenes reales.

## Plan de tomas

| Tiempo | Capítulo | Qué mirar | Dato financiero |
| --- | --- | --- | --- |
| 0–6 s | Empresa fantasma offshore | El estambre llega al alfiler de las oficinas centrales a los 1.45 s. En el registro, tres ramas rojas se juntan en Box 409. Un lápiz encierra la dirección en un círculo de los 4.88 a los 5.53 s. | Atlas reporta $3,420,000,000 en efectivo. |
| 6–12 s | Auditoría fantasma | La cámara deja el registro y pasa al balance general. De los 8.05 a los 8.96 s, un lápiz encierra en un círculo la línea de firma vacía. La lámpara guía a la cámara hacia el banco. | El saldo completo sigue sin verificarse. |
| 12–18 s | Transferencia de medianoche | Después de la fachada del banco, la cámara se acerca al comprobante de la transferencia. Las dos copias de papel y el contador suben juntos de los 12.55 a los 14.70 s. El sello POSTED cae a los 15.20 s. | La transferencia llega a $3,420,000,000. |
| 18–24 s | Colapso | La copia del banco lleva a la edición de la mañana. Una gráfica roja cae sobre la foto de los 19.08 a los 21.20 s. La cámara se aleja cuando aterriza la flecha. | El efectivo que queda en la cuenta es $0. |

La pista `docu_drone` va debajo de los sonidos de obturador, papel, lápiz, clics de datos, sello y golpe grave. El escenario le pasa al generador del video la narración, los subtítulos y los tiempos de los efectos de sonido. La vista previa en HTML no necesita archivos de audio ni servicios de red.

## Dirección de arte

El escritorio de roble se junta con la pared en la parte de abajo del cuadro. Usa el carrete de hilo, las carpetas apiladas y la pluma para dar escala. Deja el escritorio lo bastante oscuro para que se lea el tercio inferior. Una luz principal de tungsteno que se mueve proyecta las sombras, y un relleno más frío separa los bordes de las fotos del corcho.

| Muestra | Uso |
| --- | --- |
| `#171213` | Sombras color obsidiana y roble ebonizado |
| `#855736` | Corcho bajo la luz principal |
| `#E7AC51` | Tapas de latón y molduras del escritorio |
| `#F32238` | Líneas editoriales y la marca de censura |
| `#FFF4DC` | Titulares y números en marfil |

Las letras de los objetos son parte de las pruebas impresas. Deja el hallazgo principal legible en el tercio inferior aunque la cámara pase en ángulo junto a un documento. Guarda el carmesí solo para el rastro, las marcas editoriales, las anotaciones y el cero final.

## Set y óptica

- `city()` dibuja fachadas que convergen, ventanas hundidas y cielo reflejado. `instant()` monta cada foto en un marco marfil. `frontPage()` recorta la foto de la torre al ancho de la columna del periódico antes de agregar el semitono y el doblez.
- `mount()` separa la cara de cada papel de su canto y de su sombra de contacto. `tack()` convierte un punto del soporte girado en un ancla en el espacio del mundo. `installPins()` crea las instancias de las cabezas y los cuerpos de latón torneado cuando ya están todas las anclas.
- `thread()` dobla un poco cada hebra entre los collarines. `trace(t)` fija al mismo tiempo los rangos de dibujo indexados del estambre y de su brillo. Deja las anclas laterales en los márgenes de las fotos para que la línea no tape las pruebas.
- `annotated()` empieza desde una versión limpia cada vez que cambia el avance de lo que se va revelando. Los dos círculos, el sello y la gráfica se deshacen al saltar hacia atrás. `transferAt(t)` le da la cantidad al comprobante, a la copia del banco y al contador.
- `dolly()` fija el tiempo, el punto de mira, el encuadre y la orientación en cada posición de cámara. `shot()` comparte la velocidad entre movimientos vecinos para pasar con suavidad por cada descubrimiento. La cámara horizontal encuadra por altura y la vertical, por ancho.
- `direct()` mueve la luz por delante del lente. `expose()` renderiza color y profundidad en un destino local, resuelve el enfoque en luz lineal y luego aplica ACES y la transformación de pantalla antes de dibujar el resultado en el escenario. El polvo usa posiciones con semilla dentro del cono de luz.

## Encuadre y tipografía

| Formato | Cámara | Tercio inferior |
| --- | --- | --- |
| 1920 × 1080 | Un campo de visión vertical de 33° sigue la altura de cada prueba. Al alejarse al final, se ven juntos la transferencia y el periódico. | Titular y subtítulo a la izquierda, cifra alineada a la derecha. Los límites seguros van de (96, 72) a (1824, 988). |
| 1080 × 1920 | Un campo de visión vertical de 49° se ajusta al ancho de la foto activa. La toma final se queda centrada en el periódico. | La cifra y su etiqueta comparten una fila debajo del subtítulo. Los límites seguros van de (72, 140) a (1008, 1700). |

`lowerThird()` dibuja toda la tipografía en pantalla con `st.drawText()`. Usa `?aspect=9:16&safe=1` para ver la guía vertical en la vista previa. Agrega `nocap=1` para quitar la frase de la narración cuando una pista de subtítulos aparte la vaya a mostrar.

## Cómo adaptar la investigación

1. Cambia juntos `acts` y `total`. El reporte, el comprobante de transferencia y el contador comparten la cantidad. Usa los mismos nombres nuevos en `registry()`, `wire()`, las fotos montadas y el periódico.
2. Ajusta `centers`, `leads` y `sides` para reacomodar los papeles. Revisa las cuatro esquinas de cada foto principal cuando la cámara está más cerca. Deja espacio libre alrededor de la línea de firma y de la hora de la transferencia.
3. Ajusta los tramos de `dolly()` por separado para cada formato. Mantén `events` alineado con la llegada del hilo y las marcas de tinta. Si cambias la duración de los capítulos, actualiza juntos los intervalos de subtítulos, los cambios de cámara, los tiempos de los eventos y la duración del catálogo.

Para revisar en el navegador, corre `node core/render/readcheck.mjs magnates-corkboard --aspect both` y `npm test` desde la raíz del repositorio. Revisa el encabezado del registro a los 6.00 s y los márgenes de la auditoría a los 9.27 s. Compara las dos copias con el contador a los 15.00 s. Salta de los 15.40 s a los 15.00 s para confirmar que el sello desaparece y el valor se queda igual. A los 19.50 s, la gráfica ya debe mostrar una caída. A los 22.80 s, la toma horizontal debe incluir completos la transferencia y el periódico, y la vertical debe quedarse en el titular.
