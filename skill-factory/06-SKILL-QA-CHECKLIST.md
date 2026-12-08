# 06 — Pre-Delivery Skill QA Checklist

Before saving or presenting any generated Taste Skill, run EVERY gate below. A single `FAIL` blocks delivery until fixed.

---

## Gate 1 — Timing & User-Freedom Audit (CRITICAL)
- [ ] **Zero Fixed Film Duration:** Skill contains NO hardcoded total runtime target (no `"30–60s"`, no `"45–60s"`).
- [ ] **Zero Fixed Beat Count:** Skill contains NO hardcoded beat count requirement (no `"8–10 beats"`, no `"6 beats"`).
- [ ] **Zero Rigid Second Caps:** Pacing is expressed via **Relative Pacing Ratios** (`0.55×`, `1.0×`, `1.35×` of user's average beat length) and **Normalized Beat Windows** (`0–18%`, `18–86%`, `86–100%`).
- [ ] **Format Adaptivity:** Supports all 6 M2M aspect ratios via aspect-ratio coordinate math (unless the user explicitly asked for a single-format skill).
- [ ] **Illustrative Golden Timing Disclaimer:** Part E clearly notes that sample `durationSec`/`timeSec` values are illustrative and must scale to the user's actual script/runtime.

## Gate 2 — Schema & Engine Truth Audit (`engine/llms-full.txt`)
- [ ] **Unmodified Manual Respected:** Zero invented JSON keys, zero invented `background.preset`, `stageMood`, `material3d`, `shaderPreset`, `entrance`, `easing`, or `transitionOut` enum values.
- [ ] **Part 0 Override Present:** Included verbatim whenever `engine/UPGRADE-NOTES.md` marks `Override Required: YES`.
- [ ] **Numeric Ranges Valid:** `widthPct` `0.5–96`, `heightScale` `0.1–3`, `durationSec` `1–30`, `vectorCornerRadius <= 35` for `roundedRectangle`, `inSec`/`outSec` used instead of legacy `delaySec`.
- [ ] **Valid 3D Constraints:** `splinePath3dPoints` used only on `Primitive3D`/`VoxelSwarm3D`/parametric 3D (not `Group3D`/`ShaderStage3D`); zero retired legacy 3D presets or `enableText3DHero: true`; zero fabricated image/GLB/audio URLs.

## Gate 3 — Visual, Polarity & Render Calibration Audit
- [ ] **Zero Text Blur:** `camera.dof: 0`, `shutterBlur: false`, `postFx.bloom: 0` (or `<= 0.05`) on all text-bearing beats; no blur entrances on sharp editorial typography.
- [ ] **Background Polarity Law Enforced:** Declares `luminancePolicy` (`locked` or `dual-mode`), `supportedLuminance`, and `defaultLuminance`; explicitly enforces **Human first → Skill Default second → LLM never freestyles uncalibrated grounds**.
- [ ] **Structured Backdrop Per Mode:** Every supported Surface Mode has pre-calibrated structured backdrops (never a dead black or flat white void), matched `lightingRig`, and verified high-contrast `brandKit` (dark modes keep `vignette: 0` so shaders stay visible).
- [ ] **No Slash Trap:** Single-line text uses `·` or `—` instead of `/` (reserving `/` strictly for intentional line breaks).
- [ ] **No Muddy Glass/Card Slop:** Zero empty decorative `glassmorphic` rectangles placed over `ShaderStage3D` or hero headlines.

## Gate 4 — Choreography & Reference Craft Audit
- [ ] **Reference Repos Applied:** Incorporates concrete mechanics from `references/repo-distillation.md` (plus any new user-supplied repo ingested into `references/repos.json` + `references/repo-distillation.md`).
- [ ] **Taste Dials Declared:** All 4 dials (`VISUAL_DENSITY`, `MOTION_INTENSITY`, `OPTICAL_DEPTH`, `COMPOSITION_VARIANCE`) explicitly set.
- [ ] **4–5 Shot Recipe Cards Included:** Modular, non-repetitive shot blueprints tailored to this style.
- [ ] **Real Act 2 Motion in Golden Beats:** Both Golden Beats demonstrate real mid-beat animation (`motionKeyframes`, `pathMorph`, `states`, `motionModifiers`, `camera2dPath`, `audioReactive`, `materialGraph`) + shared `morphId` cross-beat continuity.
- [ ] **Dimension Lock Verified:** If `2D Only`, contains explicit Hard 2D Ban and zero 3D layers in Part E.

## Gate 5 — Packaging & Copy-Box Safety
- [ ] **Zero Inner Triple Backticks:** All JSON blocks inside `SKILL.md` use 4-space indentation so the skill never breaks inside a chat copy box.
- [ ] **Registered in Workspace:** Saved to `skill-factory/skills/<skill-id>/{manifest.json, SKILL.md}` and listed in `skill-factory/skills/index.json`.
