# Reference Repository Distillation (M2M Studio Translation Guide)

This document distills the concrete visual, optical, architectural, and animation mechanics from every repository in `repos.json` into reusable patterns for M2M Studio skills. When a user provides a new repo URL, append its distillation section at the bottom via `REPO-INGESTION-PROTOCOL.md`.

---

## 1. `bilalgursen/liquid-glass` — Optical Refraction & Physical Lenses
- **Source:** `https://github.com/bilalgursen/liquid-glass`
- **What makes it look genuinely real (not glassmorphism slop):**
  1. **Snell's Law Refraction (IOR ~1.45–1.52):** Glass bends what lies *behind* it rather than smearing it into gray mud.
  2. **Edge Chromatic Dispersion & Grazing Fresnel Rims:** Edges catch crisp specular glints and subtle prismatic shifts while the interior remains optically transparent and legible.
  3. **Structured Background Dependency:** A refracting lens over a flat void looks invisible or muddy. Put **high-contrast structured light or line geometry** behind glass (`architecturalSunlitBlinds`, `concentricArcs`, `swissHairlineGrid`, `waterCaustics`, `orbitalRings3D`).
  4. **Spring Settling Physics:** Weighted, fluid deceleration with zero bouncy cartoon overshoot.
- **M2M Studio Translation:**
  - Never stack empty `glassmorphic` rounded rectangles (`blurPx: 22`) in front of `ShaderStage3D` or hero headlines.
  - Build real **Liquid-in-Glass 3D Vessels** with `Group3D`: oscillating colored fluid lobes (`glossyVinylToy` + `deform3d`) encapsulated inside a larger `fresnelGlass` shell (`transmission: 0.92`, `tipFade: 0.16`, higher `renderOrder`) + `radialArray` micro-droplets.
  - Lock text sharpness (`camera.dof: 0`, `postFx.bloom: 0`, `shutterBlur: false`) and reserve `boxStyle` (`backdropBlurPx: 14`) strictly for compact metadata chips.

---

## 2. `lemomo-ai/lemo-opuscar` — 3-Layer Programmatic Film Direction
- **Source:** `https://github.com/lemomo-ai/lemo-opuscar`
- **What makes its films cohesive across ~100 distinct styles:**
  1. **Clean Separation of Craft:** Splits `STYLE` (surface, palette, typography, audio texture), `DIRECTOR` (narrative arc, shot progression, camera motivation, emotional pacing), and `TECHNIQUE` (concrete rendering primitives).
  2. **Storyboard Approval Gate:** Never dumps a full film blind; forces a visual shot-by-shot treatment checkpoint first.
  3. **Complete Sensory Worlds:** Every style dictates both visual texture AND sonic identity (voice tone, music bed, Foley pack).
- **M2M Studio Translation:**
  - Every `SKILL.md` uses **PART A (STYLE)**, **PART B (DIRECTOR)**, **PART C (TECHNIQUE)**, **PART D (2-Phase Storyboard Gate)**, and **PART E (Golden Beats)**.
  - Always bind visual craft to matched M2M `audio` settings (`soundPack`, `musicBed`, `voiceStyle`, `beatTransitionStyle`).

---

## 3. `Vincentwei1021/video-shotcraft` — Shot Recipe Cards & Beat-Synced 2.5D Camera
- **Source:** `https://github.com/Vincentwei1021/video-shotcraft`
- **What makes its edits feel agency-grade:**
  1. **Named Shot Recipe Cards:** Instead of asking an LLM to improvise layout + motion from thin air, give it 4–5 pre-engineered shot cards (framing, camera trajectory, motion hierarchy, pitfalls, transition out).
  2. **Layered 2.5D Camera Paths:** Multi-stop pans, zooms, and subtle perspective rotations across a beat turn static frames into dimensional cinematography.
  3. **Beat-Synced Rhythm:** Micro-pulses, cuts, and lighting accents ride the musical tempo (`bpm`) and transients.
- **M2M Studio Translation:**
  - Include **4–5 reusable Shot Recipe Cards** in Part C of every skill and instruct the film-authoring AI never to repeat the same shot card twice in a row.
  - Drive 2.5D camera choreography via `camera.camera2dPath` (2–4 stops: `atPct`, `zoom`, `panXPct`, `panYPct`, `rotYDeg`) or `camera.splinePoints` in 3D.
  - Wire `audio.bpm` into `audioReactive` (`transient` / `bass`) and `materialGraph` (`beat` / `bar` emissive & roughness pulses) without locking total film runtime.

---

