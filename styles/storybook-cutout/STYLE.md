# Animación editorial de recortes para lecciones ilustradas
## Ilustración plana con arte y teatro de papel

[Un boleto de ida en el viento](demo/index.html) sigue a una semilla de diente de león que lleva una maleta. Una jardinera sopla sobre la flor. Sus filamentos blancos se abren en un paracaídas a rayas, llevan a la viajera más allá de una golondrina y se vuelven a cerrar en un penacho junto a un caracol. El cambio de escala nos deja ver qué hace que la semilla sea tan buena pasajera.

## Cómo dibujar

Las escenas van desde un paisaje en miniatura verde mar hasta un escenario color durazno, un huerto tranquilo y un prado amarillo. Lo que tienen en común son contornos finos e irregulares, perfiles expresivos, pigmento plano y grandes zonas de color sin cortes. La pintura llena el escenario en los dos formatos.

| Elemento de la escena | Pintura | Tratamiento |
| --- | --- | --- |
| Huerto | `#A5AF9D` `#5C6D45` | Aire verde salvia, copas de olivo encimadas, un solo abrigo azul |
| Acercamiento a la semilla | `#86AEA2` `#5FB7A5` | Fondo celadón, cuerpo verde azulado, filamentos crema |
| Pueblo | `#F4AC9C` `#D76343` | Cielo durazno y contornos terracota detrás de la viajera |
| Golondrina | `#B5DAE3` `#272849` | Cielo azul pálido con una silueta índigo medianoche |
| Aterrizaje | `#DACD7E` `#F3AF45` | Amarillo paja, centros de flor ámbar, hojas frías en primer plano |

Los acentos índigo y ámbar llevan el contraste entre cálido y frío de un corte a otro. Sombrea la mejilla, el ala o la chamarra con una segunda forma recortada. Haz que la perspectiva se entienda con diferencias de tamaño, de valor y de velocidad. Guarda las líneas más oscuras para los ojos, las manos y las articulaciones que se mueven. La textura de papel usa ruido fijo a tres escalas más fibras cortas. Se queda quieta mientras se mueve la cámara.

**La tipografía** no aparece: la ilustración va sin palabras. Los gestos de los personajes y el paracaídas a rayas cuentan la explicación. La demo no tiene texto visible. Si la adaptas para una clase con etiquetas, deja una sola frase corta en el cielo abierto con `st.drawText`, mídela dentro de `st.safe` y vuelve a revisar los dos formatos.

## Tiempos a 30 fps

| Segundos | Cuadros (incluidos) | Dirección |
| --- | --- | --- |
| 0–4.6 | 0–137 | Acércate a la jardinera. La mejilla se infla, los ojos se cierran y las semillas se sueltan en grupos. |
| 4.6–9.4 | 138–281 | Corta a la altura de la semilla. El abanico blanco se abre en siete paneles alternados. Aléjate poco a poco mientras la flor se queda abajo. |
| 9.4–14.6 | 282–437 | Sigue a la pasajera por encima de un pueblo. El sol casi no se mueve mientras tres cerros pasan a distintas velocidades. |
| 14.6–19.2 | 438–575 | Corta al azul. La golondrina se inclina, abre el pico y se lanza por debajo de la maleta. La viajera voltea a verla. |
| 19.2–24 | 576–719 | Sigue el descenso hacia el prado. Aplasta un instante al tocar el suelo y luego deja tiempo para que el penacho regrese y la viajera salude con la mano. |

Estos tiempos son decisiones editoriales originales. La música es `minimal_pad`. Los eventos del escenario marcan el soplido, el paracaídas, el despegue, el paso cercano y el aterrizaje.

## Reutilización y acomodo

- El escenario usa una escala de 1.6 pixeles por unidad de dibujo. El lienzo mide 1200 × 675 unidades en horizontal y 675 × 1200 en vertical. El centro del área segura es el ancla del vuelo.
- En vertical, la flor queda debajo de la jardinera, el horizonte del pueblo baja, la golondrina llega desde abajo y la pareja del aterrizaje queda más junta. Recompón cada toma antes de ajustar su zoom.
- Usa el mismo `traveler()` en las cinco tomas. Anima `sail` de 0 a 1 para abrir el paracaídas, usa `wind` para el arrastre de extremidades y bufanda, y `alarm` para la cara de susto. Todas las poses dependen del tiempo que se pide.
- Three.js da las curvas Bézier del vuelo a través del *import map* local. Canvas 2D dibuja la ilustración. No se necesitan archivos de imagen, fuentes remotas ni servicios externos.

El viaje de la semilla es una demostración original.
