# Mapas tácticos de batalla · Mapas de campaña en relieve

[Cannas, 216 a. C.: anatomía de un doble envolvimiento perfecto](demo/index.html) · [Metadatos](style.json)

El primer cuadro muestra la trampa de perfil. El centro azul cobalto de Aníbal se abomba hacia las filas romanas, de un rojo carmesí intenso. Sigue los estandartes de media luna mientras la línea se dobla hacia atrás y luego sigue las dos flechas azules que rodean la retaguardia. La cámara sube hasta que se ve todo el cerco.

## El corte de 24 segundos

| Tiempo | Acción | Cámara y anotaciones |
| --- | --- | --- |
| 0–5 s | Los ejércitos se ponen frente a frente junto al río Aufidus. | Empieza en diagonal sobre la retaguardia romana. Deja el río turquesa a la derecha y pon el nombre de los dos ejércitos. |
| 5–11.5 s | Las legiones avanzan. El centro de Aníbal cede primero y jala a las primeras filas hacia una bolsa. | Acércate a la línea de contacto. Flechas carmesí siguen el avance. Pequeños anillos dorados marcan el choque. |
| 11.5–18 s | La infantería africana gira hacia adentro. La caballería pasa por detrás de las filas romanas. | Sigue el giro. Las líneas guía señalan los flancos y luego dejan su lugar a dos arcos amplios por fuera del camino de los jinetes. |
| 18–24 s | Se cierra el último hueco. Las filas romanas quedan apretadas dentro del óvalo azul. | Sube sobre el cerco. Desvanece las flechas cuando aparecen las cifras en 20.12 s. Deja el mapa visible arriba de las barras proporcionales. |

## Dirección de arte

- Usa papel cálido, límites de campo pálidos y una curva de nivel grabada cada 0.135 unidades de mapa. Cada cuarta línea lleva más tinta. Deja el relieve más fuerte fuera de la zona de la maniobra.
- Usa el carmesí y el cobalto solo para los dos ejércitos. Cada flecha va del mismo color que su formación. Los emblemas dorados y las medias lunas color marfil distinguen a los ejércitos aunque baje la saturación.
- Dale a cada formación una base biselada con una incrustación angosta y una sombra de contacto suave. Ilumina los emblemas curvos desde arriba a la izquierda, con una luz fría de borde en los cascos. Mantén bajo el polvo de la caballería para que pase por detrás de las figuras.
- Usa las esquinas de arriba para el lugar, la fecha y la rosa de los vientos. Escribe el acto en Georgia y la única frase de apoyo en una sans serif sencilla. Deja la comparación final en la misma página que el mapa.
- El movimiento, los textos de cada capítulo y los eventos de sonido van a 30 fps. El escenario le pasa al armador del video la narración y la pista musical `docu_drone`.

## Cómo adaptar la escena

Edita el módulo en línea de [demo/index.html](demo/index.html). Sirve la raíz del repositorio para que funcionen el import map local de Three.js y las rutas del runtime.

1. Dale forma al río con `channel` y `halfWidth`. El relieve, el agua, las orillas y las zonas sin arboleda comparten esa curva. `engrave` traza las intersecciones sobre la malla desplazada.
2. Edita `units` y `deploy` juntos. Cada bloque tiene una sola matriz, y las miniaturas se agrupan por geometría y acabado. El centro y la primera fila romana usan la misma curva de contacto. Los índices con signo en `ring` asignan la posición final de los 21 bloques azules.
3. Edita `ride` para cambiar tanto el camino de la caballería como su rastro de polvo. Ajusta las flechas de `orders` y los destellos de choque de `sparks` al nuevo movimiento. Proyecta cada flecha antes de recortarla por distancia en pantalla, para que su punta se mueva de forma suave.
4. Revisa los dos formatos en 2, 6, 10.5, 13, 15, 16.5, 19.5 y 22.8 segundos. El vertical usa una cámara más alta, filas más profundas y una comparación apilada. Deja a los jefes de la infantería arriba de las bases que giran, las flechas de la retaguardia lejos de los caballos y el texto dentro del área segura.
5. Para capturar cuadros usa `?capture=1&aspect=16:9` o `?capture=1&aspect=9:16` y llama a `window.seekTo(t)` después de `window.READY`. Agrega `&nocap=1` para ocultar la frase de apoyo.

## Cómo leer las cifras

El mapa es esquemático. El terreno, los caminos de caballería en espejo, los emblemas y la cantidad de bloques solo ilustran la secuencia. Un bloque no equivale a un número fijo de soldados.

La comparación usa **muertes estimadas** de los dos lados, incluidos los aliados. Las fuentes antiguas reportan 45,500 soldados de infantería y 2,700 de caballería muertos del lado romano (48,200 en total) y unos 8,000 de las tropas de Aníbal. La proporción que se muestra redondea 48,200 ÷ 8,000 a unos 6 a 1. Esas fuentes no coinciden entre sí.
