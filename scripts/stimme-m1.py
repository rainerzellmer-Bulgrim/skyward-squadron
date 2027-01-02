#!/usr/bin/env python3
"""Erzeugt die deutschen Sprachdateien für Mission 1 mit Piper.

Stimmen sind vorhandene deutsche Piper-Modelle, ohne Akzent und ohne Karikatur.
Tempo und Tonhöhe unterscheiden die Figuren:
Erzähler ruhig, Offizier langsam und tiefer, Piloten knapper.
Funksprüche bekommen einen leichten Bandpass wie das Bordfunkgerät.
"""
import json, os, subprocess, hashlib, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
VOICES = Path(os.environ.get("PIPER_VOICES", "/tmp/piper-voices"))
OUT = ROOT / "docs" / "stimme" / "m1"
MANIFEST = ROOT / "src" / "04-stimme-m1.js"
PIPER = os.environ.get("PIPER", str(Path.home() / ".local/bin/piper"))

# wer: Modell, Sprecher, length_scale, pitch (rubberband), Rolle nur zur Doku
CAST = {
    "narrator": dict(model="thorsten", speaker=0, length=1.12, pitch=0.98),
    "ren":      dict(model="mls", speaker=35, length=0.94, pitch=1.03),
    "koji":     dict(model="mls", speaker=14, length=0.90, pitch=1.06),
    "otaka":    dict(model="karlsson", speaker=0, length=1.16, pitch=0.94),
    "hirano":   dict(model="pavoque", speaker=0, length=1.06, pitch=0.97),
    "akane":    dict(model="ramona", speaker=0, length=1.05, pitch=1.00),
    "mori":     dict(model="mls", speaker=3, length=0.96, pitch=0.98),
    "tani":     dict(model="mls", speaker=2, length=0.93, pitch=1.02),
    "okada":    dict(model="mls", speaker=18, length=0.93, pitch=1.00),
    "funk":     dict(model="mls", speaker=22, length=0.98, pitch=0.96),
}

def tts_text(s):
    return (s.replace("I-Gō", "I-Go")
             .replace("Ōtaka", "Otaka")
             .replace("Kōji", "Kohji")
             .replace("…", ", ")
             .replace("–", ", "))

def key_of(wer, art, text):
    # Funk und Szene derselben Figur können denselben Satz haben; der Schlüssel trennt beides.
    return f"{wer}|{art}|{text}"

def run(cmd):
    subprocess.check_call(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

def synth(wer, art, text, dest):
    c = CAST[wer]
    wav = dest.with_suffix(".wav")
    model = VOICES / f"{c['model']}.onnx"
    cfg = VOICES / f"{c['model']}.onnx.json"
    length = c["length"]
    if art == "denkt":
        length *= 1.06
    if art == "funk":
        length *= 0.96
    if art == "ruft":
        length *= 0.94
    p = subprocess.run(
        [PIPER, "-m", str(model), "-c", str(cfg), "-s", str(c["speaker"]),
         "-f", str(wav), "--length-scale", f"{length:.3f}", "--sentence-silence", "0.18"],
        input=tts_text(text).encode(), stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
    if p.returncode != 0:
        sys.stderr.write(p.stderr.decode()[-400:])
        raise SystemExit(f"Piper fehlgeschlagen: {wer}: {text}")
    filters = []
    if abs(c["pitch"] - 1) > 0.005:
        filters.append(f"rubberband=pitch={c['pitch']:.3f}")
    if art == "denkt":
        filters.append("volume=0.82,lowpass=f=5200")
    if art == "funk":
        # Leichter Bordfunk: Bandpass, etwas Kompression, sehr leises Rauschen darunter.
        filters.append("highpass=f=380,lowpass=f=3200,acompressor=threshold=-18dB:ratio=3.2:attack=8:release=90,volume=1.25")
    filters.append("loudnorm=I=-16:TP=-1.5:LRA=11")
    filters.append("aresample=48000")
    af = ",".join(filters)
    run(["ffmpeg", "-y", "-i", str(wav), "-af", af, "-ac", "1", "-ar", "48000",
         "-c:a", "libopus", "-b:a", "36k", str(dest)])
    wav.unlink(missing_ok=True)

def main():
    src = Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/m1-zeilen.json")
    zeilen = json.loads(src.read_text())
    OUT.mkdir(parents=True, exist_ok=True)
    clips = {}
    for i, z in enumerate(zeilen, 1):
        wer, art, text = z["wer"], z["art"], z["text"]
        if wer not in CAST:
            raise SystemExit("Keine Stimme für " + wer)
        h = hashlib.sha1(key_of(wer, art, text).encode()).hexdigest()[:12]
        name = f"{wer}-{h}.ogg"
        dest = OUT / name
        if not dest.exists() or dest.stat().st_size < 400:
            print(f"[{i}/{len(zeilen)}] {wer} {art}: {text[:64]}")
            synth(wer, art, text, dest)
        clips[key_of(wer, art, text)] = "stimme/m1/" + name
    body = json.dumps(clips, ensure_ascii=False, indent=1)
    MANIFEST.write_text(
        "/* Automatisch erzeugt von scripts/stimme-m1.py. Nicht von Hand ändern. */\n"
        "const STIMME_M1=" + body + ";\n")
    total = sum(p.stat().st_size for p in OUT.glob("*.ogg"))
    print(f"{len(clips)} Dateien, {total/1024:.0f} KB")

if __name__ == "__main__":
    main()
