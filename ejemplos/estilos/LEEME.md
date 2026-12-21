# Un ejemplo en español por cada estilo

Aquí hay **132 videos de ejemplo**, uno por cada estilo de `styles/`. Cada uno trae un tema propio en español (no es copia del demo original), voz de México y subtítulos palabra por palabra. Todos son horizontales (16:9).

Cada carpeta tiene:

| Archivo | Qué es |
|---|---|
| `index.html` | La animación. Se abre en el navegador o se convierte en video. |
| `vista.webp` | Vista previa animada (la que ves abajo). |
| `audio/guion.txt` | Lo que dice la voz. |
| `audio/voz.m4a` | La voz ya grabada (es-MX-JorgeNeural). |
| `audio/subtitulos.json` y `.srt` | Tiempos de cada palabra. |

Notas de arte:

- `halftone-editorial-map`: la ciudad está dibujada a propósito.
- `finance-diorama-3d` y `polity-year-morph` usan pinturas y relieve incrustados.

Los MP4 terminados van aparte, en la sección **Releases** del repo, para que el repo pese poco.

## Hacer cualquiera de los videos

Desde la carpeta raíz del repo (cambia `<estilo>` por el nombre de la carpeta):

```bash
node core/build-film.mjs ejemplos/estilos/<estilo>/index.html --aspect 16:9 --fps 30 --out salida/estilos/<estilo>.mp4
node ejemplos/poner-voz.mjs ejemplos/estilos/<estilo>/index.html salida/estilos/<estilo>.mp4
```

El primero hace la imagen con música y efectos; el segundo le pone la voz. Para verlo en el navegador: `npm run serve` y abre `http://127.0.0.1:4173/ejemplos/estilos/<estilo>/index.html`.

Si quieres otra voz o cambiar el guion, edita `audio/guion.txt` y vuelve a grabarla:

```bash
.venv/bin/python core/audio/tts_align.py --script-file ejemplos/estilos/<estilo>/audio/guion.txt --lang es \
  --out-wav ejemplos/estilos/<estilo>/audio/voz.wav \
  --out-json ejemplos/estilos/<estilo>/audio/subtitulos.json \
  --out-srt ejemplos/estilos/<estilo>/audio/subtitulos.srt
```

`poner-voz.mjs` usa `voz.wav` si existe y, si no, `voz.m4a`. Si cambias el guion, revisa también los tiempos de las escenas en `index.html`.

## Productos y apps

<table>
<tr>
<td align="center" width="33%"><a href="laptop-3d-showcase/index.html"><img src="laptop-3d-showcase/vista.webp" width="260" alt="Una laptop de una sola pieza · Estudio con luz de día"></a><br><b>Una laptop de una sola pieza · Estudio con luz de día</b><br><sub><code>laptop-3d-showcase</code> · 20 s</sub></td>
<td align="center" width="33%"><a href="saas-spatial-tour/index.html"><img src="saas-spatial-tour/vista.webp" width="260" alt="Un prisma entre tres marcos"></a><br><b>Un prisma entre tres marcos</b><br><sub><code>saas-spatial-tour</code> · 20 s</sub></td>
<td align="center" width="33%"><a href="phone-spatial-reel/index.html"><img src="phone-spatial-reel/vista.webp" width="260" alt="Una app para dividir la cuenta — modulo-explainer"></a><br><b>Una app para dividir la cuenta — modulo-explainer</b><br><sub><code>phone-spatial-reel</code> · 20 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="spatial-command-k/index.html"><img src="spatial-command-k/vista.webp" width="260" alt="Tus notas a dos teclas"></a><br><b>Tus notas a dos teclas</b><br><sub><code>spatial-command-k</code> · 20 s</sub></td>
<td align="center" width="33%"><a href="github-3d-skyline/index.html"><img src="github-3d-skyline/vista.webp" width="260" alt="Un año de código hecho ciudad — modulo-explainer"></a><br><b>Un año de código hecho ciudad — modulo-explainer</b><br><sub><code>github-3d-skyline</code> · 20 s</sub></td>
<td align="center" width="33%"><a href="bento-keynote/index.html"><img src="bento-keynote/vista.webp" width="260" alt="Una computadora por dentro"></a><br><b>Una computadora por dentro</b><br><sub><code>bento-keynote</code> · 20 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="launch-day-teaser/index.html"><img src="launch-day-teaser/vista.webp" width="260" alt="El voto del público en la feria de ciencias — modulo-explainer"></a><br><b>El voto del público en la feria de ciencias — modulo-explainer</b><br><sub><code>launch-day-teaser</code> · 20 s</sub></td>
<td align="center" width="33%"><a href="before-after-ux-slider/index.html"><img src="before-after-ux-slider/vista.webp" width="260" alt="Pagar el predial sin hacer fila"></a><br><b>Pagar el predial sin hacer fila</b><br><sub><code>before-after-ux-slider</code> · 20 s</sub></td>
<td align="center" width="33%"><a href="pricing-tier-magnet/index.html"><img src="pricing-tier-magnet/vista.webp" width="260" alt="Por qué gana el plan de en medio"></a><br><b>Por qué gana el plan de en medio</b><br><sub><code>pricing-tier-magnet</code> · 20 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="founder-mrr-milestone/index.html"><img src="founder-mrr-milestone/vista.webp" width="260" alt="Doce meses, mil clientes"></a><br><b>Doce meses, mil clientes</b><br><sub><code>founder-mrr-milestone</code> · 20 s</sub></td>
</tr>
</table>

