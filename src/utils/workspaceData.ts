export interface RepoEntry {
  id: string;
  name: string;
  url: string;
  addedDate: string;
  source: 'seed' | 'user-added';
  domains: string[];
  corePrinciples: string[];
  m2mTranslations: string[];
}

export interface RepoRegistry {
  schemaVersion: string;
  description: string;
  repos: RepoEntry[];
}

export interface SkillIndexEntry {
  id: string;
  name: string;
  version: string;
  category: string;
  supportedDimensions: string[];
  defaultDimension: string;
  formatScope: string;
  luminancePolicy: 'locked' | 'dual-mode';
  supportedLuminance: ('daylight' | 'dark')[];
  defaultLuminance: 'daylight' | 'dark';
  manifestPath: string;
  skillPath: string;
}

export interface SkillManifest {
  id: string;
  name: string;
  version: string;
  engineMinVersion: string;
  category: string;
  supportedDimensions: string[];
  defaultDimension: string;
  formatScope: string;
  luminancePolicy: 'locked' | 'dual-mode';
  supportedLuminance: ('daylight' | 'dark')[];
  defaultLuminance: 'daylight' | 'dark';
  tasteDials: {
    visualDensity: number;
    motionIntensity: number;
    opticalDepth: number;
    compositionVariance: number;
  };
  inspiredByRepos: string[];
  summary: string;
}

export interface WorkspaceFileItem {
  id: string;
  path: string;
  label: string;
  group: 'Bootstrap' | 'Core Guides' | 'References' | 'Engine (Read-Only)' | 'Skills';
  summary: string;
  content: string;
}

export type DimensionChoice = '2d' | '2d+3d' | '3d';
export type PolarityChoice = 'dual-daylight-default' | 'dual-dark-default' | 'locked-daylight' | 'locked-dark';

export interface SkillPromptInput {
  concept: string;
  dimension: DimensionChoice;
  luminance: PolarityChoice;
  repoUrl: string;
  extraNotes: string;
}

export function buildAgentSkillPrompt(input: SkillPromptInput): string {
  const concept = input.concept.trim() || 'tactile cotton weave editorial motion';
  const dimLabel =
    input.dimension === '2d'
      ? '2D Only (strict 2D lock, zero 3D layers)'
      : input.dimension === '3d'
        ? '3D Cinema'
        : '2D + 3D Hybrid';

  const polarityLabel =
    input.luminance === 'locked-daylight'
      ? 'Locked Daylight (single calibrated light ground; LLM cannot switch to dark)'
      : input.luminance === 'locked-dark'
        ? 'Locked Nocturnal (single calibrated structured dark ground, vignette: 0)'
        : input.luminance === 'dual-dark-default'
          ? 'Dual-Mode (pre-calibrated Nocturnal default + Daylight on human request; LLM never freestyles)'
          : 'Dual-Mode (pre-calibrated Daylight default + Nocturnal on human request; LLM never freestyles)';

  const lines: string[] = [
    `I need a new M2M Studio Taste Skill for: ${concept}.`,
    '',
    `Follow AGENTS.md and the full workflow in skill-factory/02-SKILL-CREATION-WORKFLOW.md:`,
    `- Dimension profile: ${dimLabel}`,
    `- Background polarity (Law 0B): ${polarityLabel}`,
    `- Engine manual: strictly obey skill-factory/engine/llms-full.txt as read-only truth (do not modify it)`,
    `- Timing policy (Law 0): NEVER hardcode total duration, fixed beat counts, or rigid second caps`,
  ];

  const repo = input.repoUrl.trim();
  if (repo) {
    lines.push(
      `- New reference repo to ingest first: ${repo} (run skill-factory/references/REPO-INGESTION-PROTOCOL.md to add it to repos.json and repo-distillation.md, then tailor its techniques into this skill)`
    );
  } else {
    lines.push(
      `- Consult skill-factory/references/repos.json and repo-distillation.md and draw from the most relevant reference repos`
    );
  }

  const notes = input.extraNotes.trim();
  if (notes) {
    lines.push(`- Additional direction: ${notes}`);
  }

  lines.push(
    '',
    `Validate against skill-factory/06-SKILL-QA-CHECKLIST.md, save to skill-factory/skills/<skill-id>/, register in skill-factory/skills/index.json, and give me the final SKILL.md in a single unbroken copy box.`
  );

  return lines.join('\n');
}

export function auditSkillTimingFreedom(skillMarkdown: string): {
  passed: boolean;
  issues: string[];
} {
  const issues: string[] = [];
  if (/```/.test(skillMarkdown)) {
    issues.push('Contains inner triple backticks that can break chat copy boxes.');
  }
  if (/total film\s*[≈~:]?\s*\d+\s*[–-]\s*\d+\s*s/i.test(skillMarkdown)) {
    issues.push('Contains a hardcoded total film duration range.');
  }
  if (/split.*into\s+\*{0,2}\d+\s*[–-]\s*\d+\s+(?:tight|sculpted)?\s*beats/i.test(skillMarkdown)) {
    issues.push('Contains a hardcoded beat count lock.');
  }
  return { passed: issues.length === 0, issues };
}

export function formatBytes(text: string): string {
  const bytes = new TextEncoder().encode(text).length;
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}