## 4. `ManimCommunity/manim` — Mathematical Choreography & Persistent Transforms
- **Source:** `https://github.com/ManimCommunity/manim`
- **What makes Manim animations hypnotic and crystal-clear:**
  1. **`Transform` / `ReplacementTransform` Continuity:** Visual objects evolve into the next state instead of vanishing on every cut.
  2. **`LaggedStart` (`lag_ratio`):** Multi-part groups enter on mathematically equal time intervals (`step = duration * lag_ratio`, typically `0.18–0.25`) so they read as one fluid wave.
  3. **`rate_functions` Discipline:** Distinct curves for distinct physics—crisp `ease_out_cubic` for arrivals, smooth S-curve (`smooth`) for continuous mid-beat transforms.
  4. **Visual Proof Over Text Walls:** Animate geometry, curves, vectors, and phase alignment to *demonstrate* the concept while keeping text concise.
- **M2M Studio Translation:**
  - Persist 2–3 visual threads across beats via `morphId` + `transitionOut: "magicMoveMorph"` / `"softScaleThrough"`.
  - Use `pathMorph` (`morphProgress` keyframes), `vectorTrimEnd` draw-ons, `states` timed pivots, and `parentFollow.lagSec` inertia so beats transform continuously across `18% → 86%` of their duration.
  - Pair crisp arrival `easingBezier: [0.16, 1, 0.3, 1]` with smooth mid-beat keyframe `bezier: [0.45, 0, 0.55, 1]`.

---

## 5. `Leonxlnx/taste-skill` — Anti-Slop Rigor & Tunable Taste Dials
- **Source:** `https://github.com/Leonxlnx/taste-skill`
- **What defeats statistical-mean AI slop:**
  1. **Explicit Slop Bans by Name:** Banning specific recurring LLM habits (purple gradients, centered 3-card rows, bloated boxes, empty dead grounds) cuts off autopilot immediately.
  2. **Quantified Taste Dials (1–10):** Numeric dials calibrate density, motion energy, and compositional daring far better than fuzzy adjectives.
  3. **Contextual Restraint:** Heavy shaders and 3D only appear where the aesthetic earns them; print/editorial worlds stay razor-clean.
- **M2M Studio Translation:**
  - Declare 4 explicit 1–10 Taste Dials in every skill (`VISUAL_DENSITY`, `MOTION_INTENSITY`, `OPTICAL_DEPTH`, `COMPOSITION_VARIANCE`).
  - Write explicit `FORBIDDEN` lists naming exact banned M2M enums, widgets, chrome modes, and layout tropes.

---

## 6. `MengTo/Skills` — Design Engineering, Shaders & Atmospheric Depth
- **Source:** `https://github.com/MengTo/Skills`
- **What elevates visuals from "UI mockup" to cinema craft:**
  1. **Procedural WebGL/Three.js & Particle Craft:** Uses real 3D surfaces, shaders, depth-faded particles, and deliberate lighting rigs rather than flat CSS rectangles.
  2. **Visual-First Verification:** Treats rendered frames—not just valid code—as the final bar of truth.
- **M2M Studio Translation:**
  - Leverage `ShaderStage3D`, `Group3D`, `Lathe3D`/`Tube3D`, `VoxelSwarm3D` (`particleShape3d: "dot"` + `depthFade` + `pointFresnelBoost`), `lightingRig`, `floorReflection`, and `surfaceRelief`.
  - Respect verified render calibration rules (`04-ENGINE-CAPABILITY-BRIDGE.md` §5) so effects look crisp in both live Stage and MP4 Export.

---

## 7. `sickn33/agentic-awesome-skills` — Portable Skill Packaging & Discovery
- **Source:** `https://github.com/sickn33/agentic-awesome-skills`
- **What makes skills reusable anywhere:**
  1. **Standardized Portable Layout:** Clean `SKILL.md` + machine-readable index/manifests that work identically across Claude Code, Codex, Cursor, Gemini, and ChatGPT.
  2. **Pre-Flight Preview & Validation:** Validate stack constraints and preview execution plans before emitting final artifacts.
- **M2M Studio Translation:**
  - Store every skill under `skill-factory/skills/<skill-id>/{manifest.json, SKILL.md}` and register it in `skill-factory/skills/index.json`.
  - Validate every skill against `06-SKILL-QA-CHECKLIST.md` before delivery.

---

## User-Added Reference Repositories (Appended Automatically)
*(Agents append newly ingested user-provided repositories below this line following `REPO-INGESTION-PROTOCOL.md`.)*
