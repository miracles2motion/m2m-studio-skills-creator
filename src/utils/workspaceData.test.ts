import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  auditSkillTimingFreedom,
  buildAgentSkillPrompt,
  type RepoRegistry,
  type SkillManifest,
} from './workspaceData';

const ROOT = path.resolve(process.cwd());

test('all core skill-factory files exist and are non-empty', () => {
  const requiredPaths = [
    'AGENTS.md',
    'skill-factory/README.md',
    'skill-factory/01-WHAT-IS-A-SKILL.md',
    'skill-factory/02-SKILL-CREATION-WORKFLOW.md',
    'skill-factory/03-SKILL-TEMPLATE.md',
    'skill-factory/04-ENGINE-CAPABILITY-BRIDGE.md',
    'skill-factory/05-CHOREOGRAPHY-AND-TIMING-LAWS.md',
    'skill-factory/06-SKILL-QA-CHECKLIST.md',
    'skill-factory/engine/llms-full.txt',
    'skill-factory/engine/UPGRADE-NOTES.md',
    'skill-factory/references/repos.json',
    'skill-factory/references/repo-distillation.md',
    'skill-factory/references/REPO-INGESTION-PROTOCOL.md',
    'skill-factory/skills/index.json',
    'skill-factory/skills/liquid-in-glass-optics/manifest.json',
    'skill-factory/skills/liquid-in-glass-optics/SKILL.md',
    'skill-factory/skills/_sample-skill-template/SKILL.md',
  ];

  for (const rel of requiredPaths) {
    const full = path.join(ROOT, rel);
    assert.equal(fs.existsSync(full), true, `Missing required file: ${rel}`);
    assert.ok(fs.statSync(full).size > 100, `File unexpectedly small: ${rel}`);
  }

  const sampleMd = fs.readFileSync(
    path.join(ROOT, 'skill-factory/skills/_sample-skill-template/SKILL.md'),
    'utf-8'
  );
  const sampleAudit = auditSkillTimingFreedom(sampleMd);
  assert.equal(sampleAudit.passed, true, `Sample skill audit failed: ${sampleAudit.issues.join('; ')}`);
  assert.match(sampleMd, /\[SKILL_NAME\]/);
});

test('repos.json contains all 7 seeded GitHub repositories with M2M translations', () => {
  const raw = fs.readFileSync(path.join(ROOT, 'skill-factory/references/repos.json'), 'utf-8');
  const parsed = JSON.parse(raw) as RepoRegistry;
  assert.equal(parsed.repos.length, 7);

  const expectedRepos = [
    'bilalgursen/liquid-glass',
    'sickn33/agentic-awesome-skills',
    'MengTo/Skills',
    'Leonxlnx/taste-skill',
    'lemomo-ai/lemo-opuscar',
    'ManimCommunity/manim',
    'Vincentwei1021/video-shotcraft',
  ];

  for (const name of expectedRepos) {
    const entry = parsed.repos.find((r) => r.name === name);
    assert.ok(entry, `Missing repo in registry: ${name}`);
    assert.ok(entry.m2mTranslations.length >= 2, `Missing M2M translations for ${name}`);
  }
});

test('engine/llms-full.txt matches the unmodified source manual byte-for-byte', () => {
  const original = fs.readFileSync(
    path.join(ROOT, 'public/assets/aistudio/llms-full__13__0e7cf4c9.txt'),
    'utf-8'
  );
  const engineCopy = fs.readFileSync(
    path.join(ROOT, 'skill-factory/engine/llms-full.txt'),
    'utf-8'
  );
  assert.equal(engineCopy, original);
});

test('liquid-in-glass-optics reference skill passes timing-freedom, polarity, and copy-box audit', () => {
  const skillMd = fs.readFileSync(
    path.join(ROOT, 'skill-factory/skills/liquid-in-glass-optics/SKILL.md'),
    'utf-8'
  );
  const manifest = JSON.parse(
    fs.readFileSync(
      path.join(ROOT, 'skill-factory/skills/liquid-in-glass-optics/manifest.json'),
      'utf-8'
    )
  ) as SkillManifest;

  const audit = auditSkillTimingFreedom(skillMd);
  assert.equal(audit.passed, true, `Audit issues: ${audit.issues.join('; ')}`);
  assert.equal(manifest.engineMinVersion, 'v0.09.88');
  assert.equal(manifest.formatScope, 'adaptive');
  assert.equal(manifest.luminancePolicy, 'dual-mode');
  assert.deepEqual(manifest.supportedLuminance, ['daylight', 'dark']);
  assert.equal(manifest.defaultLuminance, 'daylight');
  assert.match(skillMd, /Mode 1 — Daylight Optical/);
  assert.match(skillMd, /Mode 2 — Nocturnal Optical/);
});

test('buildAgentSkillPrompt includes repo ingestion, Law 0, and Law 0B polarity policy', () => {
  const prompt = buildAgentSkillPrompt({
    concept: 'cotton weave woven textile UI',
    dimension: '2d',
    luminance: 'locked-daylight',
    repoUrl: 'https://github.com/example/woven-ui',
    extraNotes: 'Warm linen and indigo threads',
  });

  assert.match(prompt, /cotton weave woven textile UI/);
  assert.match(prompt, /2D Only/);
  assert.match(prompt, /Locked Daylight/);
  assert.match(prompt, /REPO-INGESTION-PROTOCOL\.md/);
  assert.match(prompt, /https:\/\/github\.com\/example\/woven-ui/);
  assert.match(prompt, /NEVER hardcode total duration/);
});
