#!/usr/bin/env python3
"""
modulo-explainer · core/audio/tts_align.py
Voz en off gratis (TTS) con tiempos por palabra y por frase:
1. Principal: edge-tts (sin API key; da los tiempos exactos -> captions.json + .srt).
   La voz se elige según el idioma del texto (--lang auto, por defecto): español -> es-MX-JorgeNeural,
   inglés -> en-US-GuyNeural, chino -> zh-CN-YunxiNeural. Si pasas --voice, se respeta.
2. Sin internet: `say` de macOS + FFmpeg (Paulina / Samantha / Tingting, según el idioma).
"""

import argparse
import asyncio
import json
import os
import platform
import re
import shutil
import subprocess
import tempfile


DEFAULT_VOICES = {
    "es": "es-MX-JorgeNeural",
    "es-female": "es-MX-DaliaNeural",
    "en": "en-US-GuyNeural",
    "en-female": "en-US-AriaNeural",
    "zh": "zh-CN-YunxiNeural",
    "zh-female": "zh-CN-XiaoxiaoNeural",
}

# Respaldo sin internet (`say` de macOS), por idioma.
OFFLINE_VOICES = {"es": "Paulina", "en": "Samantha", "zh": "Tingting"}

# Palabras muy comunes de cada idioma (sin las que se escriben igual en los dos, como "a", "no" o "me").
_PALABRAS_EN = set(
    "the of and to in is it that for you was with on are as be this have from or one had by but not what all were "
    "we when your can there an which their if do will each about how up out them then she many some so these would "
    "other into has more her two like him see time could my than been who its now people only way may down did get "
    "made over new after just where most know take also because any most our why does into much every many those "
    "they he i at his "
    "what's it's don't can't isn't you're we're they're let's".split()
)
_PALABRAS_ES = set(
    "el la los las de del y en que un una unos unas es son por para con sin se su sus lo le les al como más pero "
    "muy ya hay este esta estos estas ese esa eso porque cuando donde qué cómo también entre sobre todo todos cada "
    "otro otra puede pueden tiene tienen hace hacer ser está están fue era nos tu tus mi mis yo él ella ellos "
    "nosotros usted ustedes cuál quién así dos tres aquí ahí bien solo sólo hasta desde mucho mucha nada algo".split()
)


def detect_lang(text: str) -> str:
    """Adivina el idioma del texto narrado: "es", "en" o "zh". Sin dependencias.

    Cuenta palabras comunes de inglés y de español; los acentos, la ñ y los signos ¿ ¡ suman a español.
    Si hay empate o no hay pistas, se queda en español (la voz por defecto del proyecto).
    """
    texto = text or ""
    cjk = len(re.findall(r"[\u4e00-\u9fff]", texto))
    letras = len(re.findall(r"[^\W\d_]", texto))
    if letras and cjk / letras > 0.3:
        return "zh"
    palabras = re.findall(r"[a-záéíóúüñ']+", texto.lower())
    if not palabras:
        return "es"
    en = sum(1 for p in palabras if p in _PALABRAS_EN)
    es = sum(1 for p in palabras if p in _PALABRAS_ES)
    es += len(re.findall(r"[áéíóúñÁÉÍÓÚÑ¿¡]", texto))
    return "en" if en > es else "es"


def resolve_voice(text: str, lang: str = "auto", voice: str = None) -> tuple:
    """Regresa (voz de edge-tts, idioma base "es"/"en"/"zh").

    - Si viene una voz explícita, se respeta tal cual; el idioma sale de la voz (para elegir el respaldo `say`).
    - Si lang es "auto" (o "auto-female"), se detecta con detect_lang.
    - Si lang es un idioma fijo (es, en, zh, con o sin -female), se usa ese.
    """
    lang = (lang or "auto").strip()
    female = lang.endswith("-female")
    base = lang[: -len("-female")] if female else lang
    if base == "auto":
        base = detect_lang(text)
    base = base.split("-")[0].lower() or "es"
    if voice:
        prefijo = voice.split("-")[0].lower()
        return voice, (prefijo if prefijo in ("es", "en", "zh") else base)
    key = f"{base}-female" if female else base
    return DEFAULT_VOICES.get(key, DEFAULT_VOICES.get(base, DEFAULT_VOICES["es"])), (base if base in ("es", "en", "zh") else "es")


