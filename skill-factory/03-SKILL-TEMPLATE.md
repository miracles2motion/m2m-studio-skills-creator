# 03 — Canonical M2M Taste Skill Template

Use this exact structure when authoring `skill-factory/skills/<skill-id>/SKILL.md` and `manifest.json`.
**Formatting Rule:** Never use triple backticks inside `SKILL.md` (indent JSON/code blocks by 4 spaces instead) so the entire skill can always be wrapped in a single unbroken copy box.

---

## Companion `manifest.json` Schema

    {
      "id": "<kebab-case-skill-id>",
      "name": "<Human-Readable Skill Name>",
      "version": "1.0.0",
      "engineMinVersion": "v0.09.88",
      "category": "<Optics & Glass | Editorial & Print | Tactile & Material | Cinema 3D | Data Journalism | Kinetic Motion>",
      "supportedDimensions": ["2d", "2d+3d"],
      "defaultDimension": "2d+3d",
      "formatScope": "adaptive",
      "luminancePolicy": "<locked | dual-mode>",
      "supportedLuminance": ["daylight", "dark"],
      "defaultLuminance": "<daylight | dark>",
      "tasteDials": {
        "visualDensity": 5,
        "motionIntensity": 6,
        "opticalDepth": 8,
        "compositionVariance": 7
      },
      "inspiredByRepos": [
        "bilalgursen/liquid-glass",
        "ManimCommunity/manim",
        "Vincentwei1021/video-shotcraft"
      ],
      "summary": "<1-sentence concrete description of surface, lighting, and motion — zero vague adjectives.>"
    }

---

