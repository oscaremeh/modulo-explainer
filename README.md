<p align="center"><img src="docs/hero.jpg" width="100%" alt="Módulo Explainer: tu video explicativo, animado con Claude"></p>

<p align="center"><b>132 animaciones incluidas</b> · cada una con su nombre</p>

<p align="center"><a href="docs/readme/galeria.jpg"><img src="docs/readme/galeria.jpg" width="100%" alt="Las 132 animaciones de Módulo Explainer, cada una con su nombre"></a></p>

<p align="center">
  <img src="https://img.shields.io/badge/licencia-MIT-green" alt="Licencia MIT">
  <img src="https://img.shields.io/badge/node-%E2%89%A5%2020-339933?logo=node.js&logoColor=white" alt="Node ≥ 20">
  <img src="https://img.shields.io/badge/Claude%20Code-skill-D97757" alt="Skill de Claude Code">
  <img src="https://img.shields.io/badge/pruebas-8%2F8%20pasan-success" alt="Pruebas 8/8">
</p>

<p align="center"><a href="https://github.com/oscaremeh/modulo-explainer"><b>github.com/oscaremeh/modulo-explainer</b></a> · by <a href="https://www.instagram.com/oscar.emeh/">@oscar.emeh</a></p>

**Arranca (1 paso)**

```bash
git clone https://github.com/oscaremeh/modulo-explainer.git ~/modulo-explainer && cd ~/modulo-explainer && npm install && python3 -m venv .venv && .venv/bin/pip install edge-tts numpy scipy pillow && mkdir -p ~/.claude/skills && ln -s ~/modulo-explainer/skills/modulo-explainer ~/.claude/skills/modulo-explainer
```

**Mini ejemplo** (en Claude Code)

> **Tú:** «Con Módulo Explainer, haz un video de 30 segundos en 16:9, estilo caricatura de ciencia (flat-vector-cosmos), que explique qué es la inteligencia artificial. Con voz en español y subtítulos.»
> **Resultado:** `Listo: salida/ia-en-30s.mp4 ahora lleva voz + música + efectos (31.5 s, música editorial_pulse).` → MP4 1920×1080

---


# Módulo Explainer

Haz videos explicativos animados solo con pedirlos. Le cuentas a Claude Code de qué trata tu video y él lo arma: escenas animadas en 2D y 3D, voz, subtítulos, música y un archivo MP4 listo para subir.

- **Más de 100 estilos**: ciencia en caricatura, mapas de noticiero, documental oscuro, pizarra matemática, cortes en 3D, historia animada y más.
- **Horizontal (16:9) o vertical (9:16)**, para YouTube, Reels, TikTok o Shorts.
- **Gratis**: todo se dibuja con código en tu Mac. No pagas por generar imágenes ni video.

## Qué necesitas

Una Mac con:

