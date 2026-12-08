import { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  FolderTree,
  GitBranch,
  Layers,
  Sparkles,
  Terminal,
} from 'lucide-react';

import agentsMd from '../AGENTS.md?raw';
import readmeMd from '../skill-factory/README.md?raw';
import whatIsSkillMd from '../skill-factory/01-WHAT-IS-A-SKILL.md?raw';
import creationWorkflowMd from '../skill-factory/02-SKILL-CREATION-WORKFLOW.md?raw';
import skillTemplateMd from '../skill-factory/03-SKILL-TEMPLATE.md?raw';
import engineBridgeMd from '../skill-factory/04-ENGINE-CAPABILITY-BRIDGE.md?raw';
import timingLawsMd from '../skill-factory/05-CHOREOGRAPHY-AND-TIMING-LAWS.md?raw';
import qaChecklistMd from '../skill-factory/06-SKILL-QA-CHECKLIST.md?raw';
import engineUpgradeMd from '../skill-factory/engine/UPGRADE-NOTES.md?raw';
import llmsFullTxt from '../skill-factory/engine/llms-full.txt?raw';
import reposJsonRaw from '../skill-factory/references/repos.json?raw';
import repoDistillationMd from '../skill-factory/references/repo-distillation.md?raw';
import repoIngestionMd from '../skill-factory/references/REPO-INGESTION-PROTOCOL.md?raw';
import skillsIndexRaw from '../skill-factory/skills/index.json?raw';
import liquidManifestRaw from '../skill-factory/skills/liquid-in-glass-optics/manifest.json?raw';
import liquidSkillMd from '../skill-factory/skills/liquid-in-glass-optics/SKILL.md?raw';
import sampleSkillMd from '../skill-factory/skills/_sample-skill-template/SKILL.md?raw';

import {
  buildAgentSkillPrompt,
  formatBytes,
  type DimensionChoice,
  type PolarityChoice,
  type RepoRegistry,
  type SkillManifest,
  type WorkspaceFileItem,
} from './utils/workspaceData';

type TabId = 'files' | 'repos' | 'skills' | 'prompt';

