# 05 — Choreography, Timing Sovereignty & Anti-Slop Laws

Every Taste Skill created in this workspace MUST obey **Law 0 (Timing & Format Sovereignty)** and the **8 Universal M2M Anti-Slop Laws**.

---

## LAW 0 — TIMING & FORMAT SOVEREIGNTY (NON-NEGOTIABLE)

**A Taste Skill controls HOW a film looks and moves—NEVER how long the user's film is.**

### Explicitly FORBIDDEN in Every Skill
- NEVER write fixed total runtime targets (e.g., ~~"total film 45–60s"~~, ~~"keep it under 30s"~~).
- NEVER write fixed beat-count locks (e.g., ~~"split into 8–10 beats"~~, ~~"use 6 beats"~~).
- NEVER impose rigid second buckets that fight narration length (e.g., ~~"impact beats must be 2.2–2.8s"~~).
- NEVER lock a single aspect ratio unless the user explicitly requested a single-format skill.

### What Skills MUST Define Instead: Relative Pacing & Normalized Windows
1. **User-Driven Runtime & Beat Count:**
   - **Narrated script:** Beat count follows the natural thought/sentence breaks of the user's script. Each beat's `durationSec` derives from spoken cadence (`≈ wordCount / 2.5 + natural pause`, clamped within M2M's schema `1–30s`), with `audio.voiceAutoSyncEnabled: true` by default so no spoken word is ever clipped (switch to `false` only when the user specifies an exact hard runtime cap).
   - **Music-only or explicit runtime request:** Divide the user's requested duration cleanly across their ideas (or musical bars via `durationBeats` + `audio.bpm`).
2. **Relative Pacing Ratios (Rhythm Without Caps):**
   Express rhythm as multipliers of the project's natural average beat duration **`T`**:
   - **Punctuation / Impact Beat:** `~0.55 × T` (fast thesis cut, minimal layers).
   - **Standard Beat:** `~1.0 × T`.
   - **Proof / Mechanism Beat:** `~1.35 × T` (space for visual transformation to unfold).
   *(Whether the user is making a 10-second bumper where `T = 2.0s` or a 2-minute essay where `T = 6.5s`, the rhythm ratio still breathes like cinema!)*
3. **Normalized 3-Act Beat Windows (Percentage of Beat Duration `D`):**
   Author choreography proportionally across each beat's actual `durationSec` (`D`):
   - **Act 1 — Staggered Arrival (`0% → 18%` of `D`):** Primary anchor lands first, supporting layers follow on a `LaggedStart` cadence, children trail with `parentFollow.lagSec`.
   - **Act 2 — Living Mid-Beat Choreography (`18% → 86%` of `D`):** Keyframes, `pathMorph`, `states` pivots, `motionModifiers`, `camera2dPath`, and `audioReactive` unfold smoothly across the hold—never freezing dead after `0.8s`.
   - **Act 3 — Motivated Handoff (`86% → 100%` of `D`):** Transient callouts clear via `outSec` + `exitAnimation` while persistent `morphId` elements hand off cleanly into the next beat.
4. **Golden Beat Example Disclaimer:**
   Every skill's Part E Golden Examples MUST explicitly state that the numeric `durationSec` and `timeSec` values inside the sample JSON are **illustrative only**—downstream AIs must scale timestamps proportionally to each beat's real `durationSec`.

---

## LAW 0B — BACKGROUND POLARITY & SURFACE AUTHORITY (NON-NEGOTIABLE)

**The LLM is NEVER allowed to freestyle backgrounds.** A skill either locks its surface polarity (`locked`) or ships pre-calibrated Light and Dark modes (`dual-mode`):

1. **Priority Chain (Human → Skill Default → Bounded LLM):**
   - **Human Choice First:** If the human explicitly selects `daylight` or `dark` (in prompt, Marketplace toggle, or Phase 1 Storyboard), the LLM loads that exact pre-calibrated Surface Mode from the skill.
   - **Skill Default Second:** If the human does not specify, the LLM MUST obey the skill's declared `defaultLuminance` (never drifting to black backgrounds out of habit).
   - **LLM Bounded Only:** The LLM may ONLY use background presets, `stageMood`, `lightingRig`, and `brandKit` palettes explicitly calibrated inside the active skill.
2. **No Crushed Dark Voids:** Whenever a skill supports a `Nocturnal / Dark` mode, it MUST pair dark stages (`studioCycloramaDark` or `obsidianInk`) with structured geometry/caustics (`orbitalRings3D`, `swissHairlineGrid`, `waterCaustics`, `concentricArcs`), rim lighting (`lightingRig: "neonEdge"` or `"macroKeyLight"`), and **`vignette: 0`** so shaders and 3D glass edges stay luminous instead of disappearing into black.

---

## Mathematical Choreography Principles (Distilled From Manim + Shotcraft)

1. **`ReplacementTransform` Persistence (`morphId` + `pathMorph` + `states`):**
   Great motion films don't destroy the stage on every cut. Carry at least **2–3 named `morphId` threads** across consecutive beats so a rule, vessel, frame, or curve physically transforms into the next idea.
2. **`LaggedStart` Wave Ratios (`lag_ratio`):**
   When 3+ related elements enter together, never assign random delays (`0.05, 0.35, 0.72`). Compute equal intervals using `step = entranceDurationSec * lag_ratio` (typically `lag_ratio = 0.18–0.25`, e.g., `0.00, 0.13, 0.26, 0.39`) so the group enters as one cohesive physical wave.
3. **Dual Rate-Function Grammar (`bezier` Physics):**
   Pair **one** primary arrival curve (`easingBezier`, e.g., `[0.16, 1, 0.3, 1]` crisp architectural settle) with **one** smooth mid-beat glide curve (`bezier: [0.45, 0, 0.55, 1]`, equivalent to Manim's `smooth` S-curve) for continuous `motionKeyframes`.
4. **Visual Proof Over Text Walls:**
   Never dump a full spoken paragraph onto the screen. Distill on-screen typography to sharp **2–7 word editorial phrases** and let geometry, morphing paths, 3D vessels, or live data visually *demonstrate* what the narrator says.
5. **Shot Recipe Cards (Modular Cinematography):**
   Every skill defines **4–5 reusable Shot Recipe Cards** (each specifying Structured Backdrop + Hero Primitive + Camera Path + Mid-Beat Motion + Transition) so the film-authoring AI directs varied shots without inventing broken layouts from scratch.

---

## The 8 Universal M2M Anti-Slop Laws

Embed the relevant subset of these 8 laws into every generated skill:

1. **Law 1 — Anti-Totem-Pole Law:** Never stack 3+ elements centered at `x: 50` on consecutive beats. Alternate asymmetric left-anchored layouts, 35/65 splits, edge bleeds, and open single-hero frames.
2. **Law 2 — One Motion Signature Law (Kill Motion Salad):** Pick ONE primary `easingBezier` and MAX TWO entrance modes per skill. Never mix cartoon bounces (`dropBounce`, `elasticPop`) with restrained editorial entrances (`editorialMaskSlide`).
3. **Law 3 — Persistence Law (`morphId`):** Carry visual anchor threads across beat transitions via `morphId` + `magicMoveMorph` / `softScaleThrough` so cuts feel directed rather than like a slideshow.
4. **Law 4 — Relative Rhythm Contrast Law:** Never stamp identical beat durations across an entire film; contrast punchy short beats against spacious proof beats using Relative Pacing Ratios (without ever limiting total user duration).
5. **Law 5 — Frameless & Unobstructed Law:** Default widgets to `cardChrome: "none"`, use native `boxStyle` only for concise chips/badges, and NEVER place empty blurry `glassmorphic` squares over `ShaderStage3D` or typography.
6. **Law 6 — Negative Space & Scale Contrast Law:** Preserve `>=35–45%` open stage breathing room per beat. Drive hierarchy via dramatic scale contrast (e.g., `9–13mu` hero paired with `2.0–2.4mu` `monoLabel`), never medium-sized text everywhere.
7. **Law 7 — Anti-Static-Slide Law:** Every beat long enough to hold (`>= 2.0s`) MUST author active Act 2 mid-beat motion (`motionKeyframes`, `pathMorph`, `states`, `motionModifiers`, `camera2dPath`, `splinePath3dPoints`, `deform3d`, `audioReactive`, or `materialGraph`).
8. **Law 8 — Structured Environment & Zero-Blur Legibility Law:** Match materials and lighting to a structured background (so glass/3D actually reads) and lock `camera.dof: 0`, `shutterBlur: false`, `postFx.bloom: 0` (or `<= 0.05`) on all text-bearing beats.