## Videos cortos virales y conteos

<table>
<tr>
<td align="center" width="33%"><a href="kinetic-stomp-drums/index.html"><img src="kinetic-stomp-drums/vista.webp" width="260" alt="Lo nuevo de tu editor de video — modulo-explainer"></a><br><b>Lo nuevo de tu editor de video — modulo-explainer</b><br><sub><code>kinetic-stomp-drums</code> · 18 s</sub></td>
<td align="center" width="33%"><a href="social-thread-viral/index.html"><img src="social-thread-viral/vista.webp" width="260" alt="La taquería que se hizo viral"></a><br><b>La taquería que se hizo viral</b><br><sub><code>social-thread-viral</code> · 20 s</sub></td>
<td align="center" width="33%"><a href="year-recap-stories/index.html"><img src="year-recap-stories/vista.webp" width="260" alt="Tu año en música 2026"></a><br><b>Tu año en música 2026</b><br><sub><code>year-recap-stories</code> · 20 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="satire-punch-explainer/index.html"><img src="satire-punch-explainer/vista.webp" width="260" alt="Por qué apagar el ventilador de tu laptop sale caro"></a><br><b>Por qué apagar el ventilador de tu laptop sale caro</b><br><sub><code>satire-punch-explainer</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="quiz-countdown-hook/index.html"><img src="quiz-countdown-hook/vista.webp" width="260" alt="Acertijo: la esfera de oro — modulo-explainer"></a><br><b>Acertijo: la esfera de oro — modulo-explainer</b><br><sub><code>quiz-countdown-hook</code> · 20 s</sub></td>
<td align="center" width="33%"><a href="receipt-expose-scroll/index.html"><img src="receipt-expose-scroll/vista.webp" width="260" alt="Lo que de verdad cuesta una boda"></a><br><b>Lo que de verdad cuesta una boda</b><br><sub><code>receipt-expose-scroll</code> · 20 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="day30-challenge-tracker/index.html"><img src="day30-challenge-tracker/vista.webp" width="260" alt="Treinta días aprendiendo náhuatl"></a><br><b>Treinta días aprendiendo náhuatl</b><br><sub><code>day30-challenge-tracker</code> · 20 s</sub></td>
<td align="center" width="33%"><a href="quote-highlighter-reel/index.html"><img src="quote-highlighter-reel/vista.webp" width="260" alt="El margen recuerda · Subrayar un libro"></a><br><b>El margen recuerda · Subrayar un libro</b><br><sub><code>quote-highlighter-reel</code> · 20 s</sub></td>
<td align="center" width="33%"><a href="viral-retention-hook/index.html"><img src="viral-retention-hook/vista.webp" width="260" alt="Los primeros segundos de tu video"></a><br><b>Los primeros segundos de tu video</b><br><sub><code>viral-retention-hook</code> · 20 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="casually-minimal-doodle/index.html"><img src="casually-minimal-doodle/vista.webp" width="260" alt="El comité de la posada"></a><br><b>El comité de la posada</b><br><sub><code>casually-minimal-doodle</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="infographics-flat-motion/index.html"><img src="infographics-flat-motion/vista.webp" width="260" alt="El bono que rinde el doble · Infografía animada plana"></a><br><b>El bono que rinde el doble · Infografía animada plana</b><br><sub><code>infographics-flat-motion</code> · 24 s</sub></td>
</tr>
</table>

## Flujos de IA y reseñas de tecnología

