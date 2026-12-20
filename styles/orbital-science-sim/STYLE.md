# Simulación espacial 3D científica de divulgación astronómica

**La luz alrededor de un agujero negro** sigue a un telescopio en órbita que cruza el borde de la Tierra, corta a un flujo de salida de una estrella y luego pasa de un disco lejano a la luz que envuelve a un agujero negro. Las dos últimas tomas cuentan la explicación solo con el movimiento de la luz.

La demo usa imágenes originales generadas por procedimiento. Un observatorio en órbita ocupa el primer plano en la toma del amanecer.

## Diseño de tomas

| Segundos | Cámara y sujeto | Qué conservar |
| --- | --- | --- |
| 0–4 | Sigue al telescopio en un arco circular y acércate a su apertura abierta. | Mantén las dos alas solares en cuadro. Un amanecer cálido roza la parte alta de las nubes bajo un borde azul delgado. |
| 4–9 | Corta al flujo de salida. Cambia el ángulo de vista mientras las partículas trazadoras cruzan el cuadro. | Capas polares color durazno se enciman sobre una cintura ecuatorial azul. El centro sigue translúcido. |
| 9–14 | Acércate al disco mientras la línea de visión sube de 5° a 11° sobre su plano. | Mantén todo el disco contra la franja de polvo de la galaxia el tiempo suficiente para que se note el cambio de escala. |
| 14–19 | Corta por encima de la sombra y sigue el lado lejano del disco sobre el anillo interior delgado. | Deja una franja negra entre los dos arcos. Deja que el disco exterior llene las esquinas. |
| 19–24 | Invierte la vista desde dentro del hueco del disco y gira hacia el campo de estrellas. | Deja que el flujo del primer plano caiga sobre la parte baja del cuadro. Deja el cielo visible arriba. |

## Color, luz y texto

- Conserva un cielo neutro **#060606** y una sombra totalmente negra. El crepúsculo de la Tierra tiende a **#1B1C30**. El plano de la galaxia usa una bruma amplia, una franja de polvo más angosta en **#80604E** y fuentes de luz puntuales finas.
- Guarda **#9991B8** y **#E1D6E7** para el flujo de salida difuso. Usa un disco exterior rojo más oscuro, con **#F67720**, **#F9D972** y **#FDF8B1** en los filamentos más calientes. El disco emite su propia luz.
- Usa Helvetica Neue o Arial en mayúsculas y minúsculas. Pon un solo sujeto y una lectura corta en el área segura. Desvanece la lectura antes del corte. Deja los últimos diez segundos sin texto. Usa `?nocap=1` para obtener tomas limpias.

## Notas de implementación

La demo usa Three.js local y el `ExplainerStage` del proyecto. El escenario combina el lienzo WebGL y registra las dos líneas con `st.drawText`. Las cámaras de 1920 × 1080 y 1080 × 1920 usan desplazamientos, escalas de lente y distancias de seguimiento del telescopio distintas. Usa `?aspect=9:16` para la composición vertical.

La tabla de órbitas integra las trayectorias de la luz en el modelo de Schwarzschild, en unidades del radio de Schwarzschild. En cada pixel, el shader busca los dos primeros cruces del ecuador. El ángulo inverso toma muestras de la rama capturada. El ángulo mostrado viene del mismo parámetro de cámara que el disco. El cielo, las temperaturas del gas, los tiempos de órbita y el flujo de salida son ilustrativos. La demo no tiene datos medidos por telescopios.

Edita los cortes en `shots` y el encuadre en `frame()`. Las fases de las partículas y los datos de las texturas se generan con semilla una sola vez. Todo lo que cambia depende del tiempo que se pide. Usa la música de fondo `docu_drone` y deja los efectos de corte por debajo de la narración.
