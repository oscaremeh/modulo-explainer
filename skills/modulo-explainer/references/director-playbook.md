# Manual del director de videos explicativos (`DIRECTOR.md`)

> **Idea central**: Si le pides «un video» a un agente de código cualquiera, te arma una presentación de diapositivas aburrida o un tablero SaaS azul oscuro lleno de rectángulos redondeados que brillan. Si se lo pides a un **director de videos explicativos**, cada idea se vuelve **un lugar o un suceso físico**: un cuarto de concreto con sol, un barco de papel en un mar oscuro, un tanque de vidrio que se vacía por doce válvulas de latón, o un monolito de un kilómetro de alto que proyecta sombras en el desierto. Todo eso con tipografía escultórica y diseño de sonido a `-14 LUFS`.

---

## 0. Manifiesto de dirección de arte del mundo físico (estándar de 95 puntos)

Antes de escribir una sola línea de código de la escena, pasa estas 4 pruebas:

1. **Consecuencia física, no tarjetas de tablero**: Exige una idea visual de una sola frase: *«El espectador ve **[objeto físico]** hacer **[acción física]** en **[entorno creíble]**, y así entiende **[idea]**.»* Nunca metas una idea en paneles oscuros genéricos, barras de estado o barras de progreso decorativas si un objeto físico (`core/runtime/physical-world.js`) puede mostrar la tensión directo.
2. **La prueba de dos segundos sin texto**: Esconde todo el texto por 2 segundos. ¿La luz, la escala y la acción física todavía cuentan la tensión principal? Si al quitar el texto solo quedan rectángulos brillantes, rediseña la escena alrededor de una metáfora en el espacio.
3. **La luz cuenta la historia (rompe la moda de la interfaz oscura)**: No pongas todos los videos en azul oscuro neón `#090D16`. Alterna con intención entre luz de día de museo (`gallery-daylight`), cielo a gran altura (`stratosphere-noon`), sombras largas de tarde (`desert-monument`), arquitectura con sol (`sunlit-concrete`), agua al atardecer (`sunset-ocean`) y maquetas de arquitectura con reflector (`noir-maquette`), con `ACESFilmicToneMapping` y sombras reales en el piso con `PCFSoftShadowMap`.
4. **Poco texto, muy cuidado (límite de texto)**: Trata el texto como una **masa escultórica monumental** (`drawMonumentType`) o como una **guía tranquila, sin bordes** (`drawPhysicalCaption`). Usa **máximo 1 frase o número principal + 1 línea corta de apoyo por momento**. Borra las etiquetas chiquitas en mayúsculas (`01 / MODULE`, `SYSTEM LIVE`) y las cajas negras pesadas de subtítulos, a menos que el estilo muestre a propósito una terminal o una señal de noticiero.

---

## 1. Las 5 reglas de oro para que la gente se quede viendo

### Regla 1 · Abre con una paradoja física o una interrupción (0.0 s a 3.5 s)
Nunca abras con una diapositiva que diga *«Bienvenidos a nuestro video sobre X»*.
Abre directo con **escala física, una contradicción o algo que rompa la cuarta pared** (por ejemplo, una diapositiva corporativa blanca y aburrida hecha a propósito con `drawBoringCorporateSlide`, donde la curva roja atraviesa el techo y luego `drawPaperTearOverlay` rompe el papel y abre un mundo 3D).

### Regla 2 · Cámara con motivo y pausas ganadas (`stage.useCamera` / rig 3D)
El movimiento de cámara debe **mostrar la escala o cambiar cómo ve el espectador el objeto** (subir por un rascacielos de 1.3 km entre las nubes, hundirse bajo la superficie del mar, o quedarse fija en un cuarto con sol mientras un rayo desviado 1° no da en el blanco). Nunca flotar sin rumbo solo para que algo se mueva.

### Regla 3 · Construye la imagen poco a poco (nunca todo en `t=0`)
Haz aparecer los elementos en el mismo orden en que los dice el narrador:
1. Primero el contenedor o la cuadrícula de coordenadas (`0.0s–0.3s`).
2. Luego anima la curva, el arco de ruta o la estructura principal (`0.3s–1.6s`) con `spring()` o `Easing.easeOutQuart`.
3. Lanza el resaltado, sello o señal justo en el momento del remate (`1.6s–2.4s`), junto con un efecto de sonido exacto al cuadro (`marker`, `pop`, `stamp`, `sub_drop`).
4. Sostén `0.8s–1.2s` para que el ojo entienda la idea antes de pasar a lo siguiente.

### Regla 4 · Diseño nativo para los dos formatos (`16:9` y `9:16`)
Nunca pongas franjas negras ni recortes un lienzo `16:9` para hacerlo `9:16`. Revisa `stage.isPortrait`:
- **`16:9` horizontal (`1920×1080`)**: Zona segura `x: 96..1824, y: 72..988`. Usa dos columnas asimétricas, líneas de tiempo anchas y mapas panorámicos.
- **`9:16` Shorts / Reels / TikTok (`1080×1920`)**: Zona segura `x: 72..1008, y: 140..1700` (deja espacio para la interfaz de la plataforma arriba y abajo). Pon los títulos encima de tarjetas altas y, cuando ayude, cambia las gráficas de muchas barras verticales por barras horizontales.

### Regla 5 · Revisión automática obligatoria (`readcheck.mjs`)
Antes de entregarle cualquier video al usuario:
1. Cada etiqueta visible dibujada con `stage.drawText` / `stage.drawChip` se proyecta en automático con la matriz de transformación 2D activa y se registra en `window.__EXPLAINER_READCHECK__(t)`.
2. Corre `node core/render/readcheck.mjs <target> --aspect both`.
3. Corrige todo lo que se salga del cuadro o los textos encimados (más de `32%` de cruce entre cajas) antes de generar el MP4 final.

---

## 2. Mapa de sonido y ritmo

| Acción visual | Efecto procedural recomendado (`core/audio/synth_audio.py`) | Volumen recomendado |
| --- | --- | :---: |
| Entra una tarjeta o papel | `paper_flip` o `whoosh` | `0.65 – 0.80` |
| Pasa un marcador o resaltador | `marker` | `0.75 – 0.90` |
| Aparece una cifra o un pin | `pop` o `chime` | `0.60 – 0.75` |
| Sello grande, golpe de nivel o veredicto | `stamp` o `sub_drop` | `0.75 – 0.85` |
| Se escribe código o un comando | `keystroke` | `0.45 – 0.60` |
| Radar del mapa o fijar datos | `radar_ping` o `data_tick` | `0.55 – 0.70` |
| Tensión antes de revelar algo | `riser` | `0.65 – 0.75` |

Combina los efectos con uno de los 6 fondos musicales procedurales (`editorial_pulse`, `minimal_pad`, `cyber_grid`, `docu_drone`, `bento_warm`, `finance_drive`). `mix_master.py` baja la música `-9 dB` en automático cuando habla el narrador y ajusta el master a **`-14 LUFS`**.
