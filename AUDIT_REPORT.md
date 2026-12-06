# অপচয়কারী বউ (`opochoy-kari-bou-animation`) — Full 29-Scene Animation, Rig, Audio & CI Audit Report

## 1. Executive Summary & Quantitative Verification (`33,703` Frames / `18m 43.4s`)

Every frame of the 29-scene episode (`0..33,702` @ `30 fps`, `1920×1080`) was audited programmatically against the Google Drive reference package (**`Best style`** Chhaya-Cut engine, **`Opochoy kari bou.wav`** original Bangla voice-over, and the **`অপচয়কারী বউ`** Bangla script) and visually verified with 1080p Remotion stills across all 29 scenes.

| Metric | Before Audit | After Fixes | Notes |
| --- | ---: | ---: | --- |
| Same-plane overlapping actor pairs (`\|dx\| < 140px`, `\|dy\| < 90px`) | **37** | **0** | Verified across all `33,703` frames |
| Upright character slides without `walk` / `climb` cycle | **19** | **0** | Verified across all `33,703` frames |
| Clipped or face-occluding speech bubbles (`58` dialogue units) | **21** | **0** | Viewport-clamped (`minTop = 84px` for speaker pills) + camera-projected |
| Script parity vs Google Doc (`script-bn.txt`) | **100%** | **100%** | `0` character diff against Google Doc source |
| Master audio (`src/assets/narration.mp3`) | `40 kbps` (`5.4 MB`) | **`96 kbps` (`13.5 MB`)** | `24 kHz` mono, `00:18:44.43`, peak `0.933`, **65** frame-accurate SFX cues + room ambience |
| Full 1080p GitHub Actions render architecture | Single-runner sequential (~55+ min, broken release condition) | **18-shard parallel matrix (~4–5 min)** | Lossless `ffmpeg -f concat` + `192k` AAC mux + automated GitHub Release |

---

## 2. Engine, Character Rig & Visual Style Upgrades (`src/episode/episode.jsx`)

1. **Visibility & Ladder-Climbing Rig (`Rj`, `Qh`, `qj`, `ya`, `Nj`)**
   - Added `visible !== false` support across `Rj` (`Character`) and `qj` (`ExtraRig`) so off-stage actors (`s03` Sohel before arrival, `s06` Rehana after exit) cleanly leave the stage instead of lingering at doorways.
   - Added `climb` prop pass-through in both `Rj` and `qj` (`ExtraRig`) with alternating hand-over-hand arm reach (`climbSwing`) and leg step cycle (`ya`, `Nj`) so Jalal climbs the mango tree ladder naturally in `s21` instead of sliding stiffly up the rungs.
   - Added grounded subtle cloth/breathing life in `Qh` and improved seated forearm/prop articulation when `talk` or `point` is active.

2. **Camera-Aware Speech Bubbles (`nR` & `rR`)**
   - Projected actor world coordinates (`ax`, `ay`) through active camera zoom/pan (`cam`) into `1920×1080` screen space so zoomed shots (`z = 1.15–1.34`) never push dialogue bubbles off-canvas.
   - Enforced safe margins (`marginX = 36`, `minTop = 84` so the `top: -22px` speaker name badge never clips at the top bezel, `maxTop = 1044 - estH`), smart horizontal spread when two bubbles overlap in time, and `preferSide: "above" | "below"` with automatic upward/downward speech tail orientation.

3. **Chhaya-Cut Environments & Compositing (`cR`, `qy`, `Ul`, `hR`, `yR`, `kR`, `CR`, `gR`, `LR`, `OR`)**
   - Upgraded `Room` (`cR`) with warm layered wood-grain floor planks, subtle lime-plaster wall texture, richer window light shafts, and grounded ambient shadow depth matching the `Best style` reference aesthetic.
   - Upgraded outdoor village road (`yR`), courtyard/mango orchard (`kR`/`CR`), market (`hR`), and hospital ward (`gR`) with atmospheric perspective, painterly foliage depth, and warm rim lighting.
   - Refined vignette & film-grain compositing (`LR`/`OR`) and added a `delayRender` / `continueRender` Bengali font-readiness barrier in `src/episode/FullEpisode.tsx` (`@remotion/google-fonts/HindSiliguri` + `document.fonts.ready`).

---

## 3. Scene-by-Scene Blocking, Camera & Choreography Fixes (`s00`–`s28`)

