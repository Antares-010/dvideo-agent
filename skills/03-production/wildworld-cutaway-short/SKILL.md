# Antigravity YouTube Shorts & Reels Studio — Reusable Playbook

Setup once in `/home/hduc/ProjectN/Youtube`. From Video #2 onward, **do not reinstall anything** — just pick a new topic, generate voiceover + word timings, and add a new composition under `cartoon-short-kit/src/videos/<slug>/`.

## Folder Layout
- `skills/` — 6 cloned open-source GitHub skill repositories:
  1. `claude-animated-shorts` — 2D-in-3D cartoon shorts pipeline, `toon.ts`, post-FX, audio synth, QA scripts
  2. `threejs-skills` — Three.js / React Three Fiber lighting, materials, animation, shaders
  3. `claude-video/skills/watch` — Reference video inspection
  4. `rea-video` — Shot-by-shot reverse engineering
  5. `cinematic-skills/skills/shot-director` — Camera language, blocking, rhythm
  6. `anthropics-skills/skills/webapp-testing` — Playwright headless visual checks
- `references/` — Reference study videos (`ref-1.mp4`), extracted frames (`frames/`), and `STYLE_BLUEPRINT.md`.
- `cartoon-short-kit/` — Remotion + Three.js + Canvas2D/SVG rendering engine (`1080×1920` & `2K 1440×2560`).
- `out/` — Exported videos, stills, voiceovers, and QA reports.

## How to Produce Each New Episode (Step-by-Step)
1. **Pick a topic & write `out/<slug>/SCRIPT.md`** (200–240 words English, ~55–65 s, following the 5-beat formula in `references/STYLE_BLUEPRINT.md`).
2. **Generate voiceover + word timings** (free neural English TTS, or drop your own `voice.mp3`):
   ```bash
   cd /home/hduc/ProjectN/Youtube/cartoon-short-kit
   node scripts/generate-voice.mjs ../out/<slug>/script.txt ../out/<slug>/voice en-US-AndrewMultilingualNeural +4%
   ```
3. **Create episode code** in `cartoon-short-kit/src/videos/<slug>/` using:
   - `src/kit/toon.ts` (2D cartoon drawing & expressions)
   - `src/kit/hud.tsx` (`MeterBadge`, `DayProgressPill`, `CounterPill`)
   - `src/kit/captions.tsx` (`PopCaptions` synced to `words.json`)
   - `src/kit/camera.ts` (`smootherstep`, `creepingPush`, `impactKick`)
   Register the new `<Composition>` in `cartoon-short-kit/src/Root.tsx`.
4. **Preview & verify stills** before full render:
   ```bash
   cd /home/hduc/ProjectN/Youtube/cartoon-short-kit
   node scripts/render-stills.mjs <CompositionId> ../out/<slug>/still_ 0,150,450,900 0.5
   ```
5. **Render final video (1080p fast or 2K master)**:
   ```bash
   # Fast 1080x1920 (ideal for testing & direct Shorts/Reels upload)
   npx remotion render src/index.ts <CompositionId> ../out/<slug>/final_1080p.mp4 --codec h264 --crf 18 --gl angle

   # 2K 1440x2560 master
   npx remotion render src/index.ts <CompositionId> ../out/<slug>/final_2k.mp4 --codec h264 --crf 16 --scale 1.3333 --gl angle
   ```
6. **Optional audio mix & QA**:
   - Synthesize SFX/music & duck under voice using `cartoon-short-kit/audio/`.
   - Run `python3 scripts/short_qa.py ../out/<slug>/final_1080p.mp4 ../out/<slug>/qa` to check black/white/frozen frames and loudness.

## To Switch Style Later
Drop 1–3 new reference videos into `references/` and ask Antigravity to analyze them and regenerate `references/STYLE_BLUEPRINT.md`.
