# M2M Studio Taste Skill — Refracted Liquid-in-Glass Cinema (Format-Adaptive · Timing-Unrestricted)

- **Skill ID:** `liquid-in-glass-optics` (`v2.2.0`)
- **Target Engine:** M2M Studio `v0.09.88` (strictly obey Part 2 JSON schema & exact enums in `llms-full.txt`)
- **Dimension Profile:** `2D + 3D Hybrid` (`renderMode: "hybridCinema"`; if user requests `2D Only`, drop `model3d`/`threeWorld`/`ssao` and use `2dMinimal` + `grid`/`shader` + `vector` `pathMorph` exclusively)
- **Format Support:** Adaptive (`9:16`, `4:5`, `1:1`, `5:4`, `4:3`, `16:9` — for true circular offsets, scale `dy = dx * (aspectWidth / aspectHeight)`; keep reading copy inside `x: 10–90`, `y: 10–90`).
- **Background Polarity:** `Dual-Mode` (**Daylight Default** · **Nocturnal Mode on Human Request**) — **Human chooses first → Skill Daylight Default second → LLM is strictly FORBIDDEN from freestyling backgrounds outside these two calibrated modes.**
- **Timing Policy:** **Unrestricted** — total film length, beat count, and beat durations ALWAYS derive from the user's script, narration cadence, or explicit runtime request. Never enforce fixed seconds or fixed beat counts.
- **Taste Dials (1–10):** `VISUAL_DENSITY: 5` · `MOTION_INTENSITY: 7` · `OPTICAL_DEPTH: 9` · `COMPOSITION_VARIANCE: 7`

---

## 0. CRITICAL OVERRIDE OF `llms-full.txt` (READ FIRST)

Use `llms-full.txt` strictly for **JSON schema validity and technical gates**.
- **OBEY** Part 2 (exact field names, hard numeric bounds, case-sensitive enums) and render hygiene (`/` inside text is ALWAYS a line break—use `·` for inline separators; `voiceoverLine` is spoken words only; safe zones `8–92%`; no invented URLs).
- **IGNORE AND OVERRIDE** Part 6 (`Pocket Launch`), Part 3 §1 (uniform `2.8–4.5s` pacing), §3 (mechanical camera switching), §4 (motion salad), and §5 (forced widget/metric spam).
- **FOLLOW THIS TASTE SKILL** for all visual direction, calibrated surface modes, optical/material physics, shot recipes, and continuous choreography.

---

## PART A — STYLE (OPTICAL PHYSICS & PRE-CALIBRATED SURFACE MODES)

### A.1 Aesthetic Lineage & Core Optical Law
**Lineage:** Physical WebGL refracting lenses (`bilalgursen/liquid-glass`), hand-blown borosilicate vessels holding suspended pigments, architectural light bands, and Swiss gallery typography.

1. **Glass Needs a Structured World Behind It:** Refraction and Fresnel rims disappear on a flat void. Both calibrated Surface Modes below pair glass and liquid against crisp, structured geometric or caustic environments.
2. **True "Liquid INSIDE Glass" (`Group3D`):** Build real encapsulated 3D vessels—deforming colored liquid cores (`glossyVinylToy` or `brushedMetal` with `deform3d` + `oscillate`) enclosed inside an outer `fresnelGlass` shell (`transmission: 0.92`, `tipFade: 0.16`, higher `renderOrder`) ringed by `radialArray` micro-droplets.
3. **Zero-Blur Typography Lock (MANDATORY IN BOTH MODES):**
   - `background.postFx`: `{ "vignette": 0, "grain": 0.02, "bloom": 0, "ssao": 0.2 }`.
   - `camera.dof: 0` and `camera.shutterBlur: false` on every beat containing text.

