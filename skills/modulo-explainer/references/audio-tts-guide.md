# Guía de audio: voz neuronal (TTS) y diseño de sonido a `-14 LUFS`

## 1. Opciones de voz
1. **Voz neuronal gratis incluida (`core/audio/tts_align.py`)**:
   - Usa `edge-tts` y saca las marcas de tiempo de cada palabra. Te entrega un WAV estéreo a `48kHz`, un `captions.json` alineado y un `.srt`.
   - Para español de México usa `--voice es-MX-JorgeNeural` (hombre) o `--voice es-MX-DaliaNeural` (mujer). También trae voces en inglés (`en-US-ChristopherNeural`, `en-US-AriaNeural`).
   - Si no hay internet, cambia solo a la voz local de la Mac (`say`) o, si tampoco puede, genera tiempos en silencio calculados por palabras por minuto.
   - No pide llave de API y no cuesta nada. Instala sus dependencias solo dentro del proyecto, en `.venv`:
     ```bash
     python3 -m venv "$EXPLAINER_ROOT/.venv"
     "$EXPLAINER_ROOT/.venv/bin/pip" install edge-tts numpy scipy pillow

     "$EXPLAINER_ROOT/.venv/bin/python" "$EXPLAINER_ROOT/core/audio/tts_align.py" \
       --script-file narracion.txt \
       --lang es \
       --voice es-MX-DaliaNeural \
       --out-wav out/voice.wav \
       --out-json out/captions.json \
       --out-srt out/captions.srt
     ```
2. **Usa tu propia grabación**:
   - Pasa cualquier `.wav` o `.mp3` grabado directo a `mix_master.py --voice <ruta>`.

## 2. Efectos de sonido procedurales (`core/audio/synth_audio.py`)
14 efectos de estudio sin regalías, generados con matemáticas en estéreo a 48kHz:
`whoosh`, `pop`, `click`, `keystroke`, `marker`, `riser`, `sub_drop`, `chime`, `radar_ping`, `paper_flip`, `data_tick`, `glitch`, `shutter`, `stamp`.

## 3. Música de fondo procedural
6 fondos musicales con filtro de graves y agudos, hechos para quedar debajo de la voz sin taparla (`200Hz–4kHz`):
- `editorial_pulse`: punteo rítmico cálido con acordes (estilos editoriales, de periódico y suizo)
- `minimal_pad`: quintas ambientales profundas y tranquilas (estilos de mentalidad / zen / matemáticas)
- `cyber_grid`: pulso de sintetizador nítido (flujos de IA / terminal / planos / globo 3D)
- `docu_drone`: tensión de cine de investigación (expedientes / mapas / crónicas)
- `bento_warm`: acordes brillantes y modernos de producto (Bento / vectorial plano / interfaces SaaS)
- `finance_drive`: pulso en séptima menor que empuja hacia adelante (noticias financieras / riqueza / carreras de rankings)

## 4. Masterización de volumen para transmisión (`core/audio/mix_master.py`)
`mix_master.py` baja la música `-9 dB` en automático cada vez que habla el narrador y ajusta el WAV estéreo final a la medida estándar de plataformas de video: **`-14 LUFS` / `-1.5 dBTP`**.
