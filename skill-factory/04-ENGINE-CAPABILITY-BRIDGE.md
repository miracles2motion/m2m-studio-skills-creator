# 04 — M2M Engine Capability Bridge (`v0.09.88`)

This guide translates the raw, unmodified `skill-factory/engine/llms-full.txt` (`v0.09.88`) into **creative engineering primitives** for Skill Architects, plus real render traps verified in M2M Studio.

**Source of Truth Rule:** If anything here ever conflicts with `skill-factory/engine/llms-full.txt`, **`llms-full.txt` wins**. Never invent fields or enums not listed in `llms-full.txt`.

---

## 1. Mandatory Part 0 Override Header (Active While `llms-full.txt` Is Un-Upgraded)

Because `v0.09.88` still ships Part 6 (`Pocket Launch` centered pitch deck) and opinionated Part 3 rules, EVERY generated skill MUST include this override header until `engine/UPGRADE-NOTES.md` removes the requirement:

    ## 0. CRITICAL OVERRIDE OF `llms-full.txt` (READ FIRST)

    Use `llms-full.txt` strictly for **JSON schema validity and technical gates**.
    - **OBEY** Part 2 (exact field names, hard numeric bounds, case-sensitive enums) and render hygiene (`/` inside text is ALWAYS a line break—use `·` for inline separators; `voiceoverLine` is spoken words only; safe zones `8–92%`; no invented URLs).
    - **IGNORE AND OVERRIDE** Part 6 (`Pocket Launch`), Part 3 §1 (uniform `2.8–4.5s` pacing), §3 (mechanical camera switching), §4 (motion salad), and §5 (forced widget/metric spam).
    - **FOLLOW THIS TASTE SKILL** for all visual direction, structured environments, optical/material physics, shot recipes, and continuous choreography.

---

## 2. Structured Background Palette (Never Leave Subjects on a Dead Void)

Choose backgrounds by **how they interact with foreground lighting, typography, and materials**:

| Family | High-Craft Presets (`v0.09.88`) | Best Used For |
|---|---|---|
| `threeWorld` | `architecturalSunlitBlinds`, `orbitalRings3D`, `kineticMonoliths3D`, `dotTerrainWave`, `dottedGlobe3D`, `painterlyRidgelines`, `voxelSteps` | Spatial depth, refracting glass/optics (`architecturalSunlitBlinds` gives real light bands to bend!), sculptural 3D films. |
| `grid` | `swissHairlineGrid`, `concentricArcs`, `crosshairLedger`, `dotMatrixMargin`, `isometricBlueprint`, `perspectiveHorizonGrid`, `gridPulseBeams` | Swiss editorial, mathematical/Manim proofs, precision optics, spatial reference lines behind transparent lenses. |
| `materialStock` | `warmPaperClassic`, `cottonRagWatercolor`, `japaneseWashiBacklit`, `risographPrint`, `wovenBookcloth`, `corrugatedCardboard`, `obsidianAnodized`, `brushedTitanium` | Tactile craft (cotton weave, print, editorial journalism, industrial hardware). |
| `shader` | `waterCaustics`, `flutedGlassRefraction`, `softAuroraEdge`, `silkFolds`, `auroraCurtains`, `topographicSeismic`, `volumetricGodRays`, `bayerOrderedDither`, `halftoneScreen`, `lineEngraving` | Organic fluid refraction, atmospheric glow, print halftone/dither, editorial textures. |

**Stage Mood Luminance Groups:**
- **Bright Daylight / Light Stages:** `studioCycloramaWhite`, `editorialIvory`, `alabasterGrid`, `warmPaper`, `studioCyclorama`.
- **Mid / Atmospheric Stages:** `mineralSlate`, `brandWash`.
- **Dark / Nocturnal Stages:** `studioCycloramaDark`, `obsidianInk`, `midnightNavy`, `emeraldNocturne`, `espressoVelvet`, `crimsonNoir`, `cyberViolet`.

**Lighting Rigs:** `softboxCyclorama` (even editorial studio), `macroKeyLight` (sharp specular glints on glass/metal), `neonEdge` (rim-lit dark stages), `flatCatalog` (shadowless product clarity). Add `floorReflection: true` for grounded 3D studio presence.

---

## 3. Foreground Visual Primitives (By Creative Job)