- **Claude Code**.
- **Node.js 20 o más nuevo (Node ≥ 20)**: descárgalo de [nodejs.org](https://nodejs.org). Para revisar tu versión, escribe `node --version` en la Terminal.
- **Google Chrome**: descárgalo de [google.com/chrome](https://www.google.com/chrome/).
- **ffmpeg**: abre la Terminal y escribe `brew install ffmpeg` (necesitas [Homebrew](https://brew.sh)).
- **Python 3**: casi siempre ya viene en la Mac. Si la Terminal te dice que no lo tienes, escribe `xcode-select --install`.
- **Internet** para dos cosas: la **voz** en off (usa la voz en línea es-MX de edge-tts) y **leer repos de GitHub** (`dueño/repo` o una liga). Sin conexión puedes hacer videos sin voz y de carpetas en tu Mac.

## Instalación (1 paso)

Abre la app **Terminal**, pega esto y presiona Enter:

```bash
git clone https://github.com/oscaremeh/modulo-explainer.git ~/modulo-explainer && cd ~/modulo-explainer && npm install && python3 -m venv .venv && .venv/bin/pip install edge-tts numpy scipy pillow && mkdir -p ~/.claude/skills && ln -s ~/modulo-explainer/skills/modulo-explainer ~/.claude/skills/modulo-explainer
```

Esto descarga el proyecto en la carpeta `modulo-explainer` de tu usuario, instala lo que necesita (solo dentro de esa carpeta) y lo conecta con Claude Code como skill. Cierra y vuelve a abrir Claude Code para que la reconozca.

> ¿Prefieres no usar la Terminal? Abre Claude Code y escríbele:
> «Instala https://github.com/oscaremeh/modulo-explainer: clónalo, corre npm install y conecta la skill skills/modulo-explainer».

## Cómo pedir un video

En Claude Code, escribe lo que quieres con tus palabras. Por ejemplo:

```text
Con Módulo Explainer, haz un video de 30 segundos en 16:9, estilo caricatura de ciencia (flat-vector-cosmos),
que explique qué es la inteligencia artificial. Con voz en español y subtítulos.
```

```text
Con Módulo Explainer, haz un video vertical (9:16) de 20 segundos para Reels
con 3 datos curiosos sobre el café.
```

Tips:

- Di **cuánto dura** (por ejemplo, 30 segundos).
- Di **el formato**: 16:9 (horizontal) o 9:16 (vertical).
- Si quieres, di **el estilo** (mira la lista de abajo). Si no, Claude escoge uno.

Claude te enseña una vista previa y, cuando le des el visto bueno, guarda el video en MP4.

## Las 2 demos

El proyecto trae 2 ejemplos listos en la carpeta `ejemplos/`:

| Demo | Qué es |
| --- | --- |
| `ejemplos/ia-en-30s` | Video de 30 segundos, horizontal (16:9), estilo caricatura de ciencia, que explica la IA. |
| `ejemplos/ia-short-vertical` | Video corto de unos 20 segundos, vertical (9:16), para Reels o Shorts. |

Para crear el MP4 de la primera demo, en la Terminal, dentro de la carpeta `modulo-explainer`:

```bash
node core/build-film.mjs ejemplos/ia-en-30s/index.html --aspect 16:9 --fps 30 --out salida/ia-en-30s.mp4
node ejemplos/poner-voz.mjs ejemplos/ia-en-30s/index.html salida/ia-en-30s.mp4
```

La primera línea dibuja el video; la segunda le pone la voz en español.

Para la vertical:

```bash
node core/build-film.mjs ejemplos/ia-short-vertical/index.html --aspect 9:16 --fps 30 --out salida/ia-short-vertical.mp4
node ejemplos/poner-voz.mjs ejemplos/ia-short-vertical/index.html salida/ia-short-vertical.mp4
```

El video queda en la carpeta `salida/`. La carpeta `muestras/` solo trae los dos MP4 de ejemplo ya hechos, para verlos sin correr nada.

## Videos hechos con Módulo Explainer

| Video | Qué es |
| --- | --- |
| <a href="muestras/que-es-la-ia.mp4"><img src="muestras/que-es-la-ia.jpg" width="180" alt="¿Qué es la IA?" /></a> | **[¿Qué es la IA?](muestras/que-es-la-ia.mp4)**<br>81 segundos, vertical (9:16), estilo diorama 3D de juguete. Un niño y su compu explican la inteligencia artificial con voz y subtítulos en español. |
| <a href="muestras/ia-en-30s.mp4"><img src="muestras/ia-en-30s.webp" width="180" alt="La IA en 30 segundos" /></a> | **[La IA en 30 segundos](muestras/ia-en-30s.mp4)**<br>Horizontal (16:9), estilo caricatura de ciencia. Es la demo `ejemplos/ia-en-30s`. |
| <a href="muestras/ia-short-vertical.mp4"><img src="muestras/ia-short-vertical.webp" width="180" alt="Short vertical" /></a> | **[Short vertical](muestras/ia-short-vertical.mp4)**<br>Unos 20 segundos, vertical (9:16), para Reels o Shorts. Es la demo `ejemplos/ia-short-vertical`. |

Toca la imagen para abrir el video.

## Un ejemplo en español por cada estilo

En `ejemplos/estilos/` hay **132 ejemplos**, uno por estilo, cada uno con su propio tema en español, voz de México y subtítulos. Míralos todos con su vista previa en [ejemplos/estilos/LEEME.md](ejemplos/estilos/LEEME.md). Para sacar el MP4 de cualquiera, usa los mismos comandos de las demos con su `index.html`.

<p align="center">
  <img src="ejemplos/estilos/flat-vector-cosmos/vista.webp" width="32%" alt="Cada gota, un prisma" />
  <img src="ejemplos/estilos/halftone-editorial-map/vista.webp" width="32%" alt="Torres delgadas entre el mar y la montaña" />
  <img src="ejemplos/estilos/laptop-3d-showcase/vista.webp" width="32%" alt="Una laptop de una sola pieza" />
</p>

## Video de lanzamiento de un repo

Módulo Explainer **no está publicado en npm**: se usa desde el repo clonado (después de la instalación de arriba), dentro de la carpeta `modulo-explainer`:

```bash
node core/cli.mjs . --style skyline --voice
```

Eso convierte la carpeta actual en un video de lanzamiento 3D con voz y subtítulos `.srt`. En vez de `.` puedes poner otra carpeta o un repo de GitHub (`dueño/repo`, necesita internet). Estilos: `laptop` (por defecto), `skyline` o `cli`. Para ver todas las opciones: `node core/cli.mjs --help`.

Las cifras del video siempre son reales: las estrellas solo aparecen si vienen de la API pública de GitHub; en una carpeta local se muestran datos medidos del repo (por ejemplo, cuántos archivos tiene).

## Revisar que todo funciona

Dentro de la carpeta `modulo-explainer`, corre primero el tráiler y después las pruebas (las pruebas revisan el tráiler, así que tiene que existir antes):

```bash
npm run trailer
npm test
```

## Algunos estilos

Hay 132 estilos. Estos son algunos de los más usados:

| Estilo | Cómo se ve |
| --- | --- |
| `flat-vector-cosmos` | Caricaturas de colores brillantes para explicar ciencia. |
| `halftone-editorial-map` | Mapas y recortes de periódico, como un noticiero. |
| `crime-room-3d` | Cuartos en 3D para contar historias de misterio. |
| `algorithm-canvas` | Matemáticas animadas sobre fondo oscuro, como en una pizarra. |
| `wealth-scale-skyscraper` | Comparaciones de tamaño con edificios y cubos de dinero en 3D. |
| `comic-history-stage` | Historia contada con muñequitos y humor. |
| `storybook-cutout` | Ilustraciones tipo recorte de papel, como un libro de cuentos. |
| `viral-retention-hook` | Inicios rápidos para videos cortos que atrapan la atención. |
| `laptop-3d-showcase` | Una laptop en 3D para presentar una app o un producto. |
| `cli-terminal-launch` | Pantallas de terminal para presentar un programa. |

Para verlos todos en vivo, abre la galería: en la Terminal, dentro de la carpeta `modulo-explainer`, escribe `npm run serve` y abre en Chrome la dirección que aparece junto a «Galería en vivo».

## Licencia

MIT. Revisa el archivo [LICENSE](LICENSE).