const WORKSPACE_FILES: WorkspaceFileItem[] = [
  {
    id: 'agents',
    path: 'AGENTS.md',
    label: 'AGENTS.md',
    group: 'Bootstrap',
    summary: 'Universal entry-point instructions read first by any AI agent.',
    content: agentsMd,
  },
  {
    id: 'readme',
    path: 'skill-factory/README.md',
    label: 'README.md',
    group: 'Bootstrap',
    summary: 'Workspace map, usage guide, and engine upgrade flow.',
    content: readmeMd,
  },
  {
    id: '01',
    path: 'skill-factory/01-WHAT-IS-A-SKILL.md',
    label: '01-WHAT-IS-A-SKILL.md',
    group: 'Core Guides',
    summary: '3-layer film architecture, Taste Dials, and Dimension Profiles.',
    content: whatIsSkillMd,
  },
  {
    id: '02',
    path: 'skill-factory/02-SKILL-CREATION-WORKFLOW.md',
    label: '02-SKILL-CREATION-WORKFLOW.md',
    group: 'Core Guides',
    summary: '6-step playbook from user prompt to QA-checked SKILL.md.',
    content: creationWorkflowMd,
  },
  {
    id: '03',
    path: 'skill-factory/03-SKILL-TEMPLATE.md',
    label: '03-SKILL-TEMPLATE.md',
    group: 'Core Guides',
    summary: 'Canonical SKILL.md and manifest.json blueprint.',
    content: skillTemplateMd,
  },
  {
    id: '04',
    path: 'skill-factory/04-ENGINE-CAPABILITY-BRIDGE.md',
    label: '04-ENGINE-CAPABILITY-BRIDGE.md',
    group: 'Core Guides',
    summary: 'M2M v0.09.88 capability map, render traps, and Part 0 override.',
    content: engineBridgeMd,
  },
  {
    id: '05',
    path: 'skill-factory/05-CHOREOGRAPHY-AND-TIMING-LAWS.md',
    label: '05-CHOREOGRAPHY-AND-TIMING-LAWS.md',
    group: 'Core Guides',
    summary: 'Law 0 Timing Sovereignty, Relative Pacing, Manim math, 8 Anti-Slop Laws.',
    content: timingLawsMd,
  },
  {
    id: '06',
    path: 'skill-factory/06-SKILL-QA-CHECKLIST.md',
    label: '06-SKILL-QA-CHECKLIST.md',
    group: 'Core Guides',
    summary: '5-gate pre-delivery validation checklist for generated skills.',
    content: qaChecklistMd,
  },
  {
    id: 'repos-json',
    path: 'skill-factory/references/repos.json',
    label: 'repos.json',
    group: 'References',
    summary: 'Machine-readable registry of 7 seed repos + user-added repos.',
    content: reposJsonRaw,
  },
  {
    id: 'repo-distill',
    path: 'skill-factory/references/repo-distillation.md',
    label: 'repo-distillation.md',
    group: 'References',
    summary: 'Extracted visual/motion mechanics translated to M2M JSON.',
    content: repoDistillationMd,
  },
  {
    id: 'repo-ingest',
    path: 'skill-factory/references/REPO-INGESTION-PROTOCOL.md',
    label: 'REPO-INGESTION-PROTOCOL.md',
    group: 'References',
    summary: 'Mandatory workflow to add and learn from new user-supplied repos.',
    content: repoIngestionMd,
  },
  {
    id: 'engine-upgrade',
    path: 'skill-factory/engine/UPGRADE-NOTES.md',
    label: 'UPGRADE-NOTES.md',
    group: 'Engine (Read-Only)',
    summary: 'Drop-in upgrade protocol when a newer llms-full.txt is ready.',
    content: engineUpgradeMd,
  },
  {
    id: 'llms-full',
    path: 'skill-factory/engine/llms-full.txt',
    label: 'llms-full.txt (v0.09.88)',
    group: 'Engine (Read-Only)',
    summary: 'Exact unmodified current M2M Studio manual (read-only truth).',
    content: llmsFullTxt,
  },
  {
    id: 'skills-index',
    path: 'skill-factory/skills/index.json',
    label: 'skills/index.json',
    group: 'Skills',
    summary: 'Catalog index of all skills created inside this workspace.',
    content: skillsIndexRaw,
  },
  {
    id: 'liquid-manifest',
    path: 'skill-factory/skills/liquid-in-glass-optics/manifest.json',
    label: 'liquid-in-glass-optics/manifest.json',
    group: 'Skills',
    summary: 'Metadata and Taste Dials for the reference Liquid-in-Glass skill.',
    content: liquidManifestRaw,
  },
  {
    id: 'liquid-skill',
    path: 'skill-factory/skills/liquid-in-glass-optics/SKILL.md',
    label: 'liquid-in-glass-optics/SKILL.md',
    group: 'Skills',
    summary: 'Reference timing-unrestricted Liquid-in-Glass Taste Skill.',
    content: liquidSkillMd,
  },
  {
    id: 'sample-skill',
    path: 'skill-factory/skills/_sample-skill-template/SKILL.md',
    label: '_sample-skill-template/SKILL.md',
    group: 'Skills',
    summary: 'Blank fill-in-the-blanks starter skill with [PLACEHOLDER] slots for download.',
    content: sampleSkillMd,
  },
];

const FILE_GROUPS: WorkspaceFileItem['group'][] = [
  'Bootstrap',
  'Core Guides',
  'References',
  'Engine (Read-Only)',
  'Skills',
];

