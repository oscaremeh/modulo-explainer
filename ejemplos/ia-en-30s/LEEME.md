# ¿Cómo piensa una IA? (30 s, 16:9)

Video corto que explica en palabras sencillas qué hace una IA de texto: no piensa como tú, predice la siguiente palabra.
Usa el estilo `flat-vector-cosmos` (vector plano, robot, planeta, estrellas). Está pensado en 16:9 y también se ve bien en 9:16.

- Voz en español de México: `es-MX-JorgeNeural` (edge-tts), en `audio/voz.wav`.
- Subtítulos palabra por palabra en español. Los tiempos salen de `audio/subtitulos.json`, y cada escena cambia cuando la voz dice su primera palabra.
- El guion está en `audio/guion.txt`.

## Ver en el navegador

```bash
npm run serve
```

Abre `http://127.0.0.1:4173/ejemplos/ia-en-30s/index.html`. Para la versión vertical agrega `?aspect=9:16`.

## Hacer el video

Desde la carpeta raíz del repo:

```bash
node core/render/readcheck.mjs ejemplos/ia-en-30s/index.html --aspect both
node core/build-film.mjs ejemplos/ia-en-30s/index.html --aspect 16:9 --fps 30 --out salida/ia-en-30s.mp4 --poster salida/ia-en-30s.webp
node ejemplos/poner-voz.mjs ejemplos/ia-en-30s/index.html salida/ia-en-30s.mp4
```

`build-film` deja el video con música y efectos. `poner-voz.mjs` agrega la voz es-MX y cambia la pista de audio sin volver a codificar la imagen.

El video queda en `salida/ia-en-30s.mp4` (carpeta ignorada por git). No lo escribas en `muestras/`: ahí están las copias que van en el repo, y `poner-voz.mjs` se niega a escribir ahí.

## Regenerar la voz (opcional)

```bash
.venv/bin/python core/audio/tts_align.py --script-file ejemplos/ia-en-30s/audio/guion.txt --lang es \
  --voice es-MX-JorgeNeural --rate +8% \
  --out-wav ejemplos/ia-en-30s/audio/voz.wav \
  --out-json ejemplos/ia-en-30s/audio/subtitulos.json \
  --out-srt ejemplos/ia-en-30s/audio/subtitulos.srt
```

Si cambias el guion, también cambia `LINEAS_TEXTO` en `index.html`. Las dos listas deben tener las mismas palabras.
