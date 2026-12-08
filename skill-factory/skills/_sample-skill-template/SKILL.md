# M2M Studio Taste Skill — [SKILL_NAME] ([DIMENSION_PROFILE: 2D Only | 2D + 3D Hybrid | 3D Cinema])

- **Skill ID:** `[kebab-case-skill-id]` (`v1.0.0`)
- **Target Engine:** M2M Studio `v0.09.88` (strictly obey Part 2 JSON schema & exact enums in `llms-full.txt`)
- **Dimension Profile:** `[2D Only | 2D + 3D Hybrid | 3D Cinema]` (`renderMode: "[2dMinimal | 2.5dSpatial | 3dTactileClay | hybridCinema]"`)
- **Format Support:** Adaptive (`9:16`, `4:5`, `1:1`, `5:4`, `4:3`, `16:9` — for true circular offsets, scale `dy = dx * (aspectWidth / aspectHeight)`; keep reading copy inside `x: 10–90`, `y: 10–90`). *(Or replace with a single locked format ONLY if this is intentionally a single-format skill.)*
- **Background Polarity (Law 0B):** `[Locked (Daylight | Dark) OR Dual-Mode (Daylight Default | Nocturnal on Human Request)]` — **Human chooses first -> Skill Default second -> LLM is strictly FORBIDDEN from freestyling backgrounds outside the calibrated mode(s) below.**
- **Timing Policy (Law 0):** **Unrestricted** — total film length, beat count, and beat durations ALWAYS derive from the user's script, narration cadence, or explicit runtime request. Never enforce fixed seconds or fixed beat counts.
- **Taste Dials (1–10):** `VISUAL_DENSITY: [1-10]` · `MOTION_INTENSITY: [1-10]` · `OPTICAL_DEPTH: [1-10]` · `COMPOSITION_VARIANCE: [1-10]`
- **Inspired By Repos / References:** `[owner/repo-1]`, `[owner/repo-2]`, `[visual-reference-or-film]`

---

## 0. CRITICAL OVERRIDE OF `llms-full.txt` (REQUIRED WHILE ENGINE IS v0.09.88)

Use `llms-full.txt` strictly for **JSON schema validity and technical gates**.
- **OBEY** Part 2 (exact field names, hard numeric bounds, case-sensitive enums) and render hygiene (`/` inside text is ALWAYS a line break—use `·` for inline separators; `voiceoverLine` is spoken words only; safe zones `8–92%`; no invented URLs).
- **IGNORE AND OVERRIDE** Part 6 (`Pocket Launch`), Part 3 §1 (uniform `2.8–4.5s` pacing), §3 (mechanical camera switching), §4 (motion salad), and §5 (forced widget/metric spam).
- **FOLLOW THIS TASTE SKILL** for all visual direction, calibrated surface modes, material/optical physics, shot recipes, and continuous choreography.

---

## PART A — STYLE (VISUAL LINEAGE, SURFACE MODES & HARD BANS)

### A.1 Aesthetic Lineage & Physical World
- **Real-World Visual Anchors (NO vague words like "clean, sleek, modern"):** `[Describe 2–3 concrete physical/film/print/optical references — e.g., "1970s Swiss exhibition posters printed on unbleached woven cotton stock, lit with directional gallery raking light."]`
- **Emotional Tone:** `[3–4 concrete adjectives — e.g., "tactile, measured, archival, high-contrast."]`
- **Core Material / Optical Rule:** `[Explain the physical law that makes this style feel real — e.g., "Every surface shows woven paper grain and stitched hairline borders; shadows stay crisp and subtle."]`
- **Zero-Blur Typography Lock (MANDATORY):**
  - `background.postFx`: `{ "vignette": [0-0.08], "grain": [0.02-0.12], "bloom": 0, "ssao": [0 if 2D | 0.15-0.3 if 3D] }`.
  - `camera.dof: 0` and `camera.shutterBlur: false` on every beat containing reading text.

### A.2 Surface Polarity Authority & Pre-Calibrated Background Modes (60 / 30 / 10)
**Strict Resolution Rule:**
- If `luminancePolicy` is **`locked`**: ALWAYS use the single locked mode below; the LLM may never switch polarity unless the human explicitly overrides it during Phase 1 Storyboard approval.
- If `luminancePolicy` is **`dual-mode`**: Human choice (`daylight` or `dark`) wins first -> Skill Default mode wins second -> LLM is FORBIDDEN from freestyling a 3rd ground or mixing dark and light tokens.

