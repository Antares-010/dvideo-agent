#!/usr/bin/env python3
"""
Generate free natural English neural voiceover (voice.mp3) + exact word timings (words.json).
Atomic writes + retry across fallback voices if Microsoft temporarily rate-limits.
"""
import asyncio
import json
import pathlib
import sys
import edge_tts

FALLBACK_VOICES_EN = [
    "en-US-AndrewMultilingualNeural",
    "en-US-BrianMultilingualNeural",
    "en-US-GuyNeural",
    "en-US-ChristopherNeural",
]

FALLBACK_VOICES_VI = [
    "vi-VN-NamMinhNeural",
    "vi-VN-HoaiMyNeural",
]

async def try_voice(text: str, voice: str, rate: str):
    comm = edge_tts.Communicate(text, voice=voice, rate=rate, boundary="WordBoundary")
    audio_chunks = []
    words = []
    async for chunk in comm.stream():
        if chunk["type"] == "audio":
            audio_chunks.append(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            start = round(chunk["offset"] / 10_000_000, 3)
            dur = round(chunk["duration"] / 10_000_000, 3)
            words.append({
                "word": chunk["text"],
                "start": start,
                "end": round(start + dur, 3),
            })
    if not audio_chunks:
        raise RuntimeError("Empty audio received")
    return b"".join(audio_chunks), words

async def synthesize(script_path: str, out_dir: str, preferred_voice: str, rate: str):
    raw = pathlib.Path(script_path).read_text(encoding="utf-8")
    text = " ".join(line.strip() for line in raw.splitlines() if line.strip())
    out = pathlib.Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    out_mp3 = out / "voice.mp3"
    out_words = out / "words.json"

    fallbacks = FALLBACK_VOICES_VI if preferred_voice.startswith("vi-") else FALLBACK_VOICES_EN
    voices = [preferred_voice] + [v for v in fallbacks if v != preferred_voice]
    last_err = None
    for v in voices:
        for attempt in range(2):
            try:
                audio_bytes, words = await try_voice(text, v, rate)
                tmp_mp3 = out / "voice.mp3.tmp"
                tmp_mp3.write_bytes(audio_bytes)
                tmp_mp3.replace(out_mp3)
                out_words.write_text(json.dumps(words, indent=2), encoding="utf-8")
                print(f"OK [{v}]: {out_mp3} ({len(audio_bytes)} bytes), {len(words)} words")
                return
            except Exception as e:
                last_err = e
                print(f"Retry {v} attempt {attempt+1} failed: {e}", file=sys.stderr)
                await asyncio.sleep(1.5)
    raise RuntimeError(f"All voices failed: {last_err}")

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: generate-voice.py <script.txt> <out_dir> [voice] [rate]")
        sys.exit(1)
    asyncio.run(synthesize(
        sys.argv[1],
        sys.argv[2],
        sys.argv[3] if len(sys.argv) > 3 else "en-US-AndrewMultilingualNeural",
        sys.argv[4] if len(sys.argv) > 4 else "+12%",
    ))
