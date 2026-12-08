# Reference Repository Ingestion Protocol

Whenever a user provides **one or more new GitHub repository URLs** (or design/animation technical references) while requesting a skill—for example:
> *"I need a skill for brutalist kinetic posters—study `https://github.com/owner/repo` and add it to the references."*

You MUST execute this 5-step ingestion protocol **before** authoring the new skill:

---

## Step 1 — Inspect the Repository
Use web search, repository browsing, or any user-pasted code/docs from the repo to extract **concrete engineering mechanics** (never invent or guess what's inside a repo you didn't inspect!):
1. **Surface & Visual Physics:** Materials, shaders, refraction, textures, grain, color ratios, lighting, typography hierarchy, background structure.
2. **Motion & Timing Math:** Spring/easing curves, stagger rules, transforms, camera choreography, beat-sync or scroll/time mapping.
3. **Layout & Anti-Patterns:** Framing geometry, negative space rules, and what clichés the repo explicitly rejects.
4. **Skill/Architecture Patterns:** Any prompt-gating, recipe cards, dials, or QA checks worth adopting.

---

## Step 2 — Check for Duplicates in `repos.json`
Open `skill-factory/references/repos.json` and check if the URL or `owner/repo` already exists:
- If it **does not exist**, prepare a new entry with a unique kebab-case `id` (`<owner>-<repo>`), `source: "user-added"`, and today's `addedDate`.
- If it **already exists**, merge any newly discovered `corePrinciples` or `m2mTranslations` without deleting existing learnings.

---

## Step 3 — Permanently Append to `skill-factory/references/repos.json`
Add the new object to the `repos` array following this exact schema:

    {
      "id": "<owner>-<repo>",
      "name": "<owner>/<repo>",
      "url": "https://github.com/<owner>/<repo>",
      "addedDate": "YYYY-MM-DD",
      "source": "user-added",
      "domains": ["<domain-1>", "<domain-2>", "<domain-3>"],
      "corePrinciples": [
        "<Concrete technical/visual/motion principle #1 extracted from repo>",
        "<Concrete principle #2>",
        "<Concrete principle #3>"
      ],
      "m2mTranslations": [
        "<How principle #1 maps to exact M2M Studio v0.09.88 fields/enums from engine/llms-full.txt>",
        "<How principle #2 maps to exact M2M Studio fields/enums>"
      ]
    }

*Strict Rule:* Every M2M field or enum cited in `m2mTranslations` MUST exist verbatim in `skill-factory/engine/llms-full.txt`.

---

## Step 4 — Permanently Append to `skill-factory/references/repo-distillation.md`
Under `## User-Added Reference Repositories`, append a numbered distillation section matching the exact format of sections 1–7:
- Repo name & URL
- What makes it work technically (3–5 concrete bullets)
- Exact M2M Studio translation (valid `llms-full.txt` primitives, backgrounds, motion channels, bans)

---

## Step 5 — Apply to the New Skill & Cross-Reference
1. List `<owner>/<repo>` inside the new skill's `manifest.json` under `"inspiredByRepos"`.
2. Weave its concrete mechanics directly into the new skill's **PART A (STYLE)**, **PART B (DIRECTOR)**, **PART C (TECHNIQUE — Shot Recipe Cards)**, and **PART E (Golden Beat Examples)**—while obeying **Law 0 (Timing & Format Sovereignty)** so the repo never introduces fixed runtime or beat-count limits!
