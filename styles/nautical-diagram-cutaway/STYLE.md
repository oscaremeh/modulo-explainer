# Cortes de ingeniería naval · Diagramas vectoriales en corte de ingeniería náutica

Un trimarán se inclina hacia un lado. El agua se queda plana, así que se ve cómo el flotador que baja desplaza más agua. Luego, dos flechas iguales muestran por qué importa dónde está aplicada esa fuerza.

## Dirección de arte

- **Cuadro inicial**: pon letras pesadas en cursiva, naranja y blanco, sobre una cuadrícula de mar azul profundo. Agrupa un remolcador y un ferry bajo tachones rojos y resalta el trimarán en verde lima. Las marcas señalan el diseño de tres cascos en la pregunta inicial.
- **Barcos**: modela los cascos a partir de secciones a lo largo de la quilla. Usa cubiertas blancas, láminas gris azulado, pintura roja bajo el agua, ventanales oscuros que dan la vuelta, barandales, radar y dos ventilas. Guarda el brillo de la silueta para el inicio.
- **Cámara**: proyecta con una matriz ortográfica de Three.js sobre Canvas. Corta de una vista alta desde la proa a la vista en planta, la vista de costado y los cortes transversales. Deja que la cámara se mueva suavemente. Mantén horizontal la línea de flotación mientras el barco gira.
- **Lenguaje del diagrama**: deja las etiquetas derechas, con líneas guía cortas. El naranja sigue al casco principal y al peso. El verde lima sigue a los flotadores, la fuerza hacia arriba y el brazo de palanca horizontal. Los cortes y la comparación de fuerzas son esquemáticos. En la comparación, las flechas tienen el mismo largo para que solo cambie la distancia.
- **Vertical**: pon el barco principal arriba de los dos barcos más chicos. Gira la vista en planta con la proa hacia abajo, junta el perfil con su corte transversal y apila la comparación de palanca de arriba abajo. Deja los subtítulos en el área segura de abajo.

## 24 segundos a 30 fps

| Tiempo (s) | Imagen |
| --- | --- |
| 0–4 | Escoge de la flota el barco de tres cascos. |
| 4–8 | Traza el casco central y los dos flotadores laterales a través de la cubierta. |
| 8–12 | Quita el casco exterior, muestra la sala de máquinas y marca el corte. |
| 12–16 | Sigue el flotador sumergido y el aumento de la flotación. |
| 16–20.5 | Mueve la misma fuerza hacia arriba más lejos del eje de balanceo. |
| 20.5–24 | Regresa al trimarán navegando, con tres estelas de espuma. |

Usa una lectura explicativa tranquila sobre `editorial_pulse`. Sincroniza los clics suaves, el ping de sonar y las campanadas con los cambios del dibujo. El HTML entrega las señales de subtítulos y los eventos de sonido procedurales. Una pista de voz grabada se puede alinear por separado.
