# 01 — What Is an M2M Studio Taste Skill?

## 1. Core Definition: Capability vs. Taste
An LLM fed only an engine manual (`llms-full.txt`) knows **capability** (what JSON validates), not **taste** (what looks and moves like cinema). Without opinionated constraints, LLMs regress to the statistical average of their training data: centered totem-pole slides, muddy glass boxes, dark neon voids, uniform 3.5-second cuts, and bouncy "motion salad."

A **Taste Skill** is a portable, executable **Art Direction & Choreography Contract** (`SKILL.md` + `manifest.json`) that pairs with `llms-full.txt`. It narrows the infinite blank canvas of M2M Studio into one unmistakable visual, optical, compositional, and kinetic world—while leaving the **story, script, runtime, and aspect ratio** completely in the user's hands.

---

## 2. The 3-Layer Film Direction Architecture
Synthesized from `lemomo-ai/lemo-opuscar`, `Leonxlnx/taste-skill`, `Vincentwei1021/video-shotcraft`, and `ManimCommunity/manim`, every M2M Taste Skill is structured into three interlocking layers:

### Layer 1 — `STYLE` (Surface, Optics, Palette & Hard Bans)
Defines *what the world is made of* and *what is forbidden*:
- **Aesthetic Lineage:** Concrete real-world visual anchors (architectural lighting, printmaking, hand-blown borosilicate glass, oscilloscope telemetry, 16mm film stocks)—**never vague adjectives** like *"clean, sleek, modern, vibrant"*.
- **Structured Ground Strategy:** What lives *behind* the subject (sunlit blinds, architectural hairlines, concentric arcs, backlit paper, water caustics) so materials, lighting, and contrast actually work.
- **Color Ratio (60 / 30 / 10):** Exact `brandKit` hex tokens with verified foreground/background contrast.
- **Curated Engine Subset:** Explicitly names the 20% of M2M Studio features that belong in this aesthetic—and bans the other 80% so the model doesn't mash random toys together.
- **Anti-Slop Ban List:** Explicit negative constraints targeting the exact cliché traps of this medium.

### Layer 2 — `DIRECTOR` (Camera Grammar, Shot Progression & Relative Rhythm)
Defines *how the film feels and breathes*:
- **Shot-Size Progression:** How shots alternate between Establishing Wide, Asymmetric Split, Macro Focal Proof, Equilibrium Two-Shot, and Pull-Back Resolution.
- **Persistence Law:** Which `morphId` visual threads carry continuously across beat transitions so the film feels *directed*, never like disconnected slides.
- **Relative Pacing Grammar (NEVER Fixed Durations):** Expresses rhythm as proportional ratios relative to the user's own script/runtime (see `05-CHOREOGRAPHY-AND-TIMING-LAWS.md`).
- **Audio & Beat Integration:** `soundPack`, `musicBed`, `bpm`, `audioReactive`, and `materialGraph` musical synchronization.

### Layer 3 — `TECHNIQUE` (Shot Recipe Cards, Motion Math & Golden Beats)
Defines *how every frame is engineered in M2M Studio JSON*:
- **4–5 Named Shot Recipe Cards:** Modular, reusable beat blueprints (background + focal primitive + camera path + mid-beat animation recipe + transition handoff) that the film-authoring AI selects and sequences without inventing camera/motion from scratch.
- **Rate-Function & Choreography Math:** Exact `easingBezier` curves, `LaggedStart` stagger ratios, `parentFollow.lagSec` inertia, `pathMorph`, `states`, and `motionKeyframes` normalized to beat progress.
- **Golden Beat Examples:** 2 consecutive, sparse, 100% schema-valid M2M JSON beats demonstrating the skill's exact visual and kinetic DNA (the few-shot anchor that overpowers generic defaults).

---

## 3. Tunable Taste Dials (1–10 Calibration Scale)
Adapted from `Leonxlnx/taste-skill`, every Skill declares 4 explicit numeric calibration dials in its header so both humans and agents immediately grasp its intensity profile:

| Dial | Scale `1 → 10` | Meaning in M2M Studio |
|---|---|---|
| `VISUAL_DENSITY` | `1` (vast negative space, 2–3 layers) → `10` (dense data/editorial telemetry, 7–10 layers) | Controls max layer budget and open stage breathing room (`>=35%` even at high density). |
| `MOTION_INTENSITY` | `1` (contemplative drift, slow camera) → `10` (high-velocity cuts, `audioReactive` transients, aggressive `camera2dPath`) | Controls keyframe velocity, stagger tightness, and camera amplitude. |
| `OPTICAL_DEPTH` | `1` (pure flat 2D graphic plane) → `10` (multi-part `Group3D`, `ShaderStage3D`, parallax Z-depth, `floorReflection`, `ssao`) | Controls 3D depth layering and refractive/lighting complexity. |
| `COMPOSITION_VARIANCE` | `1` (disciplined Swiss grid locks) → `10` (bold diagonal bleeds, dynamic split shifts, expressive focal swaps) | Controls how dramatically spatial geometry shifts from beat to beat. |

---

## 4. Dimension Profiles (`2d` vs. `2d+3d` vs. `3d`)
**2D and 3D are rendering mediums, not separate tastes.**
Every Skill declares which Dimension Profiles it supports in `manifest.json`:
- **`2d` (Strict 2D Only):** Uses 2D backgrounds (`grid`, `materialStock`, `shader`), vectors, `pathMorph`, `boxStyle`, `camera2dPath`, and `particleBurst`. Injects a **Hard 2D Lock** forbidding `model3d`, `ShaderStage3D`, `VoxelSwarm3D`, `threeWorld`, `splatBackground`, `postFx.ssao`, and `camera3dPath`.
- **`2d+3d` (Hybrid Cinema — default for optical/spatial skills):** Combines crisp 2D editorial typography/vectors with `Group3D`, `Primitive3D`, `Lathe3D`, `Tube3D`, `ShaderStage3D`, `VoxelSwarm3D`, and `threeWorld` backdrops.
- **`3d` (3D Hero Cinema):** Centers full 3D worlds, `camera.splinePoints` / `camera3dPath`, and sculptural assemblies with minimal typographic framing.

---

## 5. Background Polarity & Surface Authority (`locked` vs. `dual-mode`)
A Skill exists to be **followed**, not improvised around—so **the LLM is NEVER allowed to freestyle uncalibrated backgrounds**. Every skill declares a strict `luminancePolicy`:

- **`locked` (Intrinsic-Ground Skills):** Used when the background *is* the aesthetic identity (e.g., *Obsidian Cinema 3D*, *Warm Cotton Paper*, *Risograph Newsprint*). The skill locks one single polarity (`supportedLuminance: ["daylight"]` or `["dark"]`). Selecting the skill *is* selecting that ground.
- **`dual-mode` (Medium/Optical Skills):** Used when the aesthetic is a material or optical medium that works authentically in both light and dark worlds (e.g., *Liquid in Glass*, *Swiss Editorial*). Instead of letting the LLM guess, the skill ships **two pre-calibrated, contrast-verified Surface Modes** (`Daylight Mode` and `Nocturnal Mode`), each with its own exact structured background presets, `stageMood`, `lightingRig`, `postFx`, and `brandKit` hex tokens, plus a declared **`defaultLuminance`**.

**Strict Authority Chain (Who Decides Light vs. Dark):**
1. **Human First:** If the human explicitly asks for `daylight` or `dark` (via prompt, Marketplace toggle, or Phase 1 Storyboard feedback), the LLM activates that exact pre-calibrated mode from the skill.
2. **Skill Default Second:** If the human does not specify a polarity, the LLM MUST use the skill's `defaultLuminance`—never its own statistical habit of defaulting to black.
3. **LLM Strictly Bounded:** The LLM may ONLY use Surface Modes authored inside the skill. It may never invent a third palette, crush dark shaders with heavy vignettes, or swap a `locked` skill's polarity without explicit human approval in Phase 1.

---

## 6. What a Skill MUST NEVER Do
- **NEVER lock total film runtime, fixed beat counts, or rigid second caps** (timing belongs to the user's content!).
- **NEVER lock a single aspect ratio** unless the user explicitly asks for a single-format skill (e.g., *"9:16-only Reels skill"*); otherwise support all 6 M2M formats adaptively.
- **NEVER allow the LLM to freestyle uncalibrated backgrounds** outside the skill's declared Surface Mode(s).
- **NEVER invent fields or enum values** outside `skill-factory/engine/llms-full.txt`.
- **NEVER ship entrance-only static examples**—Golden Beats MUST show real mid-beat animation.
- **NEVER stack blur onto reading typography** (`camera.dof > 0`, `postFx.bloom > 0.08`, `shutterBlur: true` over text).
