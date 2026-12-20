# Ganchos para retener y metáforas visuales

## 1. Fórmulas para el gancho de los primeros 3 segundos
1. **La paradoja del precio**: Muestra el precio de etiqueta (`$29`) junto al costo oculto por unidad (`$92`) y luego estampa la pérdida (`-$19`).
2. **La brecha que se abre**: Dibuja dos líneas que salen juntas en un año base (`1995`) y luego se separan de golpe (`+410%` contra `+12%`).
3. **El mito tachado**: Pon la frase que todos creen, pasa una barra de censura o una línea que tache la palabra falsa y estampa encima la causa real.
4. **El susto de la escala**: Pon un objeto o cifra conocida a la izquierda (`1px` o `$1K`) y mueve la cámara a la derecha mientras la barra de comparación cruza todo el lienzo.
5. **El zoom al cuello de botella**: Empieza en el mapa del mundo y acerca 3x a un estrecho, a la llegada de un cable o al único punto por donde pasa el 80% del flujo.

## 2. Cómo convertir ideas abstractas en movimiento con código
Nunca pongas un muro de viñetas en pantalla. Convierte cada párrafo en una de estas 8 estructuras visuales deterministas:

| Tipo de idea | Estructura visual en `primitives.js` / `motion.js` |
| --- | --- |
| Causa → efecto / proceso en cadena | `drawFlowEdge` con paquetes brillantes animados entre nodos `drawCard` |
| Antes y después / A contra B | Pantalla dividida o `drawBarChart` con colores de acento opuestos |
| Crecimiento o caída en el tiempo | `drawLineChart` con degradado de área y un chip que sigue la punta |
| Mecánica financiera o de mercado | `drawCandlestickChart` + promedio móvil, o `drawDonutChart` |
| Geografía / cadena de suministro | `drawWorldMap` + `lonLatToXY` + `drawRouteArc` + `drawMapPin` |
| Capas de un sistema o de hardware | Pila 2.5D con `drawIsoPrism` o capas verticales separadas en Three.js |
| Flujo de software / terminal | `drawWindowChrome` con código o terminal que se escribe solo y zoom al cursor |
| Probabilidad / interés compuesto | Simulación de 120 puntos con `createRng` que caen en cubetas, siempre igual |
