# Háblale bien a la IA (20 s, 9:16)

Corto vertical con 3 consejos para pedirle cosas a una IA: dale contexto, muéstrale un ejemplo y dile el formato.
Usa el estilo `kinetic-stomp-drums`: colores que cambian a pantalla completa con cada golpe, letras gruesas que caen con rebote y bloques girados.
Está pensado en 9:16 y también funciona en 16:9.

- Voz en español de México: `es-MX-DaliaNeural` (edge-tts), en `audio/voz.wav`.
- Subtítulos palabra por palabra en español, con la palabra que se está diciendo marcada en verde lima. Los tiempos salen de `audio/subtitulos.json`.
- El guion está en `audio/guion.txt`.

## Ver en el navegador

```bash
npm run serve
```

Abre `http://127.0.0.1:4173/ejemplos/ia-short-vertical/index.html?aspect=9:16`. Sin `?aspect=9:16` se ve en 16:9.

## Hacer el video

Desde la carpeta raíz del repo:

```bash
node core/render/readcheck.mjs ejemplos/ia-short-vertical/index.html --aspect both
node core/build-film.mjs ejemplos/ia-short-vertical/index.html --aspect 9:16 --fps 30 --out salida/ia-short-vertical.mp4 --poster salida/ia-short-vertical.webp
node ejemplos/poner-voz.mjs ejemplos/ia-short-vertical/index.html salida/ia-short-vertical.mp4
```

`build-film` deja el video con música y efectos. `poner-voz.mjs` agrega la voz es-MX y cambia la pista de audio sin volver a codificar la imagen.

El video queda en `salida/ia-short-vertical.mp4` (carpeta ignorada por git). No lo escribas en `muestras/`: ahí están las copias que van en el repo, y `poner-voz.mjs` se niega a escribir ahí.

## Regenerar la voz (opcional)

```bash
.venv/bin/python core/audio/tts_align.py --script-file ejemplos/ia-short-vertical/audio/guion.txt --lang es \
  --voice es-MX-DaliaNeural --rate +10% \
  --out-wav ejemplos/ia-short-vertical/audio/voz.wav \
  --out-json ejemplos/ia-short-vertical/audio/subtitulos.json \
  --out-srt ejemplos/ia-short-vertical/audio/subtitulos.srt
```

Si cambias el guion, también cambia `LINEAS_TEXTO` en `index.html`. Las dos listas deben tener las mismas palabras.
