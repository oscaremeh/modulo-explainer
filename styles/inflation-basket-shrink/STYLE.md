# 65 · La prueba de inflación de $100

Un experimento en el súper de 24 segundos a 30 fps, para 1920 × 1080 y 1080 × 1920. Una misma cantidad de dinero compra menos con el paso del tiempo. Un ejemplo aparte muestra cómo el mismo precio puede comprar un paquete más chico.

## Dirección de arte

La composición base pone letras amarillas condensadas sobre papel negro rasgado, con una multitud desenfocada de fondo. Una medalla dorada atrapa la luz arriba del primer plano. Esta demo lleva esa composición a un pasillo del súper. Una canasta de alambre con borde rojo pasa frente a un dólar dorado con canto estriado, y la mercancía de los estantes se desenfoca detrás de los dos. El sello de precio amarillo, inclinado, lleva el ejemplo de cinco dólares.

Usa amarillo cálido `#FFCF36`, tinta `#101116`, papel `#FFF6DE`, rojo de caja `#C42021` y bronce `#AB732B`. Pon los titulares cortos en DIN Condensed o Impact instaladas localmente. Deja las etiquetas de datos derechas. Conserva las fibras blancas expuestas y los anchos disparejos de las tiras de título.

## Mapa de tomas

| Segundos | Imagen | Lo que se revela |
| --- | --- | --- |
| 0–3.4 | Acercamiento bajo junto a una canasta llena, con un dólar dorado detrás | La prueba de inflación de $100 |
| 3.4–7.4 | Corta a un ángulo alto de tres cuartos y recorre la canasta | La fecha cambia en 5.4 s. Un escaneo cruza el mandado mientras el lado derecho se vacía. |
| 7.4–10.8 | Invierte la composición y gira alrededor de la moneda | Un sector oscuro cubre la parte perdida. El dorado que queda representa $46.21 en dólares de enero de 1995. |
| 10.8–15.4 | Deja caer una bolsa de avena sellada sobre una báscula mecánica | Deja fijo el sello de $5 mientras la bolsa se encoge y la aguja pasa de 500 g a 450 g. |
| 15.4–18.8 | Corta a los dos paquetes a la misma escala | Bajar 10% el peso sube 11.1% el precio por gramo. |
| 18.8–24 | Pasa una hoja rasgada por el mostrador | Dibuja la serie del efectivo de cada enero contra una cobertura hipotética que sigue al CPI exactamente. |

## Datos y supuestos

La gráfica usa el CPI-U de todos los artículos, promedio de ciudades de EE. UU., sin ajuste estacional, serie CUUR0000SA0. El arreglo tiene un dato por cada enero.

- Divide el índice de enero de 1995, 150.3, entre el índice de enero de 2026, 325.252, y multiplica por $100. El resultado redondeado es $46.21. La canasta ilustra el poder de compra en general. Lo que lleva adentro no mide la inflación de los alimentos.
- La línea roja grafica ese cálculo para cada año, con tramos rectos entre los datos de enero. La línea dorada supone que se sigue el CPI a la perfección, antes de costos e impuestos. La gráfica empieza en 100 en términos reales y muestra un rango vertical de 40–100.
- El ejemplo de la avena deja el precio en anaquel en $5. Divide 500 centavos entre cada peso para obtener 1.00¢ y aproximadamente 1.11¢ por gramo. Calcula el cambio con la proporción sin redondear, 500 ÷ 450 − 1.

## Notas de producción

La demo importa Three.js local con el import map y usa el mundo físico del runtime para la luz ACES, los reflejos y las sombras. El escenario combina un fondo de estantes generado con semilla, una pasada transparente de WebGL, la tipografía en papel y los subtítulos. El fondo `docu_drone` y los efectos con tiempo están declarados en los metadatos del escenario.

Mantén el punto de enfoque de `shoot()` emparejado con las posiciones del papel en `titles()`. En vertical, el titular va sobre el objeto y queda una franja aparte para los subtítulos. La gráfica usa sus propios márgenes de área segura para los años y las etiquetas de los extremos. Usa `?aspect=9:16&capture=1` para capturar en vertical y agrega `&nocap=1` para la versión limpia.

Si adaptas las cifras, actualiza juntos la serie de enero, las fechas, los ejemplos de peso y las señales de los subtítulos. Revisa los saltos hacia adelante y hacia atrás alrededor de 5.4 s y 13.2 s. En los renders del anfitrión, revisa el borde del inicio, la carátula y el sello de precio, las etiquetas de los paquetes y los extremos de la gráfica en los dos formatos.