### A.2 Surface Polarity Authority & Calibrated Background Modes (60 / 30 / 10)
**Strict Resolution Rule:**
- If the **human** explicitly requests **Dark / Nocturnal**, load **Mode 2** verbatim.
- If the **human** requests **Daylight / Light** OR does not specify a background polarity, load **Mode 1 (Skill Default)** verbatim.
- **The LLM may NEVER invent a 3rd background, crush dark shaders with `vignette > 0`, or mix dark and light tokens.**

#### Mode 1 — Daylight Optical (SKILL DEFAULT)
- **Primary World:** `family: "threeWorld"`, `preset: "architecturalSunlitBlinds"`, `stageMood: "studioCycloramaWhite"`, `lightingRig: "macroKeyLight"`, `floorReflection: true`.
- **Approved `backgroundOverride` Worlds:** `grid / concentricArcs` (`alabasterGrid`), `grid / swissHairlineGrid` (`alabasterGrid`), `shader / waterCaustics` (`editorialIvory`), `shader / flutedGlassRefraction` (`studioCycloramaWhite`), `threeWorld / orbitalRings3D` (`studioCycloramaWhite`).
- **Calibrated `brandKit` (Daylight):**

    "brandKit": {
      "id": "custom",
      "name": "Refracted Liquid Glass — Daylight",
      "accent": "#0284C7",
      "secondary": "#D97706",
      "inkDark": "#0B1120",
      "inkLight": "#FFFFFF",
      "paperWarm": "#F6F5F0",
      "stageDark": "#0B1120",
      "warningAmber": "#D97706"
    }

- **Micro Chip `boxStyle` (Daylight):** `fill: "#FFFFFF"`, `borderColor: "#CBD5E1"`, `backdropBlurPx: 14`.

#### Mode 2 — Nocturnal Optical (HUMAN-REQUESTED DARK MODE ONLY)
- **Primary World:** `family: "threeWorld"`, `preset: "orbitalRings3D"`, `stageMood: "studioCycloramaDark"`, `lightingRig: "neonEdge"`, `floorReflection: true` (**`vignette: 0`** so shaders and glass edges stay luminous and never crush to black!).
- **Approved `backgroundOverride` Worlds:** `grid / concentricArcs` (`obsidianInk`), `grid / swissHairlineGrid` (`obsidianInk`), `shader / waterCaustics` (`studioCycloramaDark`), `shader / flutedGlassRefraction` (`studioCycloramaDark`), `threeWorld / kineticMonoliths3D` (`obsidianInk`).
- **Calibrated `brandKit` (Nocturnal):**

    "brandKit": {
      "id": "custom",
      "name": "Refracted Liquid Glass — Nocturnal",
      "accent": "#56D4FF",
      "secondary": "#FFAE52",
      "inkDark": "#090D16",
      "inkLight": "#F4F8FC",
      "paperWarm": "#E8F1F8",
      "stageDark": "#090D16",
      "warningAmber": "#FFAE52"
    }

- **Micro Chip `boxStyle` (Nocturnal):** `fill: "#101827"`, `borderColor: "#3B526E"`, `backdropBlurPx: 14`.