<table>
<tr>
<td align="center" width="33%"><a href="agent-swarm-orch/index.html"><img src="agent-swarm-orch/vista.webp" width="260" alt="Muchos agentes, una tarea"></a><br><b>Muchos agentes, una tarea</b><br><sub><code>agent-swarm-orch</code> · 20 s</sub></td>
<td align="center" width="33%"><a href="cinema-code-diff/index.html"><img src="cinema-code-diff/vista.webp" width="260" alt="Un índice que acelera la búsqueda — modulo-explainer"></a><br><b>Un índice que acelera la búsqueda — modulo-explainer</b><br><sub><code>cinema-code-diff</code> · 20 s</sub></td>
<td align="center" width="33%"><a href="cli-terminal-launch/index.html"><img src="cli-terminal-launch/vista.webp" width="260" alt="Publica tu sitio con un solo comando"></a><br><b>Publica tu sitio con un solo comando</b><br><sub><code>cli-terminal-launch</code> · 20 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="llm-transformer-3d/index.html"><img src="llm-transformer-3d/vista.webp" width="260" alt="Dentro de un modelo de lenguaje — El gato bebe su…"></a><br><b>Dentro de un modelo de lenguaje — El gato bebe su…</b><br><sub><code>llm-transformer-3d</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="system-arch-iso/index.html"><img src="system-arch-iso/vista.webp" width="260" alt="Diseño de sistemas: la memoria caché"></a><br><b>Diseño de sistemas: la memoria caché</b><br><sub><code>system-arch-iso</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="algorithm-canvas/index.html"><img src="algorithm-canvas/vista.webp" width="260" alt="A ciegas o con rumbo: dos búsquedas cruzan el río"></a><br><b>A ciegas o con rumbo: dos búsquedas cruzan el río</b><br><sub><code>algorithm-canvas</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="intuitive-3d-physics/index.html"><img src="intuitive-3d-physics/vista.webp" width="260" alt="El transistor: un interruptor sin piezas que se muevan"></a><br><b>El transistor: un interruptor sin piezas que se muevan</b><br><sub><code>intuitive-3d-physics</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="kinetic-data-poster/index.html"><img src="kinetic-data-poster/vista.webp" width="260" alt="Un año en la armadora eléctrica · Póster de datos en movimiento"></a><br><b>Un año en la armadora eléctrica · Póster de datos en movimiento</b><br><sub><code>kinetic-data-poster</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="stat-chart-race/index.html"><img src="stat-chart-race/vista.webp" width="260" alt="Mil años de males: una carrera simulada, 1000–2026"></a><br><b>Mil años de males: una carrera simulada, 1000–2026</b><br><sub><code>stat-chart-race</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="ai-risk-creature-fable/index.html"><img src="ai-risk-creature-fable/vista.webp" width="260" alt="La IA guardiana y la calificación perfecta"></a><br><b>La IA guardiana y la calificación perfecta</b><br><sub><code>ai-risk-creature-fable</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="ai-automation-pipeline/index.html"><img src="ai-automation-pipeline/vista.webp" width="260" alt="Un video de cocina, muchas publicaciones · Flujo automático con IA"></a><br><b>Un video de cocina, muchas publicaciones · Flujo automático con IA</b><br><sub><code>ai-automation-pipeline</code> · 20 s</sub></td>
<td align="center" width="33%"><a href="old-vs-new-workflow/index.html"><img src="old-vs-new-workflow/vista.webp" width="260" alt="Un trámite, dos caminos"></a><br><b>Un trámite, dos caminos</b><br><sub><code>old-vs-new-workflow</code> · 20 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="prompt-to-profit-loop/index.html"><img src="prompt-to-profit-loop/vista.webp" width="260" alt="El volante del contenido"></a><br><b>El volante del contenido</b><br><sub><code>prompt-to-profit-loop</code> · 20 s</sub></td>
<td align="center" width="33%"><a href="side-hustle-scoreboard/index.html"><img src="side-hustle-scoreboard/vista.webp" width="260" alt="¿Qué negocio digital rinde más?"></a><br><b>¿Qué negocio digital rinde más?</b><br><sub><code>side-hustle-scoreboard</code> · 20 s</sub></td>
<td align="center" width="33%"><a href="api-cost-showdown/index.html"><img src="api-cost-showdown/vista.webp" width="260" alt="¿Cuánto cuesta un litro de agua?"></a><br><b>¿Cuánto cuesta un litro de agua?</b><br><sub><code>api-cost-showdown</code> · 20 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="local-vs-cloud-stack/index.html"><img src="local-vs-cloud-stack/vista.webp" width="260" alt="¿Dónde piensa tu asistente?"></a><br><b>¿Dónde piensa tu asistente?</b><br><sub><code>local-vs-cloud-stack</code> · 20 s</sub></td>
<td align="center" width="33%"><a href="tool-stack-blueprint/index.html"><img src="tool-stack-blueprint/vista.webp" width="260" alt="Un maestro, un estudio de video"></a><br><b>Un maestro, un estudio de video</b><br><sub><code>tool-stack-blueprint</code> · 20 s</sub></td>
<td align="center" width="33%"><a href="chip-cutaway-3d/index.html"><img src="chip-cutaway-3d/vista.webp" width="260" alt="Dentro del chip de una consola"></a><br><b>Dentro del chip de una consola</b><br><sub><code>chip-cutaway-3d</code> · 24 s</sub></td>
</tr>
</table>

## Investigaciones, fraudes y crímenes reales

