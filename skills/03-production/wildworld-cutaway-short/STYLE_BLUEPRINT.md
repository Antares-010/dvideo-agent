# STYLE BLUEPRINT — Illustrated Nature & Science Cutaway Shorts (English Channel)

> Distilled from `references/ref-1.mp4` (66.18 s, 30 fps, 16 major cuts) combined with the `claude-animated-shorts`, `shot-director`, `rea-video`, and `threejs-skills` rules.
> **Important:** `ref-1.mp4` is private style study only. Every story, script, character, voice, and shot we produce is **100% original**.

---

## 1. Format & Technical Specs
- **Aspect ratio:** Native full-bleed vertical **9:16** (`1080×1920` at 30 fps for fast iteration/Shorts; `1440×2560` `--scale 1.3333` for 2K master export).
  - *Upgrade over ref-1.mp4:* `ref-1.mp4` was a square/landscape clip padded with blurred top/bottom bars. Our studio renders **full-bleed 9:16** edge-to-edge with clean safe margins (top 200 px for status/UI, bottom 340 px for captions + Shorts/Reels overlay UI).
- **Target length:** **55–65 seconds** (~200–240 English words at ~3.6–3.8 words/sec).
- **Audio mix:** Voice unchanged (0 dB, crisp narration), subtle score/music ducked underneath, crisp synthesized/foley SFX timed 0–3 frames before visual beats (bubbles, splashes, pop-ins, clicks, water rush).

---

## 2. Visual Language & Art Direction
1. **Cross-Section / Cutaway Diorama Staging**
   - Split vertical composition: **sky/surface band** (top 25–35%) + **earth/water/anatomy cutaway cross-section** (bottom 65–75%).
   - Painted organic gradients with subtle texture speckles (mud strata, water ripples, sediment dots) + clean dark ink contour lines (`#1B1520` / `#241726`, 3–5 px at 1080p) separating foreground cutaway geometry from background.
   - **Color Palette (Day vs. Night Shifts):**
     - *Day Sky:* `#2DA7E8` → `#A8E1F8` gradient
     - *Night Sky / High Tide:* `#0B4F8A` → `#2B7BBB` with glowing pale moon disc (`#FFFCE6`)
     - *Mud / Earth Cutaway:* `#9C6B30` (lit) → `#5E3C16` (deep strata) + subtle warm glow `#D98C32` around the nest chamber
     - *Burrow Water:* `#688224` (murky olive-green) contrasting sharply with *Fresh Trapped Air* (`#90E0F7`) and *Seawater Tide* (`#19A7B8` + white foam caps)
     - *Eggs / Warm Accent:* translucent coral-orange `#FF9D47` with dark tiny eye dots
     - *Callout Highlights:* vivid yellow `#FFE45E` for arrows, J-shape traces, and key caption words.
2. **Expressive 2D Characters (in 2D/3D Space)**
   - Rounded cartoon silhouettes with **oversized expressive white eyes** + reactive pupils that track targets (bubbles, eggs, incoming tide).
   - Clear visual emotion via **brow tilt, eye squash/stretch, mouth shapes** (gulping air, puffing bubbles, worried look, happy hatching).
   - Consistent character model per episode defined in code (`toon.ts` / SVG rig / Three.js billboard) so proportions and markings never drift or morph like AI video generators.
3. **Educational Infographic & HUD Overlays** (Signature Retention Hook)
   - **Real-world Analogy Pop-In** (e.g., inverted glass mug trapping air at `0:09–0:11`): instantly makes physics/biology intuitive in 2 seconds.
   - **Status Meter Badge** (`AIR / OXYGEN` bar shifting cyan `#38BDF8` → warning red `#EF4444` with white pointer line to the chamber at `0:20–0:22`).
   - **Time-Skip Progress Pill** (`DAY ●●●●●●●` 7 glowing yellow dots at `0:28–0:31`) paired with fast-motion montage loop.
   - **Split Thought-Bubble Comparison** (`AIR ❌` vs `WATER ✅` inside a bold inked cloud bubble at `0:51–0:55`) explaining the twist/constraint visually without text walls.
   - **Rapid Action Counter Pill** (`MOUTHFULS 4 → 29 → 57 → 84 → 98 → 100` at `0:56–1:02`) building tension straight into the payoff.
   - **Directional Path Arrows** (bold yellow animated line with arrowhead tracing underground tunnels/flows at `0:02` and `0:42–0:44`).