def format_srt_time(sec: float) -> str:
    ms_total = max(0, int(round(sec * 1000)))
    hrs = ms_total // 3600000
    rem = ms_total % 3600000
    mins = rem // 60000
    rem %= 60000
    secs = rem // 1000
    ms = rem % 1000
    return f"{hrs:02d}:{mins:02d}:{secs:02d},{ms:03d}"


def write_srt(cues: list, srt_path: str):
    lines = []
    for idx, c in enumerate(cues, 1):
        lines.append(str(idx))
        lines.append(f"{format_srt_time(c['start'])} --> {format_srt_time(c['end'])}")
        lines.append(c["text"])
        lines.append("")
    os.makedirs(os.path.dirname(os.path.abspath(srt_path)), exist_ok=True)
    with open(srt_path, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))


async def synthesize_edge_tts(text: str, voice: str, rate: str, out_mp3: str):
    import edge_tts

    communicate = edge_tts.Communicate(text, voice=voice, rate=rate, boundary="WordBoundary")
    words = []
    sentences = []
    with open(out_mp3, "wb") as audio_f:
        async for chunk in communicate.stream():
            ctype = chunk.get("type")
            if ctype == "audio":
                audio_f.write(chunk["data"])
            elif ctype == "WordBoundary":
                offset_s = chunk["offset"] / 10_000_000.0
                dur_s = chunk["duration"] / 10_000_000.0
                words.append({"text": chunk["text"], "start": round(offset_s, 3), "end": round(offset_s + dur_s, 3)})
            elif ctype == "SentenceBoundary":
                offset_s = chunk["offset"] / 10_000_000.0
                dur_s = chunk["duration"] / 10_000_000.0
                sentences.append({"text": chunk["text"], "start": round(offset_s, 3), "end": round(offset_s + dur_s, 3)})
    return words, sentences


def group_words_to_cues(words: list, max_words: int = 7) -> list:
    if not words:
        return []
    cues = []
    buf = []
    for w in words:
        buf.append(w)
        punct = w["text"].endswith((".", "!", "?", ",", ";", ":", "。", "！", "？"))
        if len(buf) >= max_words or (punct and len(buf) >= 3):
            cues.append({
                "start": buf[0]["start"],
                "end": max(buf[-1]["end"], round(buf[0]["start"] + 0.45, 3)),
                "text": " ".join(x["text"] for x in buf),
                "words": buf[:],
            })
            buf.clear()
    if buf:
        cues.append({
            "start": buf[0]["start"],
            "end": max(buf[-1]["end"], round(buf[0]["start"] + 0.45, 3)),
            "text": " ".join(x["text"] for x in buf),
            "words": buf[:],
        })
    return cues


def probe_duration(media_path: str) -> float:
    out = subprocess.check_output([
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        media_path,
    ], text=True).strip()
    return float(out)


