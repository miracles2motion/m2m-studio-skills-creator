# 02 — Skill Creation Workflow (Agent Playbook)

Execute these **6 steps in order** whenever the user asks: *"I need a skill for [X]..."*

---

## Step 1 — Intake & Scope Extraction
Extract these 5 parameters from the user's prompt (infer smart defaults when omitted—only ask clarifying questions if genuinely ambiguous):
1. **Aesthetic / Subject Concept:** What visual world, material, cinema genre, or design movement is requested? (e.g., *"cotton weave"*, *"liquid in glass"*, *"brutalist Swiss newspaper"*, *"1970s Japanese transit poster"*).
2. **Dimension Profile:** `2d`, `2d+3d` (default for spatial/tactile aesthetics), or `3d`. If the user specifies *"2D only"* or *"no 3D"*, lock strictly to `2d`.
3. **Background Polarity Policy (`locked` vs. `dual-mode`):** Decide whether the background *is* the aesthetic (`luminancePolicy: "locked"`, single polarity) or whether the material/medium works in both worlds (`luminancePolicy: "dual-mode"` with pre-calibrated `Daylight` + `Nocturnal` modes and an explicit `defaultLuminance`). **Authority rule:** Human chooses first → Skill `defaultLuminance` second → LLM is NEVER allowed to freestyle uncalibrated grounds.
4. **Format Scope:** Default to **Format-Adaptive** (`9:16`, `4:5`, `1:1`, `5:4`, `4:3`, `16:9` with responsive aspect-ratio math). Only lock a specific format if the user explicitly asks for a format-specific skill.
5. **User-Provided Reference Repo(s):** Did the user include a GitHub repo URL, design system link, or visual reference?
   - **If YES → Immediately run Step 2A (`REPO-INGESTION-PROTOCOL.md`) BEFORE designing the skill.**

---

## Step 2 — Reference Repository Lookup & Ingestion

### Step 2A (If User Supplied a New Repo)
Follow `skill-factory/references/REPO-INGESTION-PROTOCOL.md`:
1. Research/inspect the repository's real technical mechanics (shaders, lighting, easing physics, layout math, shot grammar, anti-patterns).
2. Permanently append the repo to `skill-factory/references/repos.json`.
3. Permanently append a concise technical distillation + M2M Studio mapping to `skill-factory/references/repo-distillation.md`.

### Step 2B (Always — Mine Existing Reference Library)
Read `skill-factory/references/repos.json` and `skill-factory/references/repo-distillation.md`, and explicitly select **at least 3 relevant reference pillars** to inform the new skill:
- **Optics / Surface / Shaders:** e.g., `bilalgursen/liquid-glass`, `MengTo/Skills`, or newly added visual repos.
- **Anti-Slop & Skill Engineering:** `Leonxlnx/taste-skill`, `sickn33/agentic-awesome-skills`.
- **Cinematography & Shot Recipes:** `lemomo-ai/lemo-opuscar`, `Vincentwei1021/video-shotcraft`.
- **Animation Math & Choreography:** `ManimCommunity/manim`.

---

## Step 3 — M2M Engine Capability Mapping
Consult `skill-factory/04-ENGINE-CAPABILITY-BRIDGE.md` and verify every single enum, property name, and numeric bound against `skill-factory/engine/llms-full.txt`:
1. Pick a **Structured Backdrop Strategy** (primary `background` + 2–3 complementary `backgroundOverride` presets so the subject always sits inside a rich, motivated environment—never a dead void).
2. Pick the **Curated Layer Toolkit** (exact `kind`, `assembly3d`, `material3d`, `shaderPreset`, `vectorPrimitive`, `boxStyle`, `typography.archetype`, `audio.soundPack` / `musicBed` allowed in this skill).
3. Verify **Render Safety** (zero text blur locks, WCAG contrast on chosen `stageMood`, exact `vectorCornerRadius` / `heightScale` / `/` line-break rules).
4. If `engine/UPGRADE-NOTES.md` marks `Override Required: YES`, include **Part 0 (Critical Override of `llms-full.txt`)** so downstream AIs ignore Part 6 (`Pocket Launch`) and Part 3 motion-salad rules.

---

## Step 4 — Author the Skill Using `03-SKILL-TEMPLATE.md`
Build the complete skill following `skill-factory/03-SKILL-TEMPLATE.md` and `skill-factory/05-CHOREOGRAPHY-AND-TIMING-LAWS.md`:
1. Set YAML/header metadata + **4 Tunable Taste Dials** (`VISUAL_DENSITY`, `MOTION_INTENSITY`, `OPTICAL_DEPTH`, `COMPOSITION_VARIANCE`).
2. Author **PART A (STYLE):** Visual lineage, structured ground rules, exact `brandKit` (60/30/10), curated M2M subset, and a razor-sharp **Anti-Slop Ban List** tailored specifically to this aesthetic's worst clichés.
3. Author **PART B (DIRECTOR):** Audio/BPM sync, shot-size progression, **Relative Pacing Ratios (ZERO fixed durations or fixed beat counts!)**, and `morphId` persistence threads.
4. Author **PART C (TECHNIQUE):** Rate-function curves (`easingBezier` + mid-beat `bezier`), `LaggedStart` stagger math, `parentFollow.lagSec` inertia, and **4–5 modular Shot Recipe Cards** tailored to this aesthetic.
5. Author **PART D (2-PHASE EXECUTION GATE):** Forces downstream film-authoring AIs to present a concise Storyboard & Shot Recipe Table before compiling JSON.
6. Author **PART E (GOLDEN BEAT EXAMPLES):** Write **2 consecutive, valid M2M JSON beats** showing:
   - Real mid-beat choreography (`motionKeyframes`, `pathMorph`, `states`, `motionModifiers`, `camera2dPath`, `audioReactive`, etc.).
   - Cross-beat `morphId` continuity (`beat-1` → `beat-2`).
   - Clear note that the beat durations in the Golden Example are **illustrative only** and must always adapt to the user's actual script/runtime.

---

## Step 5 — Mandatory Pre-Delivery QA Gate
Run every single check in `skill-factory/06-SKILL-QA-CHECKLIST.md`. Pay special attention to:
- **Zero Timing Locks:** Confirm no fixed total runtime (e.g., `"45–60s"`), no fixed beat count (e.g., `"8–10 beats"`), and no rigid second caps appear anywhere in the rules.
- **Zero Invented Schema Fields:** Cross-check every JSON key and enum in Part E against `skill-factory/engine/llms-full.txt`.
- **Zero Text Blur Traps:** Confirm `dof: 0`, `bloom: 0` (or `<= 0.05`), `shutterBlur: false` on text-bearing beats.
- **Zero Markdown Fence Breaks:** Use 4-space indentation for JSON blocks inside `SKILL.md` so the entire skill can always be copied cleanly in a single unbroken code box.

---

## Step 6 — Save, Register & Deliver
1. Write `skill-factory/skills/<skill-id>/manifest.json`.
2. Write `skill-factory/skills/<skill-id>/SKILL.md`.
3. Register the new skill inside `skill-factory/skills/index.json`.
4. Confirm to the user which reference repos informed the skill (including any newly ingested repo) and provide the skill ready to use.