## Canonical `SKILL.md` Blueprint

    # M2M Studio Taste Skill — <Skill Name> (<Dimension Profile>)

    - **Skill ID:** `<skill-id>`
    - **Target Engine:** M2M Studio `v0.09.88` (strictly obey Part 2 JSON schema & exact enums in `llms-full.txt`)
    - **Dimension Profile:** `<2D Only | 2D + 3D Hybrid | 3D Cinema>` (`renderMode: "<valid enum>"`)
    - **Format Support:** Adaptive (`9:16`, `4:5`, `1:1`, `5:4`, `4:3`, `16:9` — scale radial/paired `dy = dx * (aspectWidth / aspectHeight)`; keep reading copy inside `x: 10–90`, `y: 10–90`).
    - **Background Polarity:** `<Locked (Daylight / Dark)>` OR `<Dual-Mode (Daylight Default | Nocturnal on Human Request)>` — LLM NEVER freestyles uncalibrated grounds.
    - **Timing Policy:** Unrestricted — total duration, beat count, and beat lengths ALWAYS derive from the user's script, narration, or explicit runtime request.
    - **Taste Dials (1–10):** `VISUAL_DENSITY: <N>` · `MOTION_INTENSITY: <N>` · `OPTICAL_DEPTH: <N>` · `COMPOSITION_VARIANCE: <N>`

    ---

    ## 0. CRITICAL OVERRIDE OF `llms-full.txt` (REQUIRED FOR v0.09.88)

    *(Include verbatim from `04-ENGINE-CAPABILITY-BRIDGE.md` while `engine/UPGRADE-NOTES.md` marks `Override Required: YES`.)*

    ---

    ## PART A — STYLE (VISUAL LINEAGE, SURFACE MODES & HARD BANS)

    ### A.1 Aesthetic Lineage & Physical World
    - Concrete real-world visual references (print stocks, lighting setups, optical physics, film photography).
    - **Render Sharpness & Optical Locks:** Explicit `postFx`, `camera.dof`, and `shutterBlur` limits protecting text legibility.

    ### A.2 Surface Polarity Authority & Pre-Calibrated Background Modes (60 / 30 / 10)
    - **Polarity Resolution Rule:** Human choice first (`daylight` or `dark` if supported) → Skill `defaultLuminance` second → LLM is strictly FORBIDDEN from freestyling backgrounds or mixing tokens outside the authored mode(s) below.
    - **If `luminancePolicy: "locked"`:** Define the single locked structured ground (`background` + 2–3 `backgroundOverride` presets), `lightingRig`, and exact `brandKit` JSON block.
    - **If `luminancePolicy: "dual-mode"`:** Define BOTH pre-calibrated modes completely:
      - *Mode 1 — Daylight Mode (exact `stageMood`, structured `background`/`backgroundOverride` presets, `lightingRig`, `postFx`, and `brandKit` JSON).*
      - *Mode 2 — Nocturnal Mode (exact non-crushed dark `stageMood`, structured `background`/`backgroundOverride` presets, rim `lightingRig`, `vignette: 0`, and high-contrast light-ink `brandKit` JSON).*

    ### A.3 Curated Engine Subset (Allowed Primitives)
    - Exact allowed `background` families/presets, `lightingRig`, `typography.archetype`, layer `kind`s, `assembly3d` modes, `material3d` / `shaderPreset` / `vectorPrimitive` / `boxStyle` configurations.
    - *(If `2D Only`: include the Hard 2D Dimension Lock banning all 3D fields.)*

    ### A.4 Hard Anti-Slop Ban List
    - 6–8 concrete, aesthetic-specific `FORBIDDEN` rules eliminating this style's worst AI clichés.

    ---

    ## PART B — DIRECTOR (PACING RATIOS, SHOT PROGRESSION & AUDIO)

    ### B.1 Timing Sovereignty & Relative Pacing Ratios
    - Explicitly state that film length, beat count, and beat durations ALWAYS follow the user's script / narration / requested runtime (never impose fixed seconds or beat caps).
    - Define **Relative Pacing Ratios** relative to the project's natural average beat duration `T`:
      - *Impact / Punctuation Beat:* `~0.55 × T` (clamped inside M2M schema bounds `1–30s`).
      - *Standard Narrative Beat:* `~1.0 × T`.
      - *Mechanism / Visual Proof Beat:* `~1.35 × T`.
    - For narrated films: size each beat naturally to its spoken sentence (`≈ words / 2.5 + breathing room`) and set `audio.voiceAutoSyncEnabled: true` unless the user explicitly demands hard duration caps.

    ### B.2 Shot-Size Progression & Cross-Beat Persistence
    - Define how layouts alternate across shots (Wide → Asymmetric Split → Macro Proof → Equilibrium → Pull-Back).
    - Define 2–3 persistent `morphId` visual threads carried across cuts via `transitionOut`.

    ### B.3 Audio & Beat-Grid Integration
    - Exact `audio` configuration (`soundPack`, `musicBed`, `bpm`, `voiceStyle`, `beatTransitionStyle`) + where `audioReactive` and `materialGraph` tie visuals to rhythm.

    ---

    ## PART C — TECHNIQUE (MOTION MATH & SHOT RECIPE CARDS)

    ### C.1 Rate-Function & Choreography Laws
    - Exact **1 primary `easingBezier`** (entrances & pivots) + **1 fluid mid-beat `bezier`** (keyframes).
    - **Normalized 3-Act Beat Windows (Scales to ANY Beat Duration `D`):**
      - *Act 1 Arrival (`0% → 18%` of `D`):* `LaggedStart` wave stagger (`lag_ratio = 0.20`) + `parentFollow.lagSec`.
      - *Act 2 Living Choreography (`18% → 86%` of `D`):* At least 2 active timeline channels (`motionKeyframes`, `pathMorph`, `states`, `motionModifiers`, `camera2dPath`, `audioReactive`, `materialGraph`).
      - *Act 3 Motivated Handoff (`86% → 100%` of `D`):* Early transient `outSec` exits + `morphId` handoff.

    ### C.2 Shot Recipe Cards (4–5 Reusable Beat Blueprints)
    - **RECIPE 1 — `<Name>`:** Backdrop + Focal Hero + Camera Rig + Mid-Beat Motion + Transition.
    - **RECIPE 2 — `<Name>`:** ...
    - **RECIPE 3 — `<Name>`:** ...
    - **RECIPE 4 — `<Name>`:** ...
    - **RECIPE 5 — `<Name>`:** ...

    ---

    ## PART D — MANDATORY 2-PHASE EXECUTION GATE

    - **PHASE 1 — Director's Storyboard & Shot Recipe Table (STOP BEFORE JSON):**
      Table showing Beat ID, Derived Duration (from user's script/request), Shot Recipe Card, Structured Backdrop, Distilled On-Screen Copy + `states` Pivot, Exact Spoken `voiceoverLine`, Act 2 Mid-Beat Motion Plan, and `morphId` Thread. Wait for user approval before JSON (unless user asks to skip straight to JSON).
    - **PHASE 2 — Compile to Valid M2M MotionDoc JSON:**
      Emit one raw JSON object strictly compliant with `llms-full.txt`.

    ---

    ## PART E — GOLDEN BEAT EXAMPLES (ILLUSTRATIVE TIMING — ADAPT TO USER'S SCRIPT)

    - Explicitly note: *"The beat durations and aspect ratio below are illustrative demonstrations of structure and choreography only—always scale durations, beat count, and aspect ratio to the user's actual request."*
    - Provide **2 consecutive, sparse, 100% schema-valid M2M JSON beats** proving the skill's structured background, hero craft, cross-beat `morphId`, and active Act 2 choreography.
