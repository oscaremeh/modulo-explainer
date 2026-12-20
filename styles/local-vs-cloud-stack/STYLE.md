# 81 · Atado a la nube contra IA local y soberana

El rastro de un paquete de datos en verde menta y rojo oxidado. El rack y la GPU comparten un mismo bus físico, para que quien ve el video pueda seguir la misma petición en cada corte.

## Corte de veinte segundos

Empieza con los dos destinos a la vista. La cámara avanza hacia la izquierda, a la fila saturada; el foco sube hacia la copia que se escapa, y luego sale un ticket con orilla dentada del medidor. El último corte cruza el bus hasta la GPU mientras su escudo se cierra.

| Tiempo | Toma | Texto en pantalla |
| --- | --- | --- |
| 0–4 s | Una sola instrucción. | HOSTED  ←  REQUEST  →  LOCAL |
| 4–8 s | La fila está llena. | CLOUD GATE   /   RETRY AFTER 8s |
| 8–12 s | Se escapa una copia. | EGRESS TRACE   /   1 COPY |
| 12–16 s | El medidor sigue corriendo. | TOKEN LEDGER   /   METERED |
| 16–20 s | Todo se queda en el equipo. | 0ms Queue · 100% Private · $0/tok |

## Cómo adaptar el video

`requestBus` dibuja la fila, `drawEgress` sigue a la copia y `tokenReceipt` muestra el consumo. Edita `gpuDie` para cambiar la silueta del hardware local. En los dos formatos, deja los componentes de la nube a la izquierda y la ejecución local a la derecha.

Los números del final describen la GPU que se muestra: aislada y sin carga. El tiempo en la fila no incluye el tiempo de inferencia. El precio por token es un cobro de la API. El hardware y la luz son costos aparte.

En horizontal, el título va junto al dibujo. En vertical, el título se sube arriba del dibujo. Deja el texto importante en la capa de texto del escenario y respeta el carril de subtítulos de abajo cuando cambies la figura. Los cuatro textos de subtítulos también son el texto de la narración. La línea de tiempo de efectos de Foley está en `EVENTS`, con `cyber_grid` como base musical.