function triggerDownload(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('files');
  const [selectedFileId, setSelectedFileId] = useState<string>('agents');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Prompt builder state
  const [concept, setConcept] = useState('woven cotton textile display with stitched framing');
  const [dimension, setDimension] = useState<DimensionChoice>('2d+3d');
  const [luminance, setLuminance] = useState<PolarityChoice>('dual-daylight-default');
  const [repoUrl, setRepoUrl] = useState('');
  const [extraNotes, setExtraNotes] = useState('');

  const repoRegistry = useMemo<RepoRegistry>(() => JSON.parse(reposJsonRaw), []);
  const liquidManifest = useMemo<SkillManifest>(() => JSON.parse(liquidManifestRaw), []);

  const selectedFile =
    WORKSPACE_FILES.find((f) => f.id === selectedFileId) ?? WORKSPACE_FILES[0];

  const generatedPrompt = useMemo(
    () => buildAgentSkillPrompt({ concept, dimension, luminance, repoUrl, extraNotes }),
    [concept, dimension, luminance, repoUrl, extraNotes]
  );

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for restricted iframe clipboard permissions
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((curr) => (curr === id ? null : curr));
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-[#F7F7F4] text-[#111210] antialiased selection:bg-[#0284C7]/15">
      {/* Top Studio Header */}
      <header className="sticky top-0 z-20 border-b border-[#E3E2DC] bg-[#F7F7F4]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-4 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#111210] bg-[#111210] text-white">
              <Layers className="h-4 w-4" />
            </div>
            <div>
              <h1 className="text-sm font-semibold tracking-tight text-[#111210]">
                M2M Skill Factory
              </h1>
              <p className="font-mono text-[11px] text-[#5C5E58]">
                Portable Agent Workspace · Engine v0.09.88 (Read-Only) · Timing-Unrestricted
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => triggerDownload('SAMPLE-SKILL.md', sampleSkillMd)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#0284C7] bg-[#0284C7] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#0369A1]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download SAMPLE-SKILL.md</span>
            </button>
            <nav aria-label="Workspace views" className="flex items-center gap-1 rounded-lg border border-[#E3E2DC] bg-white p-1">
            {(
              [
                { id: 'files', label: 'Workspace Files', icon: FolderTree, count: WORKSPACE_FILES.length },
                { id: 'repos', label: 'Reference Repos', icon: GitBranch, count: repoRegistry.repos.length },
                { id: 'skills', label: 'Skills Catalog', icon: Sparkles, count: 2 },
                { id: 'prompt', label: 'Skill Request Builder', icon: Terminal, count: null },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-[#111210] text-white'
                      : 'text-[#4B4D47] hover:bg-[#F1F0EA] hover:text-[#111210]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                  {tab.count !== null && (
                    <span
                      className={`ml-0.5 font-mono text-[10px] ${
                        isActive ? 'text-white/70' : 'text-[#7A7C75]'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
            </nav>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1380px] px-5 py-6">
        {/* TAB 1: WORKSPACE FILES */}
        {activeTab === 'files' && (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[310px_minmax(0,1fr)]">
            <aside className="rounded-xl border border-[#E3E2DC] bg-white p-3">
              <div className="mb-3 flex items-center justify-between border-b border-[#EFEFE9] pb-2.5 px-1.5">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5C5E58]">
                  Workspace Tree
                </span>
                <span className="font-mono text-[11px] text-[#7A7C75]">
                  {WORKSPACE_FILES.length} files
                </span>
              </div>

              <div className="space-y-4">
                {FILE_GROUPS.map((group) => (
                  <div key={group}>
                    <div className="mb-1 px-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#84867E]">
                      {group}
                    </div>
                    <ul className="space-y-0.5">
                      {WORKSPACE_FILES.filter((f) => f.group === group).map((file) => {
                        const isSelected = file.id === selectedFile.id;
                        return (
                          <li key={file.id}>
                            <button
                              type="button"
                              onClick={() => setSelectedFileId(file.id)}
                              className={`flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-xs transition-colors ${
                                isSelected
                                  ? 'bg-[#0284C7]/10 font-semibold text-[#0369A1]'
                                  : 'text-[#353732] hover:bg-[#F5F5F0]'
                              }`}
                            >
                              <span className="flex min-w-0 items-center gap-2">
                                <FileCode2 className="h-3.5 w-3.5 shrink-0 opacity-70" />
                                <span className="truncate font-mono text-[11.5px]">{file.label}</span>
                              </span>
                              <span className="shrink-0 font-mono text-[10px] text-[#84867E]">
                                {formatBytes(file.content)}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </aside>

            <section className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#E3E2DC] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3E2DC] bg-[#FAFAF8] px-5 py-3.5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="truncate font-mono text-xs font-semibold text-[#111210]">
                      /{selectedFile.path}
                    </h2>
                    <span className="rounded border border-[#E3E2DC] bg-white px-1.5 py-0.5 font-mono text-[10px] text-[#5C5E58]">
                      {selectedFile.content.split('\n').length} lines · {formatBytes(selectedFile.content)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#5C5E58]">{selectedFile.summary}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(selectedFile.id, selectedFile.content)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#D8D7D0] bg-white px-3 py-1.5 text-xs font-medium text-[#111210] transition-colors hover:bg-[#F3F2EC]"
                  >
                    {copiedId === selectedFile.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy File</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      triggerDownload(selectedFile.path.split('/').pop() || 'file.md', selectedFile.content)
                    }
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#111210] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#2A2C28]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </button>
                </div>
              </div>

              <div className="max-h-[74vh] overflow-auto bg-[#FCFBF9] p-5">
                <pre className="whitespace-pre-wrap break-words font-mono text-[12px] leading-relaxed text-[#1F211D]">
                  {selectedFile.content}
                </pre>
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: REFERENCE REPOS */}
        {activeTab === 'repos' && (
          <section className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E3E2DC] pb-4">
              <div>
                <h2 className="text-lg font-semibold tracking-tight text-[#111210]">
                  Living Reference Repository Registry
                </h2>
                <p className="mt-1 max-w-2xl text-sm text-[#555751]">
                  Stored in <code className="font-mono text-xs text-[#0369A1]">skill-factory/references/repos.json</code>. Whenever you give an agent a new GitHub repo URL, it follows{' '}
                  <code className="font-mono text-xs text-[#0369A1]">REPO-INGESTION-PROTOCOL.md</code> to inspect it and permanently append its learnings here.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedFileId('repo-ingest');
                  setActiveTab('files');
                }}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D8D7D0] bg-white px-3 py-1.5 text-xs font-medium text-[#111210] hover:bg-[#F3F2EC]"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Read Ingestion Protocol</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {repoRegistry.repos.map((repo) => (
                <article
                  key={repo.id}
                  className="flex flex-col justify-between rounded-xl border border-[#E3E2DC] bg-white p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-mono text-sm font-semibold text-[#111210]">
                          {repo.name}
                        </h3>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {repo.domains.map((domain) => (
                            <span
                              key={domain}
                              className="rounded border border-[#E6E5DF] bg-[#F7F7F4] px-2 py-0.5 font-mono text-[10px] text-[#4E504A]"
                            >
                              {domain}
                            </span>
                          ))}
                        </div>
                      </div>
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${repo.name} on GitHub`}
                        className="rounded-md border border-[#E3E2DC] p-1.5 text-[#5C5E58] transition-colors hover:bg-[#F5F5F0] hover:text-[#111210]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>

                    <div className="mt-4 space-y-3 text-xs leading-relaxed">
                      <div>
                        <div className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#7A7C75]">
                          Distilled Principles
                        </div>
                        <ul className="list-disc space-y-1 pl-4 text-[#343631]">
                          {repo.corePrinciples.slice(0, 3).map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-lg border border-[#E6EEF3] bg-[#F5FAFD] p-3">
                        <div className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0369A1]">
                          M2M Studio Translation
                        </div>
                        <ul className="list-disc space-y-1 pl-4 text-[#1E3A4C]">
                          {repo.m2mTranslations.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* TAB 3: SKILLS CATALOG */}
        {activeTab === 'skills' && (
          <section className="space-y-5">
            <div className="border-b border-[#E3E2DC] pb-4">
              <h2 className="text-lg font-semibold tracking-tight text-[#111210]">
                Generated Skills Catalog
              </h2>
              <p className="mt-1 text-sm text-[#555751]">
                Reference skills built by this factory—timing-unrestricted, format-adaptive, and verified against M2M Studio{' '}
                <code className="font-mono text-xs">{liquidManifest.engineMinVersion}</code>.
              </p>
            </div>

            <article className="rounded-xl border border-[#E3E2DC] bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0284C7]">
                      {liquidManifest.category}
                    </span>
                    <span className="text-[#CBCAC2]">·</span>
                    <span className="font-mono text-[11px] text-[#5C5E58]">
                      v{liquidManifest.version} · {liquidManifest.luminancePolicy} ({liquidManifest.defaultLuminance} default) · {liquidManifest.formatScope} format
                    </span>
                  </div>
                  <h3 className="mt-1 text-xl font-semibold tracking-tight text-[#111210]">
                    {liquidManifest.name}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B4D47]">
                    {liquidManifest.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy('catalog-liquid', liquidSkillMd)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#D8D7D0] bg-white px-3 py-2 text-xs font-medium text-[#111210] hover:bg-[#F3F2EC]"
                  >
                    {copiedId === 'catalog-liquid' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Copied SKILL.md</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy SKILL.md</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerDownload('liquid-in-glass-optics.md', liquidSkillMd)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#111210] px-3 py-2 text-xs font-medium text-white hover:bg-[#2A2C28]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download .md</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedFileId('liquid-skill');
                      setActiveTab('files');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#D8D7D0] bg-[#F7F7F4] px-3 py-2 text-xs font-medium text-[#111210] hover:bg-[#EFEFE9]"
                  >
                    <FileCode2 className="h-3.5 w-3.5" />
                    <span>Inspect Source</span>
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#EFEFE9] pt-5 sm:grid-cols-4">
                {(
                  [
                    ['Visual Density', liquidManifest.tasteDials.visualDensity],
                    ['Motion Intensity', liquidManifest.tasteDials.motionIntensity],
                    ['Optical Depth', liquidManifest.tasteDials.opticalDepth],
                    ['Composition Variance', liquidManifest.tasteDials.compositionVariance],
                  ] as const
                ).map(([label, val]) => (
                  <div key={label} className="rounded-lg border border-[#ECEBE5] bg-[#FAFAF7] p-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#6E7068]">
                      {label}
                    </div>
                    <div className="mt-1 flex items-baseline gap-1">
                      <span className="font-mono text-lg font-semibold text-[#111210]">{val}</span>
                      <span className="font-mono text-xs text-[#84867E]">/ 10</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#5C5E58]">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#7A7C75]">
                  Informed by:
                </span>
                {liquidManifest.inspiredByRepos.map((repo) => (
                  <span
                    key={repo}
                    className="rounded border border-[#E6E5DF] bg-[#F7F7F4] px-2 py-0.5 font-mono text-[11px] text-[#353732]"
                  >
                    {repo}
                  </span>
                ))}
              </div>
            </article>

            <article className="rounded-xl border border-[#B8D7EA] bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0284C7]">
                      Starter Template
                    </span>
                    <span className="text-[#CBCAC2]">·</span>
                    <span className="font-mono text-[11px] text-[#5C5E58]">
                      Fill-in-the-blanks · Law 0 Timing-Free · Law 0B Polarity Authority
                    </span>
                  </div>
                  <h3 className="mt-1 text-xl font-semibold tracking-tight text-[#111210]">
                    Sample Skill File (SAMPLE-SKILL.md)
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B4D47]">
                    Ready-to-edit Taste Skill blueprint with explicit [PLACEHOLDER] slots for visual lineage, calibrated Daylight/Nocturnal surface modes, anti-slop bans, relative pacing ratios, shot recipe cards, and an illustrative 2-beat Golden JSON skeleton.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy('catalog-sample', sampleSkillMd)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#D8D7D0] bg-white px-3 py-2 text-xs font-medium text-[#111210] hover:bg-[#F3F2EC]"
                  >
                    {copiedId === 'catalog-sample' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Copied Template</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Template</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerDownload('SAMPLE-SKILL.md', sampleSkillMd)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#0284C7] px-3 py-2 text-xs font-medium text-white hover:bg-[#0369A1]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download SAMPLE-SKILL.md</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedFileId('sample-skill');
                      setActiveTab('files');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#D8D7D0] bg-[#F7F7F4] px-3 py-2 text-xs font-medium text-[#111210] hover:bg-[#EFEFE9]"
                  >
                    <FileCode2 className="h-3.5 w-3.5" />
                    <span>Inspect Source</span>
                  </button>
                </div>
              </div>
            </article>
          </section>
        )}

        {/* TAB 4: SKILL REQUEST BUILDER */}
        {activeTab === 'prompt' && (
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-[#E3E2DC] bg-white p-6">
              <h2 className="text-lg font-semibold tracking-tight text-[#111210]">
                Skill Request Prompt Builder
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#555751]">
                Once you upload this workspace to any AI agent, copy this prompt to generate a new M2M Taste Skill—optionally ingesting a new GitHub repo into the registry automatically.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="skill-concept" className="block text-xs font-medium text-[#2A2C28]">
                    What skill do you want to create?
                  </label>
                  <input
                    id="skill-concept"
                    type="text"
                    value={concept}
                    onChange={(e) => setConcept(e.target.value)}
                    placeholder="e.g. Japanese risograph print editorial, brutalist hardware launch..."
                    className="mt-1.5 w-full rounded-md border border-[#D8D7D0] bg-[#FCFBF9] px-3 py-2 text-sm text-[#111210] outline-none focus:border-[#0284C7]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <span className="block text-xs font-medium text-[#2A2C28]">Dimension Profile</span>
                    <div className="mt-1.5 grid grid-cols-3 gap-1 rounded-md border border-[#D8D7D0] bg-[#F7F7F4] p-1">
                      {(
                        [
                          ['2d', '2D Only'],
                          ['2d+3d', '2D + 3D'],
                          ['3d', '3D'],
                        ] as const
                      ).map(([val, label]) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setDimension(val)}
                          className={`rounded py-1.5 text-xs font-medium transition-colors ${
                            dimension === val
                              ? 'bg-[#111210] text-white'
                              : 'text-[#4B4D47] hover:text-[#111210]'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="luminance-select" className="block text-xs font-medium text-[#2A2C28]">
                      Background Polarity Policy (Law 0B)
                    </label>
                    <select
                      id="luminance-select"
                      value={luminance}
                      onChange={(e) => setLuminance(e.target.value as PolarityChoice)}
                      className="mt-1.5 w-full rounded-md border border-[#D8D7D0] bg-[#FCFBF9] px-3 py-2 text-sm text-[#111210] outline-none focus:border-[#0284C7]"
                    >
                      <option value="dual-daylight-default">Dual-Mode (Daylight Default + Dark on Request)</option>
                      <option value="dual-dark-default">Dual-Mode (Nocturnal Default + Light on Request)</option>
                      <option value="locked-daylight">Locked Daylight (Single Light Ground)</option>
                      <option value="locked-dark">Locked Nocturnal (Single Structured Dark Ground)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="repo-url" className="block text-xs font-medium text-[#2A2C28]">
                    Optional GitHub Repo URL to Learn From &amp; Add Permanently
                  </label>
                  <input
                    id="repo-url"
                    type="url"
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)}
                    placeholder="https://github.com/owner/reference-repo"
                    className="mt-1.5 w-full rounded-md border border-[#D8D7D0] bg-[#FCFBF9] px-3 py-2 font-mono text-xs text-[#111210] outline-none focus:border-[#0284C7]"
                  />
                </div>

                <div>
                  <label htmlFor="extra-notes" className="block text-xs font-medium text-[#2A2C28]">
                    Extra Aesthetic / Motion Notes (Optional)
                  </label>
                  <textarea
                    id="extra-notes"
                    rows={3}
                    value={extraNotes}
                    onChange={(e) => setExtraNotes(e.target.value)}
                    placeholder="Specific textures, pacing feel, sound design, or visual bans..."
                    className="mt-1.5 w-full rounded-md border border-[#D8D7D0] bg-[#FCFBF9] px-3 py-2 text-sm text-[#111210] outline-none focus:border-[#0284C7]"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col overflow-hidden rounded-xl border border-[#E3E2DC] bg-white">
              <div className="flex items-center justify-between border-b border-[#E3E2DC] bg-[#FAFAF8] px-5 py-3.5">
                <span className="font-mono text-xs font-semibold text-[#111210]">
                  Ready-to-Paste Agent Prompt
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('generated-prompt', generatedPrompt)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#111210] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#2A2C28]"
                >
                  {copiedId === 'generated-prompt' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied Prompt</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Prompt</span>
                    </>
                  )}
                </button>
              </div>
              <div className="flex-1 overflow-auto bg-[#FCFBF9] p-5">
                <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-[#1F211D]">
                  {generatedPrompt}
                </pre>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