def fallback_offline_tts(text: str, out_wav: str, lang: str) -> tuple:
    """Respaldo sin internet: usa `say` de macOS si existe; si no, silencio con el ritmo de una voz normal."""
    os.makedirs(os.path.dirname(os.path.abspath(out_wav)), exist_ok=True)
    clauses = [s.strip() for s in text.replace("。", ".").replace("！", "!").split(".") if s.strip()]
    if not clauses:
        clauses = [text.strip() or "Módulo Explainer"]

    if platform.system().lower() == "darwin" and shutil.which("say"):
        with tempfile.NamedTemporaryFile(suffix=".aiff", delete=False) as tf:
            tmp_aiff = tf.name
        try:
            voice_arg = ["-v", OFFLINE_VOICES.get(lang.split("-")[0], OFFLINE_VOICES["es"])]
            try:
                subprocess.run(["say", *voice_arg, "-o", tmp_aiff, text], check=True, stderr=subprocess.DEVNULL)
            except subprocess.CalledProcessError:
                # Si la voz no está instalada, usa la voz del sistema
                subprocess.run(["say", "-o", tmp_aiff, text], check=True)
            subprocess.run([
                "ffmpeg", "-y", "-i", tmp_aiff, "-ar", "48000", "-ac", "2", out_wav
            ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            dur = probe_duration(out_wav)
        finally:
            if os.path.exists(tmp_aiff):
                os.unlink(tmp_aiff)
    else:
        # Pure deterministic silent timing track (155 WPM)
        word_count = max(4, len(text.split()))
        dur = max(2.5, word_count / 2.6)
        subprocess.run([
            "ffmpeg", "-y", "-f", "lavfi", "-i", f"anullsrc=r=48000:cl=stereo:d={dur:.2f}", out_wav
        ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    total_chars = sum(len(c) for c in clauses) or 1
    cursor = 0.08
    cues = []
    usable = max(1.0, dur - 0.2)
    for cl in clauses:
        seg_d = usable * (len(cl) / total_chars)
        cues.append({
            "start": round(cursor, 3),
            "end": round(cursor + seg_d - 0.04, 3),
            "text": cl,
        })
        cursor += seg_d
    return dur, cues


def generate_voiceover(text: str, out_wav: str, out_json: str = None, out_srt: str = None, lang: str = "auto", voice: str = None, rate: str = "+0%", force_offline: bool = False) -> dict:
    chosen_voice, lang = resolve_voice(text, lang, voice)
    os.makedirs(os.path.dirname(os.path.abspath(out_wav)), exist_ok=True)

    engine_used = "edge-tts"
    cues = []
    words = []

    if not force_offline:
        with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tf:
            tmp_mp3 = tf.name
        try:
            words, sentences = asyncio.run(synthesize_edge_tts(text, chosen_voice, rate, tmp_mp3))
            if os.path.getsize(tmp_mp3) > 512:
                subprocess.run([
                    "ffmpeg", "-y", "-i", tmp_mp3, "-ar", "48000", "-ac", "2", out_wav
                ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                dur = probe_duration(out_wav)
                cues = group_words_to_cues(words) if words else sentences
            else:
                raise RuntimeError("edge-tts no regresó audio")
        except Exception:
            engine_used = "offline-fallback"
            dur, cues = fallback_offline_tts(text, out_wav, lang)
        finally:
            if os.path.exists(tmp_mp3):
                os.unlink(tmp_mp3)
    else:
        engine_used = "offline-fallback"
        dur, cues = fallback_offline_tts(text, out_wav, lang)

    payload = {
        "engine": engine_used,
        "voice": chosen_voice if engine_used == "edge-tts" else f"say -v {OFFLINE_VOICES.get(lang, OFFLINE_VOICES['es'])}",
        "lang": lang,
        "duration": round(dur, 3),
        "cues": cues,
        "words": words,
    }
    if out_json:
        with open(out_json, "w", encoding="utf-8") as f:
            json.dump(payload, f, indent=2, ensure_ascii=False)
    if out_srt and cues:
        write_srt(cues, out_srt)
    return payload


def main():
    p = argparse.ArgumentParser(description="Genera una voz en off y subtítulos alineados por palabra")
    p.add_argument("--text", help="Texto del guion que se va a narrar")
    p.add_argument("--script-file", help="Ruta de un archivo de texto con el guion")
    p.add_argument("--lang", default="auto", help="Idioma de la voz: auto (por defecto: lo detecta del texto; español -> es-MX), auto-female, es, es-female, en, en-female, zh, zh-female")
    p.add_argument("--voice", default=None, help="Nombre exacto de una voz de edge-tts (si la pasas, se usa tal cual)")
    p.add_argument("--rate", default="+0%", help="Velocidad de la voz, por ejemplo +5%%")
    p.add_argument("--offline", action="store_true", help="Usa la voz local sin internet")
    p.add_argument("--out-wav", required=True, help="Ruta del WAV de salida (48 kHz, estéreo)")
    p.add_argument("--out-json", default=None, help="Ruta del JSON de subtítulos alineados")
    p.add_argument("--out-srt", default=None, help="Ruta del archivo de subtítulos .srt")
    args = p.parse_args()

    text = args.text
    if args.script_file:
        with open(args.script_file, "r", encoding="utf-8") as f:
            text = f.read().strip()
    if not text:
        raise SystemExit("Falta el texto: usa --text o --script-file")

    res = generate_voiceover(
        text=text,
        out_wav=args.out_wav,
        out_json=args.out_json,
        out_srt=args.out_srt,
        lang=args.lang,
        voice=args.voice,
        rate=args.rate,
        force_offline=args.offline,
    )
    print(json.dumps({"ok": True, "engine": res["engine"], "voice": res["voice"], "lang": res["lang"], "duration": res["duration"], "cues": len(res["cues"])}, ensure_ascii=False))


if __name__ == "__main__":
    main()
