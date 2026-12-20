# Infografía animada plana y llamativa con personajes

[El cupón de cuatro dólares](demo/index.html) sigue un bono ficticio desde la escalinata del banco hasta un salón de clases. Un corredor muestra un cupón que paga $4 al año. Cuando el precio del bono baja a la mitad, el pago sigue igual y el rendimiento actual se duplica.

## Cómo dirigir al elenco

Usa color plano a todo el cuadro, siluetas anchas y caras sencillas. Crea profundidad con una fila de figuras más pequeñas detrás de un escritorio, hombros encimados en primer plano y sombras ovaladas cortas debajo de los zapatos. Deja limpias las zonas más grandes de cielo y pared. Guarda el adorno repetido solo para el primer plano rojo.

| Escenario | Colores | Acción |
| --- | --- | --- |
| Escalinata del banco | Piedra caliza `#F5F3E7`, cielo `#97CED1`, pasto `#CADB73` | El corredor levanta un cupón con borde verde. Un inversionista le responde con un gesto. |
| Sala de audiencias | Ocre `#D9A947`, madera `#C89D8A` | El presidente se voltea hacia un indicador mientras la aguja pasa de 4% a 8%. |
| Mercado | Turquesa `#2DC9B3`, menta `#6FE0CC` | Dos flechas opuestas se balancean en su poste. El operador de en medio mira del comprador al vendedor. |
| Salón de clases | Salvia `#6C8782`, blanco `#FFFFFF`, azul marino `#0D0C2B` | La maestra compara diez monedas con cinco. Una flecha roja que baja une las dos pilas. |
| Primer plano del cupón | Rojo `#AD3131`, crema `#FFFAE3`, verde `#278C79` | El corredor muestra la cuenta en un certificado con el sello del cupón del inicio. |

Dale a cada personaje que se repite un peinado, un saco y un accesorio que se reconozcan. Los ojos parpadean aparte de los movimientos de la boca. Usa trazos gruesos y redondos para las mangas y líneas más finas para cejas, lentes y costuras. Pon el objetivo de cada muñeca en coordenadas relativas a la cabeza. Las dos partes del brazo se unen en un codo calculado y los puños giran con el antebrazo. Dibuja el objeto que sostienen entre las mangas y las manos.

## Cómo cortar los 24 segundos

A 30 fps, las cinco tomas empiezan en los cuadros **0, 138, 276, 420 y 570**. Abre a medio gesto. Aléjate para ver al grupo, corta a un primer plano del presidente, haz un paneo por el mercado y luego acércate al pizarrón cuando aparece el precio más bajo. Deja fija la última cuenta hasta el cuadro 719. Los tiempos de corte son propios de esta demo.

Pon las palabras sobre los objetos. Usa letras sans-serif blancas y gruesas con una sombra pequeña desplazada para los letreros de la calle, y números oscuros sobre papel crema o un pizarrón blanco. El precio inicial va en una pestaña de calendario compacta. Pasa cada etiqueta por `st.drawText` para que el escenario registre sus límites ya transformados.

## Cómo adaptar una toma

- **16:9** pone al presentador y al objeto uno junto al otro. Deja la acción principal dentro del grupo y el indicador junto al presidente.
- **9:16** sube el indicador arriba del presidente, acomoda a dos inversionistas uno detrás del otro y pone a la maestra debajo del pizarrón. La última toma usa un agarre con las dos manos debajo de la cara del corredor. Revisa las dos manos contra la fracción en el punto más alto del movimiento.
- **Tiempos**: salen del tiempo local de la toma en `st.start`. Cambia juntos `beats`, las funciones de toma que les corresponden y los efectos de sonido. El reproductor expone el texto de la narración y la pista `editorial_pulse` como metadatos. El audio se agrega en producción.
- **Cuentas**: se usa el pago anual en efectivo dividido entre el precio de compra. Si cambias el ejemplo, actualiza juntos el precio inicial, el cupón, el indicador, el número de monedas, las etiquetas del pizarrón, la fracción final y la narración.
- **Reproducción**: usa Canvas 2D y el import local de `Vector2` de Three.js para la geometría de los brazos. Con el servidor del repositorio corriendo, abre la versión [horizontal](demo/index.html?aspect=16:9) o [vertical](demo/index.html?aspect=9:16). Agrega `&safe=1` para revisar el área segura.

[Metadatos del estilo](style.json)
