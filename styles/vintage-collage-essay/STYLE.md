# Collage de papel antiguo para ensayos filosóficos

Filosofía en collage de papel amarillo antiguo · 07-courses-books

**¿Por qué ellos?** Seis personas miran desde un álbum de papel. Dos de ellas están sentadas en los extremos opuestos de un sillón. Un disco que se brinca le da ritmo a su silencio. Cuando regresamos al cuarto, una frase pequeña cambia lo que hacen sus manos.

El elenco, las poses, los diálogos y los tiempos de esta demo son originales.

## El corte

| Tiempo | Toma | Qué observar |
| --- | --- | --- |
| 0–4.6 s | El álbum | Una línea de lápiz cruza la hoja color mostaza. Los retratos caen en su lugar. La esquina de Eva se levanta justo antes del corte. |
| 4.6–9.4 s | El sillón | Leo se voltea hacia otro lado antes de que Eva se voltee hacia él. El espacio entre ellos sigue abierto mientras la cámara se acerca. |
| 9.4–13.8 s | La caja | Dos solapas se abren bajo unas lámparas colgantes. Los signos de interrogación suben en dos ráfagas. Un disco negro sale dentro de su funda. |
| 13.8–18.6 s | El tocadiscos | Corta del arco del disco a un disco turquesa completo. El brazo se regresa dos veces. Las notas alrededor del tocadiscos repiten el mismo movimiento. |
| 18.6–24 s | La respuesta | Regresa al mismo cuarto en una toma más cerrada. “I missed you.” (“Te extrañé.”) aparece en la pared. Las figuras se voltean una hacia la otra, se tocan las manos y se quedan así. |

## Ilustración

- **Personas y cuartos** usan mostaza `#CE9E54`, papel durazno `#F8D5B5`, rojo sangre de toro `#8C4845`, café oliva `#8A6F42` y cacao `#60493B`. Usa lavanda `#C8ACDD` para los muebles suaves y bermellón `#F74F0E` para caras y manos. Una sombra corta cae hacia abajo y a la derecha. Deja sin tinta los bordes de afuera.
- **La secuencia del pensamiento** usa turquesa `#13E3CB`, tinta `#0F0E0D` y blanco `#FCFCFC`. Deja que el contorno no coincida con el relleno por unos cuantos pixeles. Rompe los trazos largos de pluma. Haz irregulares los signos de interrogación y las notas musicales.
- **Las letras** combinan Georgia en negritas con nombres pequeños, escritos a mano y un poco inclinados. Pon la frase principal directamente sobre un pedazo de papel libre. Usa la versión cursiva para la segunda mitad del título del disco.
- **La textura** viene de una hoja de fibras generada con semilla y de los bordes ásperos de cada pieza. Deja fijo el grano cuando se mueven las figuras. Three.js toma muestras de los contornos curvos. Canvas 2D pinta las capas en orden.

## Cómo adaptar la demo

Cambia juntos `cast` y `head()` para que las dos caras de `room()` sigan coincidiendo con el álbum. Conserva el mismo cuarto cuando regreses a él. Para otro patrón psicológico, elige un objeto que pueda repetir un gesto de forma física y luego cambia una decisión visible en la toma final.

En horizontal, el título va junto a un álbum de tres columnas y el tocadiscos. En vertical, el título va arriba de un álbum de dos columnas o del tocadiscos, el sillón se hace más angosto, se cuelga un cuadrito en la parte alta de la pared y las dos burbujas de pregunta se escalonan en vertical. Los títulos y los nombres usan `st.drawText` a través del ayudante de texto del escenario. Todas las poses y los movimientos de cámara dependen del tiempo que se pide.

La línea de tiempo dura 24 segundos a 30 fps. La música es `minimal_pad`. Sonidos de papel marcan el álbum y la caja, unos clics siguen a la aguja y una sola campanita acompaña el momento en que se juntan las manos.
