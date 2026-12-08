# M2M Studio Skill Factory

A portable, agent-ready workspace for creating high-craft **M2M Studio Taste Skills** on demand.

Upload or open this workspace with any AI coding or chat agent (Claude Code, Codex, Cursor, Gemini, ChatGPT, Windsurf, AI Studio) and simply prompt:

> *"I need a skill for [style / aesthetic / medium]..."*  
> *"I need a 2D-only skill for Japanese risograph print..."*  
> *"I need a skill for brutalist kinetic typography — study https://github.com/owner/repo too."*

---

## Workspace Map

```text
/
├── AGENTS.md                                   # Universal bootstrapper read first by any AI agent
└── skill-factory/
    ├── README.md                               # This guide
    ├── 01-WHAT-IS-A-SKILL.md                   # Philosophy, 3-layer split, Taste Dials, Dimension Profiles
    ├── 02-SKILL-CREATION-WORKFLOW.md           # 6-step agent playbook for generating any new skill
    ├── 03-SKILL-TEMPLATE.md                    # Canonical blueprint for every generated SKILL.md
    ├── 04-ENGINE-CAPABILITY-BRIDGE.md          # Current M2M v0.09.88 capability map, render traps & overrides
    ├── 05-CHOREOGRAPHY-AND-TIMING-LAWS.md      # Timing Sovereignty Law, Relative Pacing, Manim math & Anti-Slop Laws
    ├── 06-SKILL-QA-CHECKLIST.md                # Pre-delivery validation gate
    ├── engine/
    │   ├── llms-full.txt                       # UNMODIFIED current M2M Studio manual (single source of schema truth)
    │   └── UPGRADE-NOTES.md                    # How to upgrade cleanly when a new llms-full.txt ships
    ├── references/
    │   ├── repos.json                          # Living registry of seed + user-added GitHub repos
    │   ├── repo-distillation.md                # Extracted techniques from every repo mapped to M2M JSON
    │   └── REPO-INGESTION-PROTOCOL.md          # Mandatory workflow when a user supplies a new repo URL
    └── skills/
        ├── index.json                          # Catalog of skills created in this workspace
        └── liquid-in-glass-optics/             # Reference skill built by this factory (zero timing locks)
            ├── manifest.json
            └── SKILL.md
```

---

## How the Living Reference System Works

This workspace ships pre-seeded with distilled patterns from **7 reference repositories** covering optical refraction shaders, agent skill architecture, anti-slop discipline, cinematic shotcraft, programmatic film direction, Three.js/shader craft, and mathematical animation choreography.

Whenever you give an agent a **new GitHub repo URL** alongside a skill request, the agent:
1. Inspects what makes that repo visually or kinetically exceptional.
2. Appends it permanently to `skill-factory/references/repos.json`.
3. Appends its M2M Studio translation to `skill-factory/references/repo-distillation.md`.
4. Applies those techniques to your new skill—and every future skill can draw on it too.

---

## Upgrading M2M Studio's `llms-full.txt` Later

Do **not** manually edit `skill-factory/engine/llms-full.txt`. When you upgrade M2M Studio:
1. Replace `skill-factory/engine/llms-full.txt` with your new manual file.
2. Tell the agent: *"I upgraded `engine/llms-full.txt`. Sync `04-ENGINE-CAPABILITY-BRIDGE.md` and `engine/UPGRADE-NOTES.md` to the new version."*