### A. 3D Sculptures, Multi-Part Vessels & Optical Shaders (`kind: "model3d"`)
- **`Group3D` (`parts3d` 1–32 + optional `partTemplates3d`):** The workhorse for real multi-material 3D objects in one shared coordinate space (e.g., colored deforming liquid cores enclosed inside an outer `fresnelGlass` capsule with `renderOrder: 12`, surrounded by `radialArray` orbiting droplets with `phaseStep`, `oscillate`, `attachToDeformedParent: true`).
- **`ShaderStage3D`:** Deterministic WebGL shader surfaces: `liquidGlass`, `liquidChrome`, `sdfMetaballs`, `flutedGlass`, `causticsField`, `volumetricAurora`, `particleRibbon`, or `custom` (`customFragmentShader <= 4000 chars` synced to `uTime, uAudio, uIntensity, uAccent, uSecondary, vUv, vNormal, vViewPos`).
- **`Primitive3D`:** `roundedCube`, `sphere`, `cylinder`, `coin`, `torus`, `capsule`, `plane`, `phone` + `faceDecals` (6 faces).
- **Parametric 3D:** `Extrude3D` (closed SVG path), `Lathe3D` (`latheProfile` spun vessels/bottles/lenses!), `Tube3D` (`tubePoints` + `tubeTaper` for 3D organic ribbons/cables), `CSG3D` (`union`/`subtract`/`intersect`). Share `frameId` across parts to preserve relative scale.
- **`VoxelSwarm3D`:** Point clouds & particle sculptures (`particleShape3d: "dot"` for crisp stippled point clouds with `depthFade`, `backfaceOpacity`, `pointFresnelBoost`, `colorGradient`, `pointSamplingMode`, `swarmSource: "earthContinents" | "Group3D" | ...`, `formationProgress` keyframeable, `particleTier: "massive"` up to 100k).
- **Materials (`material3d`):** `fresnelGlass` (rim-lit translucent glass + `transmission` + `tipFade`), `frostedGlass`, `glossyVinylToy`, `brushedMetal`, `pixarSoftClay`, `mattePaperCraft`, `foliageSSS`. Plus `surfaceRelief` (`noise`/`ribbed`/`stipple`), `surfaceGradient`, `deform3d` (`bend`, `cup`, `twist`, `windStrength`, `radialPulse`, `travelingWave`, `anchor`), and BPM-synced `materialGraph` (`emissive` + `roughness` on `half`/`beat`/`bar`).

### B. 2D Vectors, Morphing & Optical Framing (`kind: "vector"`)
- 26 primitives (`path`, `line`, `roundedRectangle`, `capsule`, `circle`, `arc`, `ring`, `spiral`, `wave`, `blob`, `superellipse`, etc.).
- **Manim-Style Vector Animation:** `pathMorph` (`targetPathData`, animated via `morphProgress` keyframes), `vectorTrimStart` / `vectorTrimEnd` (draw-on lines & curves), `vectorDashArray`, `vectorRepeaterCopies`, `vectorRoughness` (organic hand-drawn/woven wobble), `vectorFillRule` (`evenodd`), `vectorMaskMode`.

### C. Typography, Native Pills & Frameless Data (`text`, `metric`, `widget`, `media`)
- **`text`:** Inline markup `*accent*`, `~underline~`, `==highlight==`, `~~strikethrough~~`, `/` = line break. Native hug-content **`boxStyle`** (`fill`, `borderColor`, `borderWidthPx`, `radiusPx`, `paddingXMu`, `paddingYMu`, `backdropBlurPx`, `hugContent`) replaces manual vector+text pill hacks with exact Stage↔Export parity.
- **`autoLayout`:** Container `mode: row | column | stack | grid` with `sizing: "fixed" | "hug"` and child `layoutParentId`.
- **`widget`:** Always prefer **`cardChrome: "none"`** (frameless) unless depicting literal UI hardware; customize with `itemColors`, `revealStartSec`, `revealDurationSec`, `itemStaggerSec`.
- **`media`:** Named placeholder slots (`mediaKind: "placeholder"`, `placeholderLabel`, `mediaShape`) when human photography/footage belongs in the style.
- **`globalLayers`:** Document-level persistent overlays (`{{beat.index}}`, `{{beat.total}}`, `{{beat.sectionLabel}}`, `beatRange`, `placement: "aboveBeat" | "belowBeat"`).

---

