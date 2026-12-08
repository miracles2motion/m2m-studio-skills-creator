# Engine Manual Upgrade Notes (`llms-full.txt`)

## Current Active Manual
- **File:** `skill-factory/engine/llms-full.txt`
- **Guide Version:** `v0.09.88`
- **Status:** Unmodified original manual (contains legacy Part 3 taste rules and Part 6 `Pocket Launch` sample).
- **Override Required in Generated Skills:** **YES** — Every skill generated against `v0.09.88` MUST include **Part 0 (Critical Override Header)** neutralizing Part 6 (`Pocket Launch`) and Part 3 §1/§3/§4/§5 while keeping Part 2 JSON schema strictly intact.

---

## Strict Rule for AI Agents
- **NEVER manually edit, refactor, or "upgrade" `skill-factory/engine/llms-full.txt`.**
- **NEVER invent JSON fields, shader presets, background presets, layer kinds, or enum values that do not exist in `skill-factory/engine/llms-full.txt`.**
- Treat `skill-factory/engine/llms-full.txt` as the **read-only schema contract** for whatever engine version is currently installed.

---

## When the User Pastes a Newer `llms-full.txt`
When the user says *"I upgraded `llms-full.txt`"*:
1. Overwrite `skill-factory/engine/llms-full.txt` verbatim with the user's new file.
2. Check the new `Guide version:` header and diff what changed:
   - New or removed layer kinds, `assembly3d` modes, `shaderPreset` values, `background.preset` / `stageMood` enums, `camera` controls, or `motionKeyframes` channels.
   - Whether Part 6 (`Pocket Launch`) and subjective Part 3 rules have been removed from the manual (if removed, update `04-ENGINE-CAPABILITY-BRIDGE.md` so Part 0 Override Header can be simplified or retired).
3. Update `skill-factory/04-ENGINE-CAPABILITY-BRIDGE.md` and this `UPGRADE-NOTES.md` file to reflect the new version.
4. Keep existing skills in `skill-factory/skills/` stamped with their `engineMinVersion` so older skills can be cleanly audited against the upgraded spec.