*(Swap `accent` / `secondary` freely if the user specifies their own brand colors while preserving contrast against the active mode's `stageMood`.)*

### A.3 Curated Engine Subset
- **Optical 3D:** `Group3D` (encapsulated fluid + `fresnelGlass` + `radialArray`), `ShaderStage3D` (`liquidGlass`, `sdfMetaballs`, `causticsField`, `flutedGlass`, `liquidChrome`), `Lathe3D` / `Primitive3D` (`fresnelGlass`, `deform3d`, `materialGraph`).
- **Mathematical 2D Vectors:** `vectorPrimitive: "path"` / `"line"` / `"arc"` with `pathMorph` (`morphProgress`), `vectorTrimEnd`, `vectorDashArray`, `parentFollow.lagSec`.
- **Typography & Micro Chips:** `archetype: "precisionGrotesk"`, `entranceMode: "editorialMaskSlide"`. Native `boxStyle` (`backdropBlurPx: 14`, `hugContent: true`) ONLY on compact 2–4 word `monoLabel` tags.

### A.4 Hard Anti-Slop Ban List
1. **NO Uncalibrated Background Freestyling:** NEVER use `midnightNavy`, `cyberViolet`, `crimsonNoir`, `#7C5CFF`, flat untextured voids, or `vignette > 0` in Nocturnal Mode; NEVER switch from Mode 1 (Daylight) to Mode 2 (Nocturnal) unless the human asked for dark mode.
2. **NO Empty Glassmorphism Squares:** NEVER place empty decorative `vector roundedRectangle` layers with `glassmorphic` or `backdropBlurPx` on top of `ShaderStage3D` or headlines.
3. **NO Blurry Text:** NEVER set `camera.dof > 0`, `postFx.bloom > 0`, `shutterBlur: true`, `entrance: "focusPull"`, or `entrance: "wordBlurRise"`.
4. **NO Static Slides:** Every beat `>= 2.0s` MUST run real Act 2 mid-beat choreography.
5. **NO Pitch-Deck Widgets or Bouncy Motion Salad:** NEVER use `BarGrowth`, `CountdownTimer`, `ChatSequence`, `BentoRevealGrid`, `dropBounce`, `popSpring`, `elasticPop`, `cardChrome: "solid"`, `rig_anchor`, or legacy `delaySec`.
6. **NO Consecutive Center Totem Poles:** Never stack 3+ elements at `x: 50` on back-to-back beats.

---

## PART B — DIRECTOR (TIMING SOVEREIGNTY, SHOT PROGRESSION & AUDIO)

### B.1 Timing Sovereignty & Relative Pacing Ratios
- **Never cap or force total film runtime or beat count.** Derive beat count from the user's natural script/idea boundaries and size each beat's `durationSec` to its spoken narration (`≈ words / 2.5 + natural breath`, clamped to M2M's schema range `1–30s`) or to the user's explicit requested duration.
- **Relative Pacing Ratios** (relative to the project's natural average beat duration **`T`**):
  - *Punctuation / Thesis Beat:* `~0.55 × T` (minimal layers, crisp visual hit).
  - *Standard Narrative Beat:* `~1.0 × T`.
  - *Mechanism / Visual Proof Beat:* `~1.35 × T` (breathing room for liquid morphs, vessel orbits, and mid-beat `states` pivots).
- Keep `audio.voiceAutoSyncEnabled: true` for narrated films unless the user explicitly asks for strict hard runtime caps.

### B.2 Cross-Beat Persistence & Audio Integration
- Carry **2–3 continuous `morphId` visual threads** across cuts (`morph-vessel`, `morph-wave-primary`, `morph-chip`) via `transitionOut: "magicMoveMorph"` or `"softScaleThrough"`.
- **Audio:** `soundPack: "cleanGlass"`, `musicBed: "minimalPluck"`, `musicVolume: 0.28`, `bpm: 110`, `beatTransitionStyle: "subtleDip"`, `voiceStyle: "cinematic"`. Pair hero optics with `audioReactive` (`transient` / `bass`) and `materialGraph` (`beat` / `bar`).

---

## PART C — TECHNIQUE (CHOREOGRAPHY MATH & 5 SHOT RECIPE CARDS)

### C.1 Rate-Function & Normalized 3-Act Windows (Scales to ANY Beat Duration `D`)
- **Arrivals & `states` Pivots:** `easingBezier: [0.16, 1, 0.3, 1]` (crisp spring-like settle, zero bounce).
- **Mid-Beat `motionKeyframes`:** `bezier: [0.45, 0, 0.55, 1]` (Manim `smooth` fluid S-curve).
- **`LaggedStart` Wave Math:** Stagger related layers using `step = entranceDurationSec * 0.20` (e.g., `0.00, 0.13, 0.26, 0.39`).
- **Normalized Beat Windows:**
  - *Act 1 Arrival (`0% → 18%` of `D`):* Staggered entrance + `parentFollow.lagSec` (`0.16–0.24`).
  - *Act 2 Living Choreography (`18% → 86%` of `D`):* At least 2 active channels (`motionKeyframes`, `pathMorph`, `states`, `motionModifiers`, `camera2dPath`, `audioReactive`, `materialGraph`).
  - *Act 3 Handoff (`86% → 100%` of `D`):* Transient `outSec` exit + `morphId` continuity handoff.

### C.2 The 5 Shot Recipe Cards (Never Repeat the Same Card Consecutively)
- **RECIPE 1 — *Sunlit Glass Lens Sweep*:** `threeWorld / architecturalSunlitBlinds` + gliding unobstructed `ShaderStage3D` (`liquidGlass`) + `pathMorph` curve + 3-stop `camera2dPath` pan-zoom.
- **RECIPE 2 — *Encapsulated Liquid Vessel*:** `grid / concentricArcs` + rotating `Group3D` (colored deforming fluid cores inside `fresnelGlass` shell + `radialArray` droplets + `materialGraph` beat pulse) + mid-beat `states` headline pivot.
- **RECIPE 3 — *Manim LaggedStart Wave Cascade*:** `shader / waterCaustics` + 3–4 SVG paths drawing on at equal `lag_ratio = 0.20` via `vectorTrimEnd`, converging via `pathMorph` + `audioReactive` stroke pulse.
- **RECIPE 4 — *Dual-Fluid Coalescence*:** `threeWorld / orbitalRings3D` + unobstructed `ShaderStage3D` (`sdfMetaballs`) + twin parallel `vector` rails synced via `parentFollow.lagSec`.
- **RECIPE 5 — *Architectural Pull-Back Horizon*:** `shader / flutedGlassRefraction` + slow `camera2dPath` pull-out (`zoom: 1.10 → 0.98`) + gently oscillating glass vessel receding around final razor-sharp headline.

---

## PART D — MANDATORY 2-PHASE EXECUTION GATE

1. **PHASE 1 — Director's Storyboard & Shot Recipe Table (STOP BEFORE JSON):**
   Present a concise table listing for each beat: Beat ID, User-Derived Duration, Shot Recipe Card (1–5), Structured Backdrop, Distilled On-Screen Copy + `states` Pivot, Exact Spoken `voiceoverLine`, Act 2 Mid-Beat Animation Plan, and `morphId` Thread. Wait for approval unless the user asks to skip straight to JSON.
2. **PHASE 2 — Compile to Valid M2M `v0.09.88` JSON:**
   Return one raw JSON object strictly compliant with `llms-full.txt`.

---

## PART E — GOLDEN BEAT EXAMPLES (ILLUSTRATIVE TIMING & ASPECT RATIO — ALWAYS ADAPT TO USER'S REQUEST)

*Note: `durationSec`, keyframe `timeSec`, and `aspectRatio` below are illustrative only—always scale durations proportionally to the user's real script/runtime and adapt layout to the user's chosen aspect ratio.*

    {
      "title": "Refracted Liquid Glass — Reference Pair",
      "templateId": "blank",
      "renderMode": "hybridCinema",
      "format": { "aspectRatio": "4:5", "resolutionTier": "1080p", "fps": 30 },
      "background": {
        "family": "threeWorld",
        "preset": "architecturalSunlitBlinds",
        "stageMood": "studioCycloramaWhite",
        "lightingRig": "macroKeyLight",
        "textZoneClearMask": true,
        "counterLightTone": "sky",
        "floorReflection": true,
        "postFx": { "vignette": 0, "grain": 0.02, "bloom": 0, "ssao": 0.2 }
      },
      "typography": { "archetype": "precisionGrotesk", "entranceMode": "editorialMaskSlide" },
      "audio": {
        "sfxEnabled": true,
        "soundPack": "cleanGlass",
        "musicEnabled": true,
        "musicBed": "minimalPluck",
        "musicVolume": 0.28,
        "bpm": 110,
        "beatTransitionStyle": "subtleDip",
        "voiceoverEnabled": true,
        "ttsVoice": "nova",
        "voiceStyle": "cinematic",
        "voiceAutoSyncEnabled": true
      },
      "brandKit": {
        "id": "custom",
        "name": "Refracted Liquid Glass",
        "accent": "#0284C7",
        "secondary": "#D97706",
        "inkDark": "#0B1120",
        "inkLight": "#FFFFFF",
        "paperWarm": "#F6F5F0",
        "stageDark": "#0B1120",
        "warningAmber": "#D97706"
      },
      "beats": [
        {
          "id": "beat-1",
          "role": "hook",
          "displayName": "01 — Sunlit Lens Sweep",
          "durationSec": 4.2,
          "isHero": true,
          "transitionOut": "magicMoveMorph",
          "voiceoverLine": "Every breakthrough begins at an inflection point.",
          "camera": {
            "preset": "frontClean",
            "move": "pushIn",
            "moveAmount": 0.14,
            "dof": 0,
            "shutterBlur": false,
            "camera2dPath": [
              { "atPct": 0, "zoom": 1.0, "panXPct": -3, "panYPct": 1, "rotYDeg": -2, "easing": "easeInOut" },
              { "atPct": 0.55, "zoom": 1.09, "panXPct": 3, "panYPct": -3, "rotYDeg": 3, "easing": "easeInOut" },
              { "atPct": 1, "zoom": 1.03, "panXPct": 1, "panYPct": -1, "rotYDeg": 0, "easing": "easeOut" }
            ]
          },
          "layers": [
            {
              "id": "b1-lens",
              "kind": "model3d",
              "name": "Unobstructed liquid glass lens",
              "layerRole": "decoration",
              "assembly3d": "ShaderStage3D",
              "shaderPreset": "liquidGlass",
              "shaderIntensity": 1.15,
              "shaderSpeed": 0.72,
              "x": 38,
              "y": 68,
              "z": -12,
              "widthPct": 72,
              "entrance": "editorialMaskSlide",
              "easingBezier": [0.16, 1, 0.3, 1],
              "entranceDurationSec": 0.75,
              "inSec": 0,
              "audioReactive": { "amount": 0.12, "band": "transient", "targetChannel": "scale" },
              "motionKeyframes": [
                { "id": "b1-lx0", "timeSec": 0.4, "channel": "x", "value": 36, "easing": "easeInOut", "bezier": [0.45, 0, 0.55, 1] },
                { "id": "b1-lx1", "timeSec": 3.7, "channel": "x", "value": 64, "easing": "easeInOut", "bezier": [0.45, 0, 0.55, 1] }
              ],
              "motionModifiers": [
                { "id": "b1-lbob", "kind": "oscillate", "channel": "y", "amplitude": 1.8, "frequencyHz": 0.38, "phaseDeg": 0, "seed": 7 }
              ]
            },
            {
              "id": "b1-curve",
              "kind": "vector",
              "name": "Morphing inflection curve",
              "layerRole": "decoration",
              "morphId": "morph-wave-primary",
              "vectorPrimitive": "path",
              "vectorViewBox": "0 0 100 100",
              "vectorPathData": "M 0 68 C 30 66, 70 68, 100 66",
              "pathMorph": { "targetPathData": "M 0 86 C 38 84, 68 60, 100 10", "progress": 0, "samplePoints": 56 },
              "vectorFill": { "kind": "none", "color": "#000000", "opacity": 0 },
              "vectorStroke": { "kind": "solid", "color": "#0284C7", "opacity": 0.95 },
              "vectorStrokeWidth": 3,
              "vectorTrimStart": 0,
              "vectorTrimEnd": 0,
              "x": 50,
              "y": 64,
              "z": 6,
              "widthPct": 88,
              "heightScale": 0.52,
              "entrance": "none",
              "inSec": 0.13,
              "audioReactive": { "amount": 0.18, "band": "bass", "targetChannel": "vectorStrokeWidth" },
              "motionKeyframes": [
                { "id": "b1-ct0", "timeSec": 0.13, "channel": "vectorTrimEnd", "value": 0, "easing": "easeOut" },
                { "id": "b1-ct1", "timeSec": 0.95, "channel": "vectorTrimEnd", "value": 1, "easing": "easeOut", "bezier": [0.16, 1, 0.3, 1] },
                { "id": "b1-cm0", "timeSec": 1.05, "channel": "morphProgress", "value": 0, "easing": "easeInOut" },
                { "id": "b1-cm1", "timeSec": 3.6, "channel": "morphProgress", "value": 1, "easing": "easeInOut", "bezier": [0.45, 0, 0.55, 1] }
              ]
            },
            {
              "id": "b1-chip",
              "kind": "text",
              "name": "Chapter optical chip",
              "layerRole": "content",
              "morphId": "morph-chip",
              "text": "01 · INFLECTION",
              "textRole": "monoLabel",
              "x": 27,
              "y": 14,
              "z": 12,
              "widthPct": 36,
              "align": "left",
              "fontSizeMu": 2.2,
              "fontWeight": 700,
              "colorTone": "custom",
              "customColor": "#0284C7",
              "boxStyle": { "fill": "#FFFFFF", "borderColor": "#CBD5E1", "borderWidthPx": 1, "radiusPx": 999, "paddingXMu": 1.3, "paddingYMu": 0.45, "backdropBlurPx": 14, "hugContent": true },
              "entrance": "editorialMaskSlide",
              "easingBezier": [0.16, 1, 0.3, 1],
              "entranceDurationSec": 0.65,
              "inSec": 0
            },
            {
              "id": "b1-hero",
              "kind": "text",
              "name": "Inflection headline",
              "layerRole": "content",
              "text": "An *inflection* / point.",
              "textRole": "hero",
              "x": 46,
              "y": 29,
              "z": 14,
              "widthPct": 76,
              "align": "left",
              "fontSizeMu": 10.2,
              "fontWeight": 800,
              "colorTone": "primary",
              "entrance": "editorialMaskSlide",
              "easingBezier": [0.16, 1, 0.3, 1],
              "entranceDurationSec": 0.65,
              "inSec": 0.13,
              "outSec": 3.9,
              "exitAnimation": "slideUpOut"
            }
          ]
        },
        {
          "id": "beat-2",
          "role": "mechanism",
          "displayName": "02 — Encapsulated Liquid Vessel",
          "durationSec": 5.4,
          "transitionOut": "softScaleThrough",
          "backgroundOverride": {
            "enabled": true,
            "stageMood": "alabasterGrid",
            "family": "grid",
            "preset": "concentricArcs"
          },
          "voiceoverLine": "Two forces suspended in one clear optical vessel, advancing in parallel.",
          "camera": {
            "preset": "frontClean",
            "move": "panRight",
            "moveAmount": 0.12,
            "dof": 0,
            "shutterBlur": false,
            "camera2dPath": [
              { "atPct": 0, "zoom": 1.02, "panXPct": -2, "panYPct": 0, "rotYDeg": -2, "easing": "easeInOut" },
              { "atPct": 0.5, "zoom": 1.1, "panXPct": 2, "panYPct": 3, "rotYDeg": 3, "easing": "easeInOut" },
              { "atPct": 1, "zoom": 1.0, "panXPct": 0, "panYPct": 0, "rotYDeg": 0, "easing": "easeOut" }
            ]
          },
          "layers": [
            {
              "id": "b2-vessel",
              "kind": "model3d",
              "name": "Dual fluid inside Fresnel glass capsule",
              "layerRole": "decoration",
              "morphId": "morph-vessel",
              "assembly3d": "Group3D",
              "material3d": "fresnelGlass",
              "rot3dX": 14,
              "rot3dY": -35,
              "materialGraph": {
                "emissive": { "color": "#0284C7", "peak": 0.5, "rate": "beat" },
                "roughness": { "base": 0.12, "depth": 0.08, "rate": "bar" }
              },
              "parts3d": [
                {
                  "id": "core-primary-fluid",
                  "primitiveShape": "sphere",
                  "position": [-0.22, 0.16, 0],
                  "scale": 0.42,
                  "material3d": "glossyVinylToy",
                  "primitiveColor": "#0284C7",
                  "emissiveColor": "#38BDF8",
                  "emissiveIntensity": 0.45,
                  "deform3d": { "radialPulse": 0.28, "travelingWave": 0.24, "windSpeed": 0.9 },
                  "oscillate": { "ampY": 0.08, "ampScale": 0.06, "speed": 1.2, "phaseOffset": 0 },
                  "renderOrder": 2
                },
                {
                  "id": "core-secondary-fluid",
                  "primitiveShape": "sphere",
                  "position": [0.22, -0.16, 0],
                  "scale": 0.42,
                  "material3d": "glossyVinylToy",
                  "primitiveColor": "#D97706",
                  "emissiveColor": "#F59E0B",
                  "emissiveIntensity": 0.5,
                  "deform3d": { "radialPulse": 0.26, "travelingWave": 0.22, "windSpeed": 0.85, "phaseOffset": 1.57 },
                  "oscillate": { "ampY": 0.09, "ampScale": 0.07, "speed": 1.2, "phaseOffset": 3.14 },
                  "renderOrder": 3
                },
                {
                  "id": "outer-glass-shell",
                  "primitiveShape": "capsule",
                  "position": [0, 0, 0],
                  "rotation": [0, 0, 24],
                  "scale": 1.05,
                  "material3d": "fresnelGlass",
                  "primitiveColor": "#E0F2FE",
                  "transmission": 0.92,
                  "tipFade": 0.16,
                  "doubleSided": true,
                  "renderOrder": 12
                },
                {
                  "id": "orbiting-droplets",
                  "primitiveShape": "sphere",
                  "position": [0, 0, 0],
                  "scale": 0.09,
                  "material3d": "fresnelGlass",
                  "primitiveColor": "#BAE6FD",
                  "transmission": 0.9,
                  "radialArray": { "count": 8, "radius": 0.86, "phaseStep": 0.78, "yOffset": 0.06, "tiltOutDeg": 18, "jitterSeed": 19 },
                  "oscillate": { "ampY": 0.07, "speed": 1.0 },
                  "renderOrder": 14
                }
              ],
              "x": 54,
              "y": 63,
              "z": 4,
              "widthPct": 58,
              "entrance": "editorialMaskSlide",
              "easingBezier": [0.16, 1, 0.3, 1],
              "entranceDurationSec": 0.8,
              "inSec": 0.05,
              "motionKeyframes": [
                { "id": "b2-ry0", "timeSec": 0.2, "channel": "rot3dY", "value": -35, "easing": "easeInOut" },
                { "id": "b2-ry1", "timeSec": 4.9, "channel": "rot3dY", "value": 55, "easing": "easeInOut", "bezier": [0.45, 0, 0.55, 1] }
              ],
              "motionModifiers": [
                { "id": "b2-float", "kind": "oscillate", "channel": "y", "amplitude": 2.0, "frequencyHz": 0.36, "phaseDeg": 30, "seed": 42 }
              ]
            },
            {
              "id": "b2-wave-primary",
              "kind": "vector",
              "name": "Morphed primary wave",
              "layerRole": "decoration",
              "morphId": "morph-wave-primary",
              "vectorPrimitive": "path",
              "vectorViewBox": "0 0 100 100",
              "vectorPathData": "M 0 72 C 30 62, 70 38, 100 24",
              "pathMorph": { "targetPathData": "M 0 58 C 34 44, 66 44, 100 32", "progress": 0, "samplePoints": 56 },
              "vectorFill": { "kind": "none", "color": "#000000", "opacity": 0 },
              "vectorStroke": { "kind": "solid", "color": "#0284C7", "opacity": 0.85 },
              "vectorStrokeWidth": 2.6,
              "x": 50,
              "y": 62,
              "z": 1,
              "widthPct": 88,
              "heightScale": 0.44,
              "entrance": "none",
              "inSec": 0,
              "motionKeyframes": [
                { "id": "b2-wm0", "timeSec": 0.6, "channel": "morphProgress", "value": 0, "easing": "easeInOut" },
                { "id": "b2-wm1", "timeSec": 4.5, "channel": "morphProgress", "value": 1, "easing": "easeInOut", "bezier": [0.45, 0, 0.55, 1] }
              ]
            },
            {
              "id": "b2-wave-secondary",
              "kind": "vector",
              "name": "Parallel wave trailing with fluid lag",
              "layerRole": "decoration",
              "parentLayerId": "b2-wave-primary",
              "parentFollow": { "rotation": false, "scale": true, "lagSec": 0.2 },
              "vectorPrimitive": "path",
              "vectorViewBox": "0 0 100 100",
              "vectorPathData": "M 0 76 C 34 62, 66 62, 100 50",
              "vectorFill": { "kind": "none", "color": "#000000", "opacity": 0 },
              "vectorStroke": { "kind": "solid", "color": "#D97706", "opacity": 0.92 },
              "vectorStrokeWidth": 2.8,
              "vectorTrimStart": 0,
              "vectorTrimEnd": 0,
              "x": 50,
              "y": 70,
              "z": 2,
              "widthPct": 88,
              "heightScale": 0.44,
              "entrance": "none",
              "inSec": 0.26,
              "motionKeyframes": [
                { "id": "b2-wt0", "timeSec": 0.26, "channel": "vectorTrimEnd", "value": 0, "easing": "easeOut" },
                { "id": "b2-wt1", "timeSec": 1.5, "channel": "vectorTrimEnd", "value": 1, "easing": "easeOut", "bezier": [0.16, 1, 0.3, 1] }
              ]
            },
            {
              "id": "b2-chip",
              "kind": "text",
              "name": "Morphed chapter chip",
              "layerRole": "content",
              "morphId": "morph-chip",
              "text": "02 · EQUILIBRIUM",
              "textRole": "monoLabel",
              "x": 27,
              "y": 14,
              "z": 12,
              "widthPct": 38,
              "align": "left",
              "fontSizeMu": 2.2,
              "fontWeight": 700,
              "colorTone": "custom",
              "customColor": "#D97706",
              "boxStyle": { "fill": "#FFFFFF", "borderColor": "#E2D5C3", "borderWidthPx": 1, "radiusPx": 999, "paddingXMu": 1.3, "paddingYMu": 0.45, "backdropBlurPx": 14, "hugContent": true },
              "entrance": "none",
              "inSec": 0
            },
            {
              "id": "b2-headline",
              "kind": "text",
              "name": "Equilibrium headline",
              "layerRole": "content",
              "text": "Advancing / *in parallel.*",
              "textRole": "title",
              "x": 46,
              "y": 27,
              "z": 14,
              "widthPct": 76,
              "align": "left",
              "fontSizeMu": 9.2,
              "fontWeight": 800,
              "colorTone": "primary",
              "entrance": "wordStagger",
              "easingBezier": [0.16, 1, 0.3, 1],
              "entranceDurationSec": 0.65,
              "inSec": 0.13,
              "states": [
                { "atSec": 2.6, "durationSec": 0.55, "easing": "easeInOut", "text": "Balanced / *clarity.*", "scaleMul": 0.96 }
              ]
            }
          ]
        }
      ]
    }
