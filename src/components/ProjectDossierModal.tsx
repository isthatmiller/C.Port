import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronRight, Sparkles, X } from 'lucide-react';
import { Project } from '../types/portfolio';

interface ProjectDossierModalProps {
  project: Project | null;
  onClose: () => void;
  onAskAboutProject: (project: Project) => void;
}

export const ProjectDossierModal: React.FC<ProjectDossierModalProps> = ({
  project,
  onClose,
  onAskAboutProject
}) => {
  const [expandedBranches, setExpandedBranches] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!project) return;
    const initialState: Record<string, boolean> = {};
    project.meceTree.forEach((node) => {
      initialState[node.branch] = true;
    });
    setExpandedBranches(initialState);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const toggleBranch = (branch: string) => {
    setExpandedBranches((prev) => ({ ...prev, [branch]: !prev[branch] }));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dossier-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-5">
          <div>
            <p className="text-xs font-medium text-zinc-500">
              <span className="text-[#1D4ED8] font-semibold">{project.categoryLabel}</span>
              <span className="mx-2 text-zinc-300" aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
              <span className="mx-2 text-zinc-300" aria-hidden="true">·</span>
              <span>Case Study Dossier</span>
            </p>
            <h2
              id="dossier-modal-title"
              className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]"
            >
              {project.title}
            </h2>
            <p className="mt-1 text-sm text-zinc-600">{project.subtitle}</p>
          </div>

          <button
            type="button"
            aria-label={`Close ${project.title} dossier`}
            onClick={onClose}
            className="rounded-lg border border-zinc-200 p-2 text-zinc-600 hover:bg-zinc-100 hover:text-[#111315] cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Metrics Strip */}
        <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-b border-zinc-200 pb-6">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="rounded-xl bg-[#FAFAF9] px-4 py-3 border border-zinc-200/70">
              <dt className="text-xs font-medium text-zinc-500">{metric.label}</dt>
              <dd className="mt-1 font-mono text-sm font-medium text-[#111315] tabular-nums">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Problem / Intervention / Impact */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-zinc-200 pb-6">
          <div>
            <h3 className="font-mono text-xs font-medium text-zinc-500">01. Problem</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700">{project.problem}</p>
          </div>
          <div>
            <h3 className="font-mono text-xs font-medium text-zinc-500">02. Intervention</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700">{project.intervention}</p>
          </div>
          <div>
            <h3 className="font-mono text-xs font-medium text-zinc-500">03. Impact</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700">{project.impact}</p>
          </div>
        </div>

        {/* Interactive MECE Issue Tree */}
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#111315]">
              MECE Issue Tree & Architecture
            </h3>
            <span className="text-xs text-zinc-500">Click branches to expand or collapse</span>
          </div>

          <div className="mt-3 space-y-2.5">
            {project.meceTree.map((node) => {
              const isOpen = expandedBranches[node.branch] ?? true;
              return (
                <div key={node.branch} className="rounded-xl border border-zinc-200 bg-[#FAFAF9]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleBranch(node.branch)}
                    className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold text-[#111315] hover:bg-zinc-100/70 rounded-xl cursor-pointer"
                  >
                    <span>{node.branch}</span>
                    {isOpen ? (
                      <ChevronDown className="h-4 w-4 text-zinc-500 shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-zinc-500 shrink-0" aria-hidden="true" />
                    )}
                  </button>

                  {isOpen && (
                    <ul className="border-t border-zinc-200/80 px-4 py-3 space-y-1.5 text-sm text-zinc-700">
                      {node.items.map((item) => (
                        <li key={item} className="flex items-baseline gap-2.5">
                          <span className="font-mono text-xs text-[#2563EB]" aria-hidden="true">→</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Stack + Ask AI */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-zinc-200 pt-5">
          <div className="text-xs text-zinc-600">
            <span className="font-semibold text-[#111315]">Methods & Stack: </span>
            <span>{project.stack.join(' · ')}</span>
          </div>

          <button
            type="button"
            onClick={() => onAskAboutProject(project)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#111315] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2563EB] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Interrogate via AI</span>
          </button>
        </div>
      </div>
    </div>
  );
};