<table>
<tr>
<td align="center" width="33%"><a href="tech-empire-noir/index.html"><img src="tech-empire-noir/vista.webp" width="260" alt="El chip que aprendió a ver | De los videojuegos a la IA"></a><br><b>El chip que aprendió a ver | De los videojuegos a la IA</b><br><sub><code>tech-empire-noir</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="halftone-editorial-map/index.html"><img src="halftone-editorial-map/vista.webp" width="260" alt="Torres delgadas entre el mar y la montaña · Editorial en semitonos y mapa en relieve"></a><br><b>Torres delgadas entre el mar y la montaña · Editorial en semitonos y mapa en relieve</b><br><sub><code>halftone-editorial-map</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="magnates-corkboard/index.html"><img src="magnates-corkboard/vista.webp" width="260" alt="Tres señales de una empresa fachada"></a><br><b>Tres señales de una empresa fachada</b><br><sub><code>magnates-corkboard</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="split-timeline-heist/index.html"><img src="split-timeline-heist/vista.webp" width="260" alt="La fuga del coche dorado"></a><br><b>La fuga del coche dorado</b><br><sub><code>split-timeline-heist</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="creator-rise-fall/index.html"><img src="creator-rise-fall/vista.webp" width="260" alt="Millones menos en tres horas · historia inventada"></a><br><b>Millones menos en tres horas · historia inventada</b><br><sub><code>creator-rise-fall</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="aviation-blackbox-radar/index.html"><img src="aviation-blackbox-radar/vista.webp" width="260" alt="Vuelo 408 • Después del último eco"></a><br><b>Vuelo 408 • Después del último eco</b><br><sub><code>aviation-blackbox-radar</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="crime-room-3d/index.html"><img src="crime-room-3d/vista.webp" width="260" alt="Siete segundos en la bóveda B"></a><br><b>Siete segundos en la bóveda B</b><br><sub><code>crime-room-3d</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="ponzi-pyramid-collapse/index.html"><img src="ponzi-pyramid-collapse/vista.webp" width="260" alt="La flor de la abundancia, al descubierto"></a><br><b>La flor de la abundancia, al descubierto</b><br><sub><code>ponzi-pyramid-collapse</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="ink-docu-essay/index.html"><img src="ink-docu-essay/vista.webp" width="260" alt="Solo un rato más"></a><br><b>Solo un rato más</b><br><sub><code>ink-docu-essay</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="aviation-design-chronicle/index.html"><img src="aviation-design-chronicle/vista.webp" width="260" alt="Boreal · Sobre el Polo Norte"></a><br><b>Boreal · Sobre el Polo Norte</b><br><sub><code>aviation-design-chronicle</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="heist-blueprint-cutout/index.html"><img src="heist-blueprint-cutout/vista.webp" width="260" alt="La máscara que salió de su vitrina • Caso en papel recortado"></a><br><b>La máscara que salió de su vitrina • Caso en papel recortado</b><br><sub><code>heist-blueprint-cutout</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="noir-mystery-dossier/index.html"><img src="noir-mystery-dossier/vista.webp" width="260" alt="Testigos en la escalera"></a><br><b>Testigos en la escalera</b><br><sub><code>noir-mystery-dossier</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="historic-campaign-3d/index.html"><img src="historic-campaign-3d/vista.webp" width="260" alt="Salamina, el estrecho que salvó a Grecia — modulo-explainer"></a><br><b>Salamina, el estrecho que salvó a Grecia — modulo-explainer</b><br><sub><code>historic-campaign-3d</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="noir-night-3d/index.html"><img src="noir-night-3d/vista.webp" width="260" alt="La segunda luz"></a><br><b>La segunda luz</b><br><sub><code>noir-night-3d</code> · 24 s</sub></td>
</tr>
</table>

## Negocios, dinero y mapas del mundo