---

## 3. Pacing, Camera & Shot Rhythm (Measured from `ref-1.mp4`)
- **Total cuts:** 16 major cuts across 66.2 s (**avg 3.9 s/shot**; tightest beat **1.0 s**, longest continuous explanation **~6–8 s**).
- **Cut cadence pattern:**
  - `0:00–0:03` (Hook + Visual Promise): immediate motion on Frame 0 (never black), reveals the unusual engineering trick (`J`-shaped burrow) within 2 seconds.
  - `0:03–0:14` (Mechanism + Analogy): push-in into the chamber → bubble physics → everyday cup analogy → mate arrives + 5,000 eggs.
  - `0:14–0:27` (Problem Escalation): tide floods → oxygen meter drops to red → father swims up & down refilling air.
  - `0:28–0:34` (Time Compression Montage): `DAY 1 → 7` dots fill rapidly → macro zoom on baby wriggling inside single translucent blue-highlighted egg.
  - `0:35–0:47` (Reversal / Unexpected Action): night moon + high tide → father *reverses* and pumps air **out** of the chamber with animated yellow path arrow.
  - `0:47–0:55` (The Scientific Twist): *"Here's the twist..."* → macro egg + `AIR ❌ / WATER ✅` comparison bubble.
  - `0:55–1:06` (Climax & Payoff): `MOUTHFULS 1 → 100` rapid counter → water touches ceiling → explosive cute hatching swarm fills the screen.
- **Camera Rules (`shot-director` + `claude-animated-shorts`):**
  - **Frame 0 is the thumbnail:** start immediately on a bright, readable cutaway frame with the protagonist in action.
  - **Never hold dead-still (`>= 4 frames`):** every shot has either a creeping push-in (`0.15–0.30%/f`), a smootherstep camera glide (`18–36 frames`), or continuous foreground/water/bubble motion.
  - **Vertical moves shine in 9:16:** pedestal up/down following tunnels, dives, and rising bubbles feels natural in portrait framing.
  - **Impact kicks:** subtle 5–7 frame flip-shake on dramatic moments (tide crash, egg hatch burst).

---

## 4. Captions & English Narration Formula
- **Captions:** 1–2 bold words at a time (`PopCaptions` in `src/kit/captions.tsx`), ALL CAPS, white `#FFFFFF` with thick `#151218` ink outline, key nouns/numbers highlighted in `#FFE45E`, spring pop on exact spoken word start (`words.json`).
- **English Voiceover:** Clear, warm, curious storyteller tone (~3.6–3.8 words/s) — generated free locally via `node scripts/generate-voice.mjs` (`en-US-AndrewMultilingualNeural` or `en-US-BrianMultilingualNeural`) OR imported as `voice.mp3` from Open Speaker AI / ElevenLabs.
- **Script Beat Structure (English Shorts / Reels):**
  1. **0–3s Hook:** One punchy visual/paradoxical sentence (*"This tiny fish builds an underwater air pocket just to keep its babies alive..."*).
  2. **3–15s Mechanism + Everyday Analogy:** Explain the clever physical/biological trick using 1 everyday object (cup, straw, catapult, submarine).
  3. **15–30s Problem + Escalation:** Introduce the ticking clock / survival threat with a live HUD meter or day counter.
  4. **30–48s The Twist:** Reveal the counterintuitive rule or reversal (*"But here's the crazy part..."*) with an `X vs ✓` visual diagram.
  5. **48–62s Climax Counter + Payoff:** Rapid counter/montage leading into an emotionally satisfying or jaw-dropping visual payoff.