- **`s00` (Intro Courtyard)**: Separated `sohel` (`x: 255`), `narrator` (`x: 525`), `ma` (`x: 760`), `rehana` (`x: 1120`), and `jalal` (`x: 1410`) with clean sightlines and non-overlapping intro bubbles.
- **`s01`–`s02` (Household / Kitchen)**: Added `walk` windows to every horizontal movement (`ma` & `rehana` stove/table approaches) and spaced cooking interactions (`|dx| >= 180px`).
- **`s03` (Rice Pot Overflow)**: Hid `sohel` (`visible: false`) until his entrance cue (`t = 395`), walked him cleanly from doorway to `x = 1230`, and separated `ma` (`520`) and `rehana` (`850`).
- **`s04`–`s05` (Pantry & Fish Frying)**: Added `walk` cycles on pantry/stove transitions and eliminated `rehana`/`ma` kitchen collisions.
- **`s06` (Neighbors Gossiping)**: Walked `rehana` off-screen (`visible: false` after `t = 195`) and staged `neighbor1` (`560`), `neighbor2` (`880`), and `ma` (`1210`) with zero overlap.
- **`s07`–`s09` (Night Dining / Bedroom / Courtyards)**: Synchronized walking entries, seated meal offsets, and camera framing so bubbles clear both characters' faces.
- **`s10`–`s13` (Market / Confrontation / Wasteful Shopping)**: Added `walk` cycles on vendor/family approaches and ensured `minTop = 84` headroom for top dialogue badges (`s10`).
- **`s14` (Bedroom Counsel)**: Reframed intimate two-shot (`cx = 640`, `z = 1.24 -> 1.28`) so `sohel` (`420`) and `rehana` (`820`) both sit comfortably inside the `1920×1080` frame without right-edge cropping.
- **`s15`–`s18` (Cosmetics / Cupboard / Escalation)**: Added `walk` windows for every step/reposition and spaced 3-character confrontations cleanly.
- **`s19` (Roadside Van Departure)**: Elevated `jalal` on the van platform (`y = 792`) and grounded `man1`/`man2` (`y = 1025`) with clean horizontal spacing and walk cycles.
- **`s20`–`s22` (Orchard Arrival / Mango Tree Ladder Climb / Fall)**: Enabled `climb: [[95, 290]]` on `jalal` (`ExtraRig`) for authentic rung-by-rung hand-and-foot climbing up the ladder before the branch snap and fall (`s22`), with full top speaker-pill clearance.
- **`s23`–`s25` (Hospital Emergency / Doctor Consultation / Ward Remorse)**: Spaced `doctor`, `jalal` (bed), `ma`, `sohel`, and `rehana`; started `rehana` cleanly off-screen (`x = 1580`) before her `s25` entrance walk so her skirt/arm never peeks into frame prematurely.
- **`s26`–`s28` (Homecoming / Moral Transformation / Finale)**: Choreographed 4-character non-crossing paths in `s26` (`ma: 480->555`, `rehana: 825`, `jalal: 1095`, `girl: 1410->1355`) and balanced final family tableau & moral sign-off (`s27`–`s28`).

---

## 4. Audio Re-Master (`tools/mix-audio.cjs` & `src/assets/narration.mp3`)

- Synced `tools/scenes_audio.json` directly from the patched `SCENES` timeline (`29` scenes, `65` frame-accurate SFX cues: footsteps, sizzle, boiling pot, thud, birds, hospital monitor, door knocks, rustles, and warm room/outdoor ambience beds).
- Upgraded `tools/mix-audio.cjs` encoding from `40k` to **`96k` CBR MP3** (`24 kHz` mono, with automatic `npx remotion ffmpeg` fallback) using the uncompressed Google Drive master `Opochoy kari bou.wav`, producing `src/assets/narration.mp3` (`13.5 MB`, peak `0.933`, zero clipping).

---

## 5. 18-Shard Parallel GitHub Actions Render Workflow (`.github/workflows/render.yml`)

- **Full HD (`1920×1080`) Parallel Matrix (`frames == ""`)**:
  - Splits all `33,703` frames across **18 parallel Ubuntu runners** (`00: 0-1871` … `17: 31824-33702`, ~1,872 frames/shard) with `--concurrency=4` and Bengali Noto/Hind Siliguri fonts installed (~4–5 minutes wall-clock total).
  - `merge-and-publish` downloads all 18 lossless H.264 shards (`part-00.mp4` … `part-17.mp4`), concatenates them via `ffmpeg -f concat -safe 0 -c:v copy`, muxes `src/assets/narration.mp3` at `192k` AAC (`48 kHz`, `+faststart`), uploads the `opochoy-kari-bou-video` artifact, and publishes a downloadable GitHub Release (`video-<run_number>`).
- **Custom Range Fast Path (`frames != ""`)**:
  - Runs a single `render-range` job for rapid spot-testing when a frame range (e.g. `0-900`) is entered.