#### Mode 1 — [Primary / Default Mode Name, e.g., Daylight Tactile (SKILL DEFAULT)]
- **Primary Structured World:** `family: "[grid | materialStock | shader | threeWorld]"`, `preset: "[exact enum from llms-full.txt]"`, `stageMood: "[exact enum]"`, `lightingRig: "[softboxCyclorama | macroKeyLight | neonEdge | flatCatalog]"`, `floorReflection: [true | false]`.
- **Approved `backgroundOverride` Worlds (2–3 complementary backdrops):**
  - `[family / preset (stageMood)]` — `[when to use]`
  - `[family / preset (stageMood)]` — `[when to use]`
  - `[family / preset (stageMood)]` — `[when to use]`
- **Calibrated `brandKit` (Mode 1 — 60% ground / 30% ink / 10% accent):**

    "brandKit": {
      "id": "custom",
      "name": "[SKILL_NAME — Mode 1]",
      "accent": "[#HEX_PRIMARY_ACCENT]",
      "secondary": "[#HEX_SECONDARY_ACCENT]",
      "inkDark": "[#HEX_DARK_INK]",
      "inkLight": "[#HEX_LIGHT_INK]",
      "paperWarm": "[#HEX_WARM_PAPER]",
      "stageDark": "[#HEX_STAGE_DARK]",
      "warningAmber": "[#HEX_AMBER_OR_ACCENT]"
    }

- **Micro Chip `boxStyle` (Mode 1):** `fill: "[#HEX]"`, `borderColor: "[#HEX]"`, `borderWidthPx: [1-2]`, `radiusPx: [0-999]`, `backdropBlurPx: [0-16]`.

#### Mode 2 — [Optional Nocturnal / Alternate Mode — DELETE THIS SUBSECTION IF `luminancePolicy: "locked"`]
- **Primary Structured World:** `family: "[threeWorld | grid | shader]"`, `preset: "[exact structured preset — NEVER a flat void]"`, `stageMood: "[studioCycloramaDark | obsidianInk]"`, `lightingRig: "[neonEdge | macroKeyLight]"`, `postFx.vignette: 0` *(keep `vignette: 0` so dark shaders never crush to pitch black!)*.
- **Approved `backgroundOverride` Worlds:** `[list 2–3 structured dark presets]`.
- **Calibrated `brandKit` (Mode 2):**

    "brandKit": {
      "id": "custom",
      "name": "[SKILL_NAME — Mode 2]",
      "accent": "[#HEX_BRIGHT_ACCENT]",
      "secondary": "[#HEX_SECONDARY_BRIGHT]",
      "inkDark": "[#HEX_DARK_STAGE]",
      "inkLight": "[#HEX_HIGH_CONTRAST_LIGHT_INK]",
      "paperWarm": "[#HEX_TINTED_LIGHT]",
      "stageDark": "[#HEX_DARK_STAGE]",
      "warningAmber": "[#HEX_WARM_HIGHLIGHT]"
    }

### A.3 Curated Engine Subset (Allowed M2M Primitives)
*(If this skill is `2D Only`, state: **HARD 2D LOCK: NEVER emit `model3d`, `ShaderStage3D`, `VoxelSwarm3D`, `threeWorld`, `splatBackground`, `postFx.ssao`, or `camera3dPath`.**)*
- **Typography:** `archetype: "[precisionGrotesk | geometricModern | editorialAuthority | swissKinetic | humanistCreator | systemsMono]"`, `entranceMode: "[editorialMaskSlide | scaleSnapLock]"`. Scale contrast: `[9–13mu]` hero paired with `[2.0–2.4mu]` `monoLabel`.
- **Hero Visuals:** `[Exact allowed layer kinds, vectorPrimitives, assembly3d, material3d, shaderPreset, surfaceRelief, deform3d, or frameless cardChrome: "none" widgets.]`
- **Chips & Framing:** `[Exact native boxStyle or vector framing rules — never manual vector+text pill hacks.]`