<table>
<tr>
<td align="center" width="33%"><a href="3d-globe-network/index.html"><img src="3d-globe-network/vista.webp" width="260" alt="Internet viaja bajo el mar"></a><br><b>Internet viaja bajo el mar</b><br><sub><code>3d-globe-network</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="geopolitics-chokepoint/index.html"><img src="geopolitics-chokepoint/vista.webp" width="260" alt="Una sola salida al mar: el estrecho de Ormuz — modulo-explainer"></a><br><b>Una sola salida al mar: el estrecho de Ormuz — modulo-explainer</b><br><sub><code>geopolitics-chokepoint</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="wealth-compounding/index.html"><img src="wealth-compounding/vista.webp" width="260" alt="Cómo crece tu ahorro"></a><br><b>Cómo crece tu ahorro</b><br><sub><code>wealth-compounding</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="macro-cycle-clock/index.html"><img src="macro-cycle-clock/vista.webp" width="260" alt="El ciclo de las tasas de interés"></a><br><b>El ciclo de las tasas de interés</b><br><sub><code>macro-cycle-clock</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="rich-vs-broke-cashflow/index.html"><img src="rich-vs-broke-cashflow/vista.webp" width="260" alt="Un mismo sueldo, dos caminos"></a><br><b>Un mismo sueldo, dos caminos</b><br><sub><code>rich-vs-broke-cashflow</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="inflation-basket-shrink/index.html"><img src="inflation-basket-shrink/vista.webp" width="260" alt="Cien dólares que compran menos — modulo-explainer"></a><br><b>Cien dólares que compran menos — modulo-explainer</b><br><sub><code>inflation-basket-shrink</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="spotlight-map-flyover/index.html"><img src="spotlight-map-flyover/vista.webp" width="260" alt="Islas: todo llega por barco — modulo-explainer"></a><br><b>Islas: todo llega por barco — modulo-explainer</b><br><sub><code>spotlight-map-flyover</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="empire-territory-timelapse/index.html"><img src="empire-territory-timelapse/vista.webp" width="260" alt="El efecto red: seis bodegas, ocho rutas"></a><br><b>El efecto red: seis bodegas, ocho rutas</b><br><sub><code>empire-territory-timelapse</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="battle-map-tactics/index.html"><img src="battle-map-tactics/vista.webp" width="260" alt="La tenaza de Aníbal: Cannas, 216 a. C."></a><br><b>La tenaza de Aníbal: Cannas, 216 a. C.</b><br><sub><code>battle-map-tactics</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="dark-wealth-cinema/index.html"><img src="dark-wealth-cinema/vista.webp" width="260" alt="La leyenda del ajedrez y el trigo"></a><br><b>La leyenda del ajedrez y el trigo</b><br><sub><code>dark-wealth-cinema</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="metro-line-growth/index.html"><img src="metro-line-growth/vista.webp" width="260" alt="Una bahía, un siglo: así crece una red de metro"></a><br><b>Una bahía, un siglo: así crece una red de metro</b><br><sub><code>metro-line-growth</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="ops-room-track/index.html"><img src="ops-room-track/vista.webp" width="260" alt="La carta de operaciones: seguir una flota en tiempo real"></a><br><b>La carta de operaciones: seguir una flota en tiempo real</b><br><sub><code>ops-room-track</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="military-toe-cards/index.html"><img src="military-toe-cards/vista.webp" width="260" alt="¿Por qué una tercera ambulancia? · Tarjetas de organización"></a><br><b>¿Por qué una tercera ambulancia? · Tarjetas de organización</b><br><sub><code>military-toe-cards</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="siege-fortress-diagram/index.html"><img src="siege-fortress-diagram/vista.webp" width="260" alt="Una ciudad bajo sitio — modulo-explainer"></a><br><b>Una ciudad bajo sitio — modulo-explainer</b><br><sub><code>siege-fortress-diagram</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="naval-convoy-chart/index.html"><img src="naval-convoy-chart/vista.webp" width="260" alt="Así viajaba un convoy — modulo-explainer"></a><br><b>Así viajaba un convoy — modulo-explainer</b><br><sub><code>naval-convoy-chart</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="polity-year-morph/index.html"><img src="polity-year-morph/vista.webp" width="260" alt="Del desierto a al-Ándalus, 632–721"></a><br><b>Del desierto a al-Ándalus, 632–721</b><br><sub><code>polity-year-morph</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="empire-rank-timeline/index.html"><img src="empire-rank-timeline/vista.webp" width="260" alt="Imperios gigantes • Cinco cumbres de 720 a 1920"></a><br><b>Imperios gigantes • Cinco cumbres de 720 a 1920</b><br><sub><code>empire-rank-timeline</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="border-microcartography/index.html"><img src="border-microcartography/vista.webp" width="260" alt="3 países atrapados con récord"></a><br><b>3 países atrapados con récord</b><br><sub><code>border-microcartography</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="geo-puzzle-diagram/index.html"><img src="geo-puzzle-diagram/vista.webp" width="260" alt="Dos ríos que le ganaron tierra al mar"></a><br><b>Dos ríos que le ganaron tierra al mar</b><br><sub><code>geo-puzzle-diagram</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="nation-animated-chronicle/index.html"><img src="nation-animated-chronicle/vista.webp" width="260" alt="Un país borrado del mapa • Polonia, 1772–1918"></a><br><b>Un país borrado del mapa • Polonia, 1772–1918</b><br><sub><code>nation-animated-chronicle</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="rise-fall-map-essay/index.html"><img src="rise-fall-map-essay/vista.webp" width="260" alt="Por qué Rusia vendió Alaska"></a><br><b>Por qué Rusia vendió Alaska</b><br><sub><code>rise-fall-map-essay</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="ancient-civ-mapboard/index.html"><img src="ancient-civ-mapboard/vista.webp" width="260" alt="¿De dónde vinieron los filisteos? — modulo-explainer"></a><br><b>¿De dónde vinieron los filisteos? — modulo-explainer</b><br><sub><code>ancient-civ-mapboard</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="token-senate-diagram/index.html"><img src="token-senate-diagram/vista.webp" width="260" alt="El voto del trigo — modulo-explainer"></a><br><b>El voto del trigo — modulo-explainer</b><br><sub><code>token-senate-diagram</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="flotilla-track-diagram/index.html"><img src="flotilla-track-diagram/vista.webp" width="260" alt="Vapores de gasolina: el primero en caer fue el último en hundirse"></a><br><b>Vapores de gasolina: el primero en caer fue el último en hundirse</b><br><sub><code>flotilla-track-diagram</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="finance-diorama-3d/index.html"><img src="finance-diorama-3d/vista.webp" width="260" alt="El auge · Así revienta una burbuja"></a><br><b>El auge · Así revienta una burbuja</b><br><sub><code>finance-diorama-3d</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="pastel-vector-econ/index.html"><img src="pastel-vector-econ/vista.webp" width="260" alt="El precio de la última milla"></a><br><b>El precio de la última milla</b><br><sub><code>pastel-vector-econ</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="monument-scale-3d/index.html"><img src="monument-scale-3d/vista.webp" width="260" alt="Colosos a escala humana"></a><br><b>Colosos a escala humana</b><br><sub><code>monument-scale-3d</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="heraldic-war-parchment/index.html"><img src="heraldic-war-parchment/vista.webp" width="260" alt="La rebelión que frenó a Tiberio"></a><br><b>La rebelión que frenó a Tiberio</b><br><sub><code>heraldic-war-parchment</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="frontline-war-map/index.html"><img src="frontline-war-map/vista.webp" width="260" alt="Bielorrusia, 1944: cómo se cierra una bolsa"></a><br><b>Bielorrusia, 1944: cómo se cierra una bolsa</b><br><sub><code>frontline-war-map</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="flat-atlas-chronicle/index.html"><img src="flat-atlas-chronicle/vista.webp" width="260" alt="Cómo se borra una frontera"></a><br><b>Cómo se borra una frontera</b><br><sub><code>flat-atlas-chronicle</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="comic-history-stage/index.html"><img src="comic-history-stage/vista.webp" width="260" alt="Cuando dos pelean, gana el tercero — modulo-explainer"></a><br><b>Cuando dos pelean, gana el tercero — modulo-explainer</b><br><sub><code>comic-history-stage</code> · 24 s</sub></td>
</tr>
</table>