## 4. Animation, Camera & Audio Channels (True Mid-Beat Motion)

- **Keyframes (`motionKeyframes`):** Channels: `x`, `y`, `scale`, `rotationDeg`, `opacity`, `widthPct`, `vectorTrimStart`, `vectorTrimEnd`, `vectorRepeaterCopies`, `vectorStrokeWidth`, `morphProgress`, `rot3dX`, `rot3dY`, `zDepth`, `formationProgress`, `blurPx`. Supports custom `bezier: [x1, y1, x2, y2]`.
- **Sub-Beat Pivots (`states`):** Up to 8 timed transformations per layer (`atSec`, `durationSec`, `easing`, `text`, `customColor`, `scaleMul`, `opacity`, `rotateDeg`).
- **Continuous Modifiers (`motionModifiers`):** `oscillate`, `pulse`, `spin`, `drift`, `bounce` on `x`, `y`, `scale`, `rotationDeg`, `opacity`.
- **Follow-Through & Path Travel:** `parentLayerId` + `parentFollow: { rotation, scale, lagSec: 0–0.6 }`; `pathMotion` (2D vector path following); `splinePath3dPoints` (3D curve travel on `Primitive3D`/`VoxelSwarm3D`/parametric 3D).
- **Camera Choreography:** `camera.camera2dPath` (2–8 stops: `atPct`, `zoom`, `panXPct`, `panYPct`, `rotYDeg`, `easing`); `camera.splinePoints` (per-beat 3D camera path); `camera3dPath` (film-wide 3D path); `focusAnchorA`/`focusAnchorB`/`focusRackSec` (rack focus—use ONLY on non-text 3D pairs or verified focal depth).
- **Audio Reactivity:** `audioReactive: { amount: 0–0.5, band: "full" | "bass" | "transient", targetChannel: "scale" | "y" | "opacity" | "rotationDeg" | "vectorStrokeWidth" }`; musical timing `durationBeats` / `delayBeats` derived from `audio.bpm` (`97` | `110` | `120` | `128`).

---

## 5. Verified Render Traps (Learned From Live M2M Renders — Never Repeat!)

1. **Quadruple Text Blur Trap:** Combining `camera.dof > 0` + `postFx.bloom > 0.1` + `shutterBlur: true` + blur entrances (`focusPull` / `wordBlurRise`) makes crisp typography look washed-out and blurry. **Default for text-bearing beats:** `camera.dof: 0`, `shutterBlur: false`, `postFx.bloom: 0` (or `<= 0.05`).
2. **Muddy Glass-Over-Shader Trap:** Placing an empty `vector roundedRectangle` with `glassmorphic: { enabled: true, blurPx: 22 }` directly over `ShaderStage3D` smears liquid detail into a flat gray/blue smudge. Keep `ShaderStage3D` and 3D glass vessels unobstructed.
3. **Dark Void Crush Trap:** `midnightNavy` or `obsidianInk` paired with `vignette > 0.12` crushes subtle shaders (`waterCaustics`, `flutedGlassRefraction`) into near-pure black. Use luminous structured grounds or high-contrast rim lighting (`lightingRig: "neonEdge"` / `"macroKeyLight"`).
4. **Slash Line-Break Trap:** `/` inside any `text` layer ALWAYS forces a newline. Write `01 · INFLECTION`, never `01 / INFLECTION`, unless you want two lines.
5. **Aspect-Ratio Coordinate Math:** Stage `x` and `y` are independent `0–100%` percentages. For true circular/radial offsets on non-square formats, scale `dy = dx * (aspectWidth / aspectHeight)` (e.g., `0.5625` on `9:16`, `0.8` on `4:5`, `1.7778` on `16:9`).
6. **Hard Schema Bounds:** `widthPct` `0.5–96`, `heightScale` `0.1–3`, `durationSec` `1–30` per beat, `x/y` `-30…130`, `vectorCornerRadius` caps at `35` in viewBox space. `splinePath3dPoints` works on `Primitive3D`, `VoxelSwarm3D`, `Extrude3D`, `Lathe3D`, `Tube3D`, `CSG3D` (not `Group3D` or `ShaderStage3D`—use `motionKeyframes` on those).
7. **Retired Legacy Features (Instant Import Rejection):** Never emit legacy 3D catalog presets, `typography.enableText3DHero: true`, 3D-widget lookalikes, or invented base64/GLB/URL assets.