### A.4 Hard Anti-Slop Ban List (Tailored to This Aesthetic)
1. **NO Uncalibrated Background Freestyling:** NEVER use `[list banned stageMoods/colors]` or stray outside the calibrated Surface Mode(s) in A.2.
2. **NO Style-Breaking Clichés:** NEVER use `[list 3–4 visual clichés specific to this genre, e.g., empty blurry glass squares, neon purple #7C5CFF, plastic 3D toys]`.
3. **NO Blurry Typography:** NEVER set `camera.dof > 0`, `postFx.bloom > 0`, `shutterBlur: true`, or blur-heavy entrances on crisp reading copy.
4. **NO Static Slides:** Every beat `>= 2.0s` MUST run real Act 2 mid-beat choreography (Part C).
5. **NO Motion Salad or Pitch-Deck Spam:** NEVER use `[list banned entrances/widgets like dropBounce, popSpring, elasticPop, BarGrowth, CountdownTimer, cardChrome: "solid", legacy delaySec]`.
6. **NO Consecutive Center Totem Poles:** Never stack 3+ elements centered at `x: 50` on back-to-back beats.

---

## PART B — DIRECTOR (TIMING SOVEREIGNTY, SHOT PROGRESSION & AUDIO)

### B.1 Timing Sovereignty & Relative Pacing Ratios (NEVER Hardcode Film Length)
- **User Controls Runtime & Beat Count:** Never impose a fixed total duration or fixed beat count. Derive beat count from the user's natural script/idea breaks and size each beat's `durationSec` to its spoken narration (`≈ words / 2.5 + natural pause`, clamped within M2M's schema `1–30s`) or to the user's requested runtime.
- **Relative Pacing Ratios** (relative to the project's natural average beat duration **`T`**):
  - *Punctuation / Impact Beat:* `~[0.50–0.65] × T` (few layers, bold focal hit).
  - *Standard Beat:* `~1.0 × T`.
  - *Mechanism / Visual Proof Beat:* `~[1.25–1.45] × T` (room for mid-beat visual transformation).
- Default `audio.voiceAutoSyncEnabled: true` on narrated films unless the user explicitly asks for hard duration caps.

### B.2 Cross-Beat Persistence (`morphId`) & Audio Direction
- **Persistent Visual Threads:** Carry at least `2–3` shared `morphId` anchors across consecutive cuts (e.g., `[morph-frame]`, `[morph-hero-line]`, `[morph-chip]`) using `transitionOut: "[magicMoveMorph | softScaleThrough | baselineMaskWipe | verticalEditorialPush]"`.
- **Matched Audio Profile:**
  - `soundPack`: `"[warmTactile | cleanGlass | editorialAnalog | silent]"`
  - `musicBed`: `"[warmPulse | minimalPluck | editorialDrone | lofiChord | pianoChord | analogGroove | acousticMarimba | electricChill | none]"`
  - `bpm`: `[97 | 110 | 120 | 128]` · `musicVolume`: `[0.24–0.34]` · `beatTransitionStyle`: `"[none | subtleDip | riserSwell]"`
  - `ttsVoice`: `"[nova | onyx | sage | alloy | ... ]"` · `voiceStyle`: `"[natural | cinematic | energetic | calm | documentary]"`
  - **Audio-Visual Sync:** `[Specify which hero property responds to audioReactive (bass/transient) or materialGraph (beat/bar).]`

---

## PART C — TECHNIQUE (CHOREOGRAPHY MATH & SHOT RECIPE CARDS)

### C.1 Rate-Function & Normalized 3-Act Windows (Scales to ANY Beat Duration `D`)
- **Primary Arrival Curve (`easingBezier`):** `[x1, y1, x2, y2]` *(e.g., `[0.16, 1, 0.3, 1]` crisp settle — max 2 allowed entrances film-wide: `[entrance-1]` and `[entrance-2]`.)*
- **Mid-Beat Glide Curve (`motionKeyframes.bezier`):** `[0.45, 0, 0.55, 1]` *(Manim `smooth` S-curve).*
- **`LaggedStart` Wave Math:** Related layers stagger by `step = entranceDurationSec * [0.18–0.25]`.
- **Normalized Beat Windows:**
  - *Act 1 Arrival (`0% -> 18%` of `D`):* Staggered entrance + `parentFollow.lagSec` (`[0.14–0.24]`).
  - *Act 2 Living Choreography (`18% -> 86%` of `D`):* At least 2 active channels (`motionKeyframes`, `pathMorph`, `states`, `motionModifiers`, `camera2dPath`, `audioReactive`, `materialGraph`).
  - *Act 3 Handoff (`86% -> 100%` of `D`):* Transient `outSec` exit + `morphId` continuity handoff.

### C.2 Shot Recipe Cards (4–5 Modular Blueprints — Never Repeat Consecutively)
- **RECIPE 1 — `[Shot Name, e.g., Asymmetric Establishing Sweep]`:** `[Backdrop]` + `[Hero visual primitive]` + `[Camera path]` + `[Act 2 mid-beat motion]` + `[transitionOut]`.
- **RECIPE 2 — `[Shot Name, e.g., Macro Material / Mechanism Proof]`:** `[Backdrop]` + `[Hero visual primitive]` + `[Camera path]` + `[Act 2 mid-beat motion]` + `[transitionOut]`.
- **RECIPE 3 — `[Shot Name, e.g., Manim LaggedStart Cascade]`:** `[Backdrop]` + `[Hero visual primitive]` + `[Camera path]` + `[Act 2 mid-beat motion]` + `[transitionOut]`.
- **RECIPE 4 — `[Shot Name, e.g., Split Comparison / Equilibrium]`:** `[Backdrop]` + `[Hero visual primitive]` + `[Camera path]` + `[Act 2 mid-beat motion]` + `[transitionOut]`.
- **RECIPE 5 — `[Shot Name, e.g., Pull-Back Horizon Resolution]`:** `[Backdrop]` + `[Hero visual primitive]` + `[Camera path]` + `[Act 2 mid-beat motion]` + `[transitionOut]`.

---

## PART D — MANDATORY 2-PHASE EXECUTION GATE

1. **PHASE 1 — Director's Storyboard & Shot Recipe Table (STOP BEFORE JSON):**
   Present a concise table listing for each beat: Beat ID, User-Derived Duration, Active Surface Mode (`Mode 1` or `Mode 2`), Shot Recipe Card (1–5), Structured Backdrop, Distilled On-Screen Copy + `states` Pivot, Exact Spoken `voiceoverLine`, Act 2 Mid-Beat Motion Plan, and `morphId` Thread. Wait for human approval before emitting JSON (unless the user explicitly asks to skip straight to JSON).
2. **PHASE 2 — Compile to Valid M2M `v0.09.88` JSON:**
   Return **one raw JSON object** strictly compliant with `llms-full.txt`, passing every rule and ban above.

---

## PART E — GOLDEN BEAT EXAMPLES (ILLUSTRATIVE TIMING & ASPECT RATIO — ALWAYS ADAPT TO USER'S REQUEST)

*Note: Replace all `[PLACEHOLDER]` values below with real valid M2M `v0.09.88` JSON demonstrating 2 consecutive beats with shared `morphId` continuity and active Act 2 mid-beat motion. Keep `durationSec`, keyframe `timeSec`, and `aspectRatio` explicitly illustrative so downstream AIs always scale to the user's real script and format.*

    {
      "title": "[SKILL_NAME] — Reference Pair",
      "templateId": "blank",
      "renderMode": "[2dMinimal | hybridCinema]",
      "format": { "aspectRatio": "4:5", "resolutionTier": "1080p", "fps": 30 },
      "background": {
        "family": "[grid | materialStock | shader | threeWorld]",
        "preset": "[EXACT_PRESET_ENUM]",
        "stageMood": "[EXACT_STAGE_MOOD_ENUM]",
        "lightingRig": "[softboxCyclorama | macroKeyLight | neonEdge | flatCatalog]",
        "textZoneClearMask": true,
        "postFx": { "vignette": 0, "grain": 0.03, "bloom": 0, "ssao": 0.15 }
      },
      "typography": { "archetype": "[EXACT_ARCHETYPE_ENUM]", "entranceMode": "editorialMaskSlide" },
      "audio": {
        "sfxEnabled": true,
        "soundPack": "[warmTactile | cleanGlass | editorialAnalog]",
        "musicEnabled": true,
        "musicBed": "[EXACT_MUSIC_BED_ENUM]",
        "musicVolume": 0.28,
        "bpm": 110,
        "voiceoverEnabled": true,
        "ttsVoice": "nova",
        "voiceStyle": "cinematic",
        "voiceAutoSyncEnabled": true
      },
      "brandKit": {
        "id": "custom",
        "name": "[SKILL_NAME]",
        "accent": "[#HEX_ACCENT]",
        "secondary": "[#HEX_SECONDARY]",
        "inkDark": "[#HEX_DARK_INK]",
        "inkLight": "[#HEX_LIGHT_INK]",
        "paperWarm": "[#HEX_PAPER]",
        "stageDark": "[#HEX_STAGE_DARK]",
        "warningAmber": "[#HEX_AMBER]"
      },
      "beats": [
        {
          "id": "beat-1",
          "role": "hook",
          "displayName": "01 — [Recipe 1 Name]",
          "durationSec": 4.0,
          "isHero": true,
          "transitionOut": "magicMoveMorph",
          "voiceoverLine": "[Natural spoken sentence for beat 1.]",
          "camera": {
            "preset": "frontClean",
            "move": "pushIn",
            "moveAmount": 0.14,
            "dof": 0,
            "shutterBlur": false,
            "camera2dPath": [
              { "atPct": 0, "zoom": 1.0, "panXPct": -2, "panYPct": 0, "rotYDeg": -1, "easing": "easeInOut" },
              { "atPct": 0.6, "zoom": 1.08, "panXPct": 2, "panYPct": -2, "rotYDeg": 2, "easing": "easeInOut" },
              { "atPct": 1, "zoom": 1.02, "panXPct": 0, "panYPct": 0, "rotYDeg": 0, "easing": "easeOut" }
            ]
          },
          "layers": [
            {
              "id": "b1-anchor-visual",
              "kind": "vector",
              "name": "[Primary morphing visual thread]",
              "layerRole": "decoration",
              "morphId": "morph-thread-1",
              "vectorPrimitive": "path",
              "vectorViewBox": "0 0 100 100",
              "vectorPathData": "M 0 65 C 30 65, 70 65, 100 65",
              "pathMorph": { "targetPathData": "M 0 80 C 35 78, 65 40, 100 15", "progress": 0, "samplePoints": 48 },
              "vectorFill": { "kind": "none", "color": "#000000", "opacity": 0 },
              "vectorStroke": { "kind": "solid", "color": "[#HEX_ACCENT]", "opacity": 0.9 },
              "vectorStrokeWidth": 2.8,
              "vectorTrimStart": 0,
              "vectorTrimEnd": 0,
              "x": 50,
              "y": 64,
              "z": 6,
              "widthPct": 86,
              "heightScale": 0.48,
              "entrance": "none",
              "inSec": 0.1,
              "motionKeyframes": [
                { "id": "b1-tr0", "timeSec": 0.1, "channel": "vectorTrimEnd", "value": 0, "easing": "easeOut" },
                { "id": "b1-tr1", "timeSec": 0.9, "channel": "vectorTrimEnd", "value": 1, "easing": "easeOut", "bezier": [0.16, 1, 0.3, 1] },
                { "id": "b1-mp0", "timeSec": 1.0, "channel": "morphProgress", "value": 0, "easing": "easeInOut" },
                { "id": "b1-mp1", "timeSec": 3.4, "channel": "morphProgress", "value": 1, "easing": "easeInOut", "bezier": [0.45, 0, 0.55, 1] }
              ]
            },
            {
              "id": "b1-chip",
              "kind": "text",
              "name": "Chapter chip",
              "layerRole": "content",
              "morphId": "morph-chip",
              "text": "01 · [SHORT TAG]",
              "textRole": "monoLabel",
              "x": 28,
              "y": 15,
              "z": 12,
              "widthPct": 38,
              "align": "left",
              "fontSizeMu": 2.2,
              "fontWeight": 700,
              "colorTone": "accent",
              "boxStyle": { "fill": "[#HEX_CHIP_BG]", "borderColor": "[#HEX_CHIP_BORDER]", "borderWidthPx": 1, "radiusPx": 999, "paddingXMu": 1.3, "paddingYMu": 0.45, "backdropBlurPx": 12, "hugContent": true },
              "entrance": "editorialMaskSlide",
              "easingBezier": [0.16, 1, 0.3, 1],
              "entranceDurationSec": 0.6,
              "inSec": 0
            },
            {
              "id": "b1-hero",
              "kind": "text",
              "name": "Distilled hook headline",
              "layerRole": "content",
              "text": "[Two to five] / *[punchy]* words.",
              "textRole": "hero",
              "x": 46,
              "y": 30,
              "z": 14,
              "widthPct": 76,
              "align": "left",
              "fontSizeMu": 10.0,
              "fontWeight": 800,
              "colorTone": "primary",
              "entrance": "editorialMaskSlide",
              "easingBezier": [0.16, 1, 0.3, 1],
              "entranceDurationSec": 0.65,
              "inSec": 0.13,
              "outSec": 3.7,
              "exitAnimation": "slideUpOut"
            }
          ]
        },
        {
          "id": "beat-2",
          "role": "mechanism",
          "displayName": "02 — [Recipe 2 Name]",
          "durationSec": 4.8,
          "transitionOut": "softScaleThrough",
          "backgroundOverride": {
            "enabled": true,
            "stageMood": "[SECOND_APPROVED_STAGE_MOOD]",
            "family": "[SECOND_APPROVED_FAMILY]",
            "preset": "[SECOND_APPROVED_PRESET]"
          },
          "voiceoverLine": "[Natural spoken sentence for beat 2 explaining the shift.]",
          "camera": {
            "preset": "frontClean",
            "move": "panRight",
            "moveAmount": 0.12,
            "dof": 0,
            "shutterBlur": false
          },
          "layers": [
            {
              "id": "b2-anchor-visual",
              "kind": "vector",
              "name": "[Morphed continuation of beat 1 visual]",
              "layerRole": "decoration",
              "morphId": "morph-thread-1",
              "vectorPrimitive": "path",
              "vectorViewBox": "0 0 100 100",
              "vectorPathData": "M 0 60 C 35 45, 65 45, 100 30",
              "vectorFill": { "kind": "none", "color": "#000000", "opacity": 0 },
              "vectorStroke": { "kind": "solid", "color": "[#HEX_ACCENT]", "opacity": 0.9 },
              "vectorStrokeWidth": 2.6,
              "x": 50,
              "y": 64,
              "z": 6,
              "widthPct": 86,
              "heightScale": 0.44,
              "entrance": "none",
              "inSec": 0,
              "motionModifiers": [
                { "id": "b2-drift", "kind": "oscillate", "channel": "y", "amplitude": 1.6, "frequencyHz": 0.35, "phaseDeg": 0, "seed": 12 }
              ]
            },
            {
              "id": "b2-chip",
              "kind": "text",
              "name": "Morphed chapter chip",
              "layerRole": "content",
              "morphId": "morph-chip",
              "text": "02 · [NEXT TAG]",
              "textRole": "monoLabel",
              "x": 28,
              "y": 15,
              "z": 12,
              "widthPct": 38,
              "align": "left",
              "fontSizeMu": 2.2,
              "fontWeight": 700,
              "colorTone": "secondary",
              "boxStyle": { "fill": "[#HEX_CHIP_BG]", "borderColor": "[#HEX_CHIP_BORDER]", "borderWidthPx": 1, "radiusPx": 999, "paddingXMu": 1.3, "paddingYMu": 0.45, "backdropBlurPx": 12, "hugContent": true },
              "entrance": "none",
              "inSec": 0
            },
            {
              "id": "b2-title",
              "kind": "text",
              "name": "Mechanism headline with mid-beat state pivot",
              "layerRole": "content",
              "text": "[First clause] / *headline.*",
              "textRole": "title",
              "x": 46,
              "y": 29,
              "z": 14,
              "widthPct": 76,
              "align": "left",
              "fontSizeMu": 9.0,
              "fontWeight": 800,
              "colorTone": "primary",
              "entrance": "editorialMaskSlide",
              "easingBezier": [0.16, 1, 0.3, 1],
              "entranceDurationSec": 0.65,
              "inSec": 0.13,
              "states": [
                { "atSec": 2.3, "durationSec": 0.55, "easing": "easeInOut", "text": "[Second clause] / *payoff.*", "scaleMul": 0.97 }
              ]
            }
          ]
        }
      ]
    }