## Cómo funcionan las cosas y cortes en 3D

<table>
<tr>
<td align="center" width="33%"><a href="blackhole-glsl/index.html"><img src="blackhole-glsl/vista.webp" width="260" alt="¿Por qué un agujero negro parece un anillo?"></a><br><b>¿Por qué un agujero negro parece un anillo?</b><br><sub><code>blackhole-glsl</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="exploded-3d/index.html"><img src="exploded-3d/vista.webp" width="260" alt="Así se enfría un chip de IA"></a><br><b>Así se enfría un chip de IA</b><br><sub><code>exploded-3d</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="flat-vector-cosmos/index.html"><img src="flat-vector-cosmos/vista.webp" width="260" alt="Cada gota, un prisma"></a><br><b>Cada gota, un prisma</b><br><sub><code>flat-vector-cosmos</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="bio-cellular-micro/index.html"><img src="bio-cellular-micro/vista.webp" width="260" alt="El páncreas, fábrica escondida · Anatomía clínica"></a><br><b>El páncreas, fábrica escondida · Anatomía clínica</b><br><sub><code>bio-cellular-micro</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="wealth-scale-skyscraper/index.html"><img src="wealth-scale-skyscraper/vista.webp" width="260" alt="¿Cuántos cubos de un millón de pesos hacen mil millones?"></a><br><b>¿Cuántos cubos de un millón de pesos hacen mil millones?</b><br><sub><code>wealth-scale-skyscraper</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="dopamine-brain-spike/index.html"><img src="dopamine-brain-spike/vista.webp" width="260" alt="La dopamina y los premios rápidos"></a><br><b>La dopamina y los premios rápidos</b><br><sub><code>dopamine-brain-spike</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="clean-vector-explainer/index.html"><img src="clean-vector-explainer/vista.webp" width="260" alt="Por qué el primer paso cuesta tanto"></a><br><b>Por qué el primer paso cuesta tanto</b><br><sub><code>clean-vector-explainer</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="motorsport-crash-replay/index.html"><img src="motorsport-crash-replay/vista.webp" width="260" alt="Anatomía de un toque en la curva 4 — modulo-explainer"></a><br><b>Anatomía de un toque en la curva 4 — modulo-explainer</b><br><sub><code>motorsport-crash-replay</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="heritage-architecture-walk/index.html"><img src="heritage-architecture-walk/vista.webp" width="260" alt="Viga, arco y armadura: cómo se cubre un hueco"></a><br><b>Viga, arco y armadura: cómo se cubre un hueco</b><br><sub><code>heritage-architecture-walk</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="medical-cutaway-3d/index.html"><img src="medical-cutaway-3d/vista.webp" width="260" alt="Dentro de la nariz • Un rocío de agua salada"></a><br><b>Dentro de la nariz • Un rocío de agua salada</b><br><sub><code>medical-cutaway-3d</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="classical-temple-3d/index.html"><img src="classical-temple-3d/vista.webp" width="260" alt="La Atenas pintada"></a><br><b>La Atenas pintada</b><br><sub><code>classical-temple-3d</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="deep-space-flyby/index.html"><img src="deep-space-flyby/vista.webp" width="260" alt="Voyager 2 · La gran gira por los planetas gigantes"></a><br><b>Voyager 2 · La gran gira por los planetas gigantes</b><br><sub><code>deep-space-flyby</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="cellular-bio-3d/index.html"><img src="cellular-bio-3d/vista.webp" width="260" alt="Dentro de la célula • El motor de la ATP"></a><br><b>Dentro de la célula • El motor de la ATP</b><br><sub><code>cellular-bio-3d</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="crash-physics-3d/index.html"><img src="crash-physics-3d/vista.webp" width="260" alt="Golpe de refilón · Por qué el muro desvía al auto"></a><br><b>Golpe de refilón · Por qué el muro desvía al auto</b><br><sub><code>crash-physics-3d</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="evolution-agent-blobs/index.html"><img src="evolution-agent-blobs/vista.webp" width="260" alt="¿Siempre gana el que pelea?"></a><br><b>¿Siempre gana el que pelea?</b><br><sub><code>evolution-agent-blobs</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="civil-monolith-3d/index.html"><img src="civil-monolith-3d/vista.webp" width="260" alt="El contrapeso que levanta un puente"></a><br><b>El contrapeso que levanta un puente</b><br><sub><code>civil-monolith-3d</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="electromech-cutaway-3d/index.html"><img src="electromech-cutaway-3d/vista.webp" width="260" alt="Así gira el ventilador de tu compu"></a><br><b>Así gira el ventilador de tu compu</b><br><sub><code>electromech-cutaway-3d</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="science-scale-journeys/index.html"><img src="science-scale-journeys/vista.webp" width="260" alt="Más allá de las nubes"></a><br><b>Más allá de las nubes</b><br><sub><code>science-scale-journeys</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="pharma-moa-whiteboard/index.html"><img src="pharma-moa-whiteboard/vista.webp" width="260" alt="¿De dónde sale el ácido del estómago?"></a><br><b>¿De dónde sale el ácido del estómago?</b><br><sub><code>pharma-moa-whiteboard</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="machine-cutaway-3d/index.html"><img src="machine-cutaway-3d/vista.webp" width="260" alt="Dentro de un buldócer: así sube la cuchilla"></a><br><b>Dentro de un buldócer: así sube la cuchilla</b><br><sub><code>machine-cutaway-3d</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="engineering-force-diagram/index.html"><img src="engineering-force-diagram/vista.webp" width="260" alt="¿Dónde baja la presión del agua?"></a><br><b>¿Dónde baja la presión del agua?</b><br><sub><code>engineering-force-diagram</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="civic-infra-exploded/index.html"><img src="civic-infra-exploded/vista.webp" width="260" alt="Cómo cruza el mar una foto"></a><br><b>Cómo cruza el mar una foto</b><br><sub><code>civic-infra-exploded</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="structural-load-sketch/index.html"><img src="structural-load-sketch/vista.webp" width="260" alt="¿Por qué no se cae un muro en la sierra?"></a><br><b>¿Por qué no se cae un muro en la sierra?</b><br><sub><code>structural-load-sketch</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="industrial-flow-cutaway/index.html"><img src="industrial-flow-cutaway/vista.webp" width="260" alt="Cómo una columna separa el alcohol"></a><br><b>Cómo una columna separa el alcohol</b><br><sub><code>industrial-flow-cutaway</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="nautical-diagram-cutaway/index.html"><img src="nautical-diagram-cutaway/vista.webp" width="260" alt="¿Qué endereza un barco inclinado? · Cortes de ingeniería naval"></a><br><b>¿Qué endereza un barco inclinado? · Cortes de ingeniería naval</b><br><sub><code>nautical-diagram-cutaway</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="anatomy-orbit-tutorial/index.html"><img src="anatomy-orbit-tutorial/vista.webp" width="260" alt="Manguito rotador | Cuatro músculos del hombro"></a><br><b>Manguito rotador | Cuatro músculos del hombro</b><br><sub><code>anatomy-orbit-tutorial</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="organ-physiology-anim/index.html"><img src="organ-physiology-anim/vista.webp" width="260" alt="Las venas de regreso al corazón"></a><br><b>Las venas de regreso al corazón</b><br><sub><code>organ-physiology-anim</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="clinical-procedure-3d/index.html"><img src="clinical-procedure-3d/vista.webp" width="260" alt="Cesárea, paso a paso"></a><br><b>Cesárea, paso a paso</b><br><sub><code>clinical-procedure-3d</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="cosmos-ambient-odyssey/index.html"><img src="cosmos-ambient-odyssey/vista.webp" width="260" alt="¿Qué hay entre las galaxias?"></a><br><b>¿Qué hay entre las galaxias?</b><br><sub><code>cosmos-ambient-odyssey</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="speculative-ship-systems/index.html"><img src="speculative-ship-systems/vista.webp" width="260" alt="¿Dos motores dan el doble de empuje?"></a><br><b>¿Dos motores dan el doble de empuje?</b><br><sub><code>speculative-ship-systems</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="canon-ship-turntable/index.html"><img src="canon-ship-turntable/vista.webp" width="260" alt="¿Cómo carga la Zancuda sin grúa?"></a><br><b>¿Cómo carga la Zancuda sin grúa?</b><br><sub><code>canon-ship-turntable</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="scale-arena-3d/index.html"><img src="scale-arena-3d/vista.webp" width="260" alt="¿Cuál es la luna más grande?"></a><br><b>¿Cuál es la luna más grande?</b><br><sub><code>scale-arena-3d</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="orbital-science-sim/index.html"><img src="orbital-science-sim/vista.webp" width="260" alt="Cómo se ve lo que no brilla · Simulación espacial"></a><br><b>Cómo se ve lo que no brilla · Simulación espacial</b><br><sub><code>orbital-science-sim</code> · 24 s</sub></td>
</tr>
</table>

