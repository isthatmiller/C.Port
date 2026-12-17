import React, { useEffect, useState } from 'react';
import { ChevronRight, ExternalLink, GitBranch, Layers, Terminal, X } from 'lucide-react';
import { Project } from '../types/portfolio';

interface ProjectDossierModalProps {
  project: Project | null;
  onClose: () => void;
}

type DrawerTab = 'brief' | 'mece' | 'stack';

export function ProjectDossierModal({ project, onClose }: ProjectDossierModalProps) {
  const [activeTab, setActiveTab] = useState<DrawerTab>('brief');

  useEffect(() => {
    setActiveTab('brief');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl h-full overflow-y-auto border-l border-[#ded9d0] dark:border-[#262626] bg-[#FAF8F5] dark:bg-[#121212] text-[#141313] dark:text-[#e5e2e1] p-6 sm:p-8 flex flex-col justify-between gap-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[#ded9d0] dark:border-[#262626] pb-5">
            <div className="space-y-1.5">
              <div className="text-xs font-mono text-[#047857] dark:text-[#10B981]">
                {project.categoryLabel} · {project.year}
              </div>
              <h3
                id="dossier-title"
                style={{ fontFamily: 'var(--font-serif)' }}
                className="text-2xl sm:text-3xl font-semibold leading-tight"
              >
                {project.title}
              </h3>
              <p className="text-sm text-[#55524e] dark:text-[#c4c7c8]">
                {project.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project dossier"
              className="p-2 rounded-lg border border-[#ded9d0] dark:border-[#262626] hover:border-[#141313]/40 dark:hover:border-[#e5e2e1]/40 transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* 3 Interactive Tabs */}
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-lg border border-[#ded9d0] dark:border-[#262626] bg-[#f2eee7] dark:bg-[#0e0e0e] text-xs font-medium">
            <button
              type="button"
              onClick={() => setActiveTab('brief')}
              className={`py-2 px-2 rounded-md flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                activeTab === 'brief'
                  ? 'bg-[#141313] dark:bg-[#e5e2e1] text-[#FAF8F5] dark:text-[#0e0e0e]'
                  : 'text-[#55524e] dark:text-[#c4c7c8] hover:text-[#141313] dark:hover:text-[#e5e2e1]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>01. Brief</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('mece')}
              className={`py-2 px-2 rounded-md flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                activeTab === 'mece'
                  ? 'bg-[#141313] dark:bg-[#e5e2e1] text-[#FAF8F5] dark:text-[#0e0e0e]'
                  : 'text-[#55524e] dark:text-[#c4c7c8] hover:text-[#141313] dark:hover:text-[#e5e2e1]'
              }`}
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>02. MECE Tree</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('stack')}
              className={`py-2 px-2 rounded-md flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                activeTab === 'stack'
                  ? 'bg-[#141313] dark:bg-[#e5e2e1] text-[#FAF8F5] dark:text-[#0e0e0e]'
                  : 'text-[#55524e] dark:text-[#c4c7c8] hover:text-[#141313] dark:hover:text-[#e5e2e1]'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>03. Stack</span>
            </button>
          </div>

          {/* Tab 1: Brief (Bottleneck / Intervention / Impact) */}
          {activeTab === 'brief' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-2">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg border border-[#ded9d0] dark:border-[#262626] bg-white dark:bg-[#0e0e0e] p-3 space-y-1"
                  >
                    <div className="text-[11px] text-[#55524e] dark:text-[#c4c7c8]">{m.label}</div>
                    <div className="text-xs font-semibold tabular-nums">{m.value}</div>
                  </div>
                ))}
              </div>

              <div className="rounded-lg border border-[#ded9d0] dark:border-[#262626] bg-white dark:bg-[#0e0e0e] p-4 space-y-1.5">
                <div className="text-xs font-mono text-[#55524e] dark:text-[#c4c7c8]">
                  01 · The Bottleneck
                </div>
                <p className="text-sm leading-relaxed">{project.problem}</p>
              </div>

              <div className="rounded-lg border border-[#ded9d0] dark:border-[#262626] bg-white dark:bg-[#0e0e0e] p-4 space-y-1.5">
                <div className="text-xs font-mono text-[#047857] dark:text-[#10B981]">
                  02 · System Intervention
                </div>
                <p className="text-sm leading-relaxed">{project.intervention}</p>
              </div>

              <div className="rounded-lg border border-[#047857]/30 dark:border-[#10B981]/30 bg-[#047857]/5 dark:bg-[#10B981]/10 p-4 space-y-1.5">
                <div className="text-xs font-mono font-semibold text-[#047857] dark:text-[#10B981]">
                  03 · Outcome &amp; Leverage
                </div>
                <p className="text-sm leading-relaxed font-medium">{project.impact}</p>
              </div>
            </div>
          )}

          {/* Tab 2: MECE Tree */}
          {activeTab === 'mece' && (
            <div className="space-y-4">
              <p className="text-xs text-[#55524e] dark:text-[#c4c7c8]">
                Mutually Exclusive, Collectively Exhaustive (MECE) issue breakdown:
              </p>
              {project.meceTree.map((node, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-[#ded9d0] dark:border-[#262626] bg-white dark:bg-[#0e0e0e] p-4 space-y-2.5"
                >
                  <div className="text-xs font-semibold text-[#047857] dark:text-[#10B981]">
                    {node.branch}
                  </div>
                  <ul className="space-y-1.5 pl-3 border-l border-[#ded9d0] dark:border-[#262626]">
                    {node.items.map((leaf, j) => (
                      <li key={j} className="text-sm flex items-center gap-2 text-[#2c2a29] dark:text-[#c4c7c8]">
                        <ChevronRight className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981] shrink-0" />
                        <span>{leaf}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Tab 3: Stack */}
          {activeTab === 'stack' && (
            <div className="space-y-3">
              <div className="text-xs text-[#55524e] dark:text-[#c4c7c8]">
                Tools, frameworks, and execution architecture:
              </div>
              <div className="divide-y divide-[#ded9d0] dark:divide-[#262626] border-y border-[#ded9d0] dark:border-[#262626]">
                {project.stack.map((tech, idx) => (
                  <div key={tech} className="py-3 flex items-center justify-between text-sm">
                    <span className="font-medium">{tech}</span>
                    <span className="text-xs font-mono text-[#55524e] dark:text-[#c4c7c8] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-5 border-t border-[#ded9d0] dark:border-[#262626] flex items-center justify-between text-xs">
          <span className="text-[#55524e] dark:text-[#c4c7c8]">Cecil Miller Otieno</span>
          <a
            href={`mailto:cecilmillerotieno@gmail.com?subject=${encodeURIComponent(`Walkthrough Request: ${project.title}`)}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-semibold bg-[#141313] dark:bg-[#e5e2e1] text-[#FAF8F5] dark:text-[#0e0e0e] hover:opacity-90 transition-opacity"
          >
            <span>Request Walkthrough</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