## Mentalidad, psicología y libros

<table>
<tr>
<td align="center" width="33%"><a href="domino-chain-3d/index.html"><img src="domino-chain-3d/vista.webp" width="260" alt="Un hábito como dominó"></a><br><b>Un hábito como dominó</b><br><sub><code>domino-chain-3d</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="pareto-80-20-lever/index.html"><img src="pareto-80-20-lever/vista.webp" width="260" alt="Vende más en menos horas"></a><br><b>Vende más en menos horas</b><br><sub><code>pareto-80-20-lever</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="desktop-stickman-studio/index.html"><img src="desktop-stickman-studio/vista.webp" width="260" alt="El monito que le ganó al cursor"></a><br><b>El monito que le ganó al cursor</b><br><sub><code>desktop-stickman-studio</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="mindset-minimal-ink/index.html"><img src="mindset-minimal-ink/vista.webp" width="260" alt="Un tonito cuesta más de lo que parece"></a><br><b>Un tonito cuesta más de lo que parece</b><br><sub><code>mindset-minimal-ink</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="stick-qa-history/index.html"><img src="stick-qa-history/vista.webp" width="260" alt="¿Qué tuvo que ver Haití con la venta de Luisiana?"></a><br><b>¿Qué tuvo que ver Haití con la venta de Luisiana?</b><br><sub><code>stick-qa-history</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="illustrated-civilization-story/index.html"><img src="illustrated-civilization-story/vista.webp" width="260" alt="La firma de piedra del valle del Indo · Historia dibujada"></a><br><b>La firma de piedra del valle del Indo · Historia dibujada</b><br><sub><code>illustrated-civilization-story</code> · 24 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="knowledge-map-poster/index.html"><img src="knowledge-map-poster/vista.webp" width="260" alt="Tres ideas que cambiaron la física"></a><br><b>Tres ideas que cambiaron la física</b><br><sub><code>knowledge-map-poster</code> · 26 s</sub></td>
<td align="center" width="33%"><a href="stick-logic-mono/index.html"><img src="stick-logic-mono/vista.webp" width="260" alt="¿Se puede ganar sin la mitad? · Lógica con monitos de palitos"></a><br><b>¿Se puede ganar sin la mitad? · Lógica con monitos de palitos</b><br><sub><code>stick-logic-mono</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="vintage-collage-essay/index.html"><img src="vintage-collage-essay/vista.webp" width="260" alt="¿Por qué nos cuesta pedir perdón? · Collage de papel antiguo"></a><br><b>¿Por qué nos cuesta pedir perdón? · Collage de papel antiguo</b><br><sub><code>vintage-collage-essay</code> · 24 s</sub></td>
</tr>
</table>

## Ensayos de cine y oficio visual

<table>
<tr>
<td align="center" width="33%"><a href="quantum-fluid-shader/index.html"><img src="quantum-fluid-shader/vista.webp" width="260" alt="Cuando el sonido dibuja anillos · modulo-explainer"></a><br><b>Cuando el sonido dibuja anillos · modulo-explainer</b><br><sub><code>quantum-fluid-shader</code> · 20 s</sub></td>
<td align="center" width="33%"><a href="swiss-kinetic/index.html"><img src="swiss-kinetic/vista.webp" width="260" alt="El espacio en blanco también habla · Estudios tipográficos"></a><br><b>El espacio en blanco también habla · Estudios tipográficos</b><br><sub><code>swiss-kinetic</code> · 20 s</sub></td>
<td align="center" width="33%"><a href="cyberpunk-glitch/index.html"><img src="cyberpunk-glitch/vista.webp" width="260" alt="Obsidiana, el vidrio del volcán · modulo-explainer"></a><br><b>Obsidiana, el vidrio del volcán · modulo-explainer</b><br><sub><code>cyberpunk-glitch</code> · 20 s</sub></td>
</tr>
<tr>
<td align="center" width="33%"><a href="liquid-glass-manifesto/index.html"><img src="liquid-glass-manifesto/vista.webp" width="260" alt="Claridad · Un móvil de lentes"></a><br><b>Claridad · Un móvil de lentes</b><br><sub><code>liquid-glass-manifesto</code> · 20 s</sub></td>
<td align="center" width="33%"><a href="storybook-cutout/index.html"><img src="storybook-cutout/vista.webp" width="260" alt="Cómo vuela una semilla de diente de león"></a><br><b>Cómo vuela una semilla de diente de león</b><br><sub><code>storybook-cutout</code> · 24 s</sub></td>
<td align="center" width="33%"><a href="sports-telestrator/index.html"><img src="sports-telestrator/vista.webp" width="260" alt="Pegado a la raya — modulo-explainer"></a><br><b>Pegado a la raya — modulo-explainer</b><br><sub><code>sports-telestrator</code> · 24 s</sub></td>
</tr>
</table>
