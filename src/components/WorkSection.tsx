import React from 'react';
import { ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import { Project } from '../types/portfolio';

interface WorkSectionProps {
  projects: Project[];
  searchQuery: string;
  onClearSearch: () => void;
  onSelectProject: (project: Project) => void;
  isTourHighlighted?: boolean;
}

export function WorkSection({
  projects,
  searchQuery,
  onClearSearch,
  onSelectProject,
  isTourHighlighted = false
}: WorkSectionProps) {
  const isSearching = searchQuery.trim().length > 0;

  const findById = (id: string) => projects.find((p) => p.id === id);
  const cArch = findById('c-arch');
  const bsmMwm = findById('bsm-mwm');
  const tradify = findById('tradify');
  const axis = findById('axis');
  const signalReach = findById('signal-reach');
  const kuResearch = findById('ku-research');

  return (
    <section
      id="selected-work"
      className={`scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-20 space-y-10 transition-all duration-300 ${
        isTourHighlighted
          ? 'rounded-2xl ring-2 ring-[#047857]/60 dark:ring-[#10B981]/60 ring-offset-4 ring-offset-[#FAF8F5] dark:ring-offset-[#0e0e0e]'
          : ''
      }`}
    >
      {/* Section Header with Short Horizontal Rule */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-3">
          <h2
            style={{ fontFamily: 'var(--font-serif)' }}
            className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141313] dark:text-[#e5e2e1]"
          >
            Selected Systems
          </h2>
          <div className="w-12 h-px bg-[#141313]/30 dark:bg-[#e5e2e1]/30" />
        </div>

        {isSearching && (
          <div className="flex items-center gap-3 text-xs text-[#55524e] dark:text-[#c4c7c8]">
            <span>
              Showing {projects.length} match{projects.length === 1 ? '' : 'es'} for &ldquo;{searchQuery}&rdquo;
            </span>
            <button
              type="button"
              onClick={onClearSearch}
              className="underline text-[#141313] dark:text-[#e5e2e1] hover:opacity-80"
            >
              Clear
            </button>
          </div>
        )}
      </div>

      {/* Search Results Mode */}
      {isSearching ? (
        projects.length === 0 ? (
          <div className="rounded-xl border border-[#ded9d0] dark:border-[#262626] bg-white dark:bg-[#121212] p-12 text-center space-y-4">
            <p className="text-base text-[#55524e] dark:text-[#c4c7c8]">
              No consulting systems or research studies matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={onClearSearch}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#141313] dark:bg-[#e5e2e1] text-[#FAF8F5] dark:text-[#0e0e0e]"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="text-left group rounded-xl border border-[#ded9d0] dark:border-[#262626] bg-white dark:bg-[#121212] p-7 flex flex-col justify-between gap-6 hover:border-[#141313]/40 dark:hover:border-[#e5e2e1]/40 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#55524e] dark:text-[#c4c7c8]">
                    <span>{project.categoryLabel}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3
                    style={{ fontFamily: 'var(--font-serif)' }}
                    className="text-xl font-semibold text-[#141313] dark:text-[#e5e2e1]"
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#55524e] dark:text-[#c4c7c8]">
                    {project.subtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141313] dark:text-[#e5e2e1]">
                  <span>Inspect Dossier</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </button>
            ))}
          </div>
        )
      ) : (
        /* Default Curated 12-Column Editorial Bento Grid */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Row 1 Left: 8-Col Feature Card — C.ARCH */}
          {cArch && (
            <article className="lg:col-span-8 rounded-xl border border-[#ded9d0] dark:border-[#262626] bg-white dark:bg-[#121212] overflow-hidden grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-7 p-7 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="text-xs text-[#55524e] dark:text-[#c4c7c8]">
                    Data &amp; People Analytics · Featured System
                  </div>
                  <h3
                    style={{ fontFamily: 'var(--font-serif)' }}
                    className="text-2xl sm:text-[26px] font-semibold leading-snug text-[#141313] dark:text-[#e5e2e1]"
                  >
                    C.ARCH — Consulting Architecture &amp; People Analytics
                  </h3>
                  <p className="text-sm leading-relaxed text-[#55524e] dark:text-[#c4c7c8]">
                    {cArch.intervention}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(cArch)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#141313] dark:bg-[#e5e2e1] text-[#FAF8F5] dark:text-[#0e0e0e] hover:opacity-90 transition-opacity whitespace-nowrap"
                  >
                    <span>Inspect Dossier</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs text-[#55524e] dark:text-[#c4c7c8] tabular-nums">
                    Python · BigQuery
                  </span>
                </div>
              </div>

              {/* Right Dark Moody Image Panel */}
              <div className="md:col-span-5 relative min-h-[280px] sm:min-h-[320px] md:min-h-full bg-[#101214] overflow-hidden">
                <img
                  src={cArch.imageUrl}
                  alt={cArch.imageAlt || 'Nairobi Expressway and Westlands skyline at twilight'}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-[50%_28%] opacity-90 dark:opacity-85 transition-transform duration-700"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10"
                />
                <div className="relative z-10 h-full p-5 flex flex-col justify-end">
                  <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#e5e2e1]/95">
                    SQL · BIGQUERY · MECE
                  </span>
                </div>
              </div>
            </article>
          )}

          {/* Row 1 Right: 4-Col Card — Betterment Shymalla Movement x Make What Matters */}
          {bsmMwm && (
            <button
              type="button"
              onClick={() => onSelectProject(bsmMwm)}
              className="lg:col-span-4 text-left group rounded-xl border border-[#ded9d0] dark:border-[#262626] bg-white dark:bg-[#121212] p-7 sm:p-8 flex flex-col justify-between gap-6 hover:border-[#141313]/40 dark:hover:border-[#e5e2e1]/40 transition-colors"
            >
              <div className="space-y-3">
                <div className="text-xs text-[#55524e] dark:text-[#c4c7c8]">
                  Strategy &amp; Operations · Ashoka &amp; World Studios
                </div>
                <h3
                  style={{ fontFamily: 'var(--font-serif)' }}
                  className="text-xl font-semibold leading-snug text-[#141313] dark:text-[#e5e2e1]"
                >
                  Betterment Shymalla Movement × Make What Matters
                </h3>
                <p className="text-sm leading-relaxed text-[#55524e] dark:text-[#c4c7c8]">
                  Head of Operations within the 6-month Global Incubator, scaling youth entrepreneurship workflows alongside founder Wendy Shymalla.
                </p>
              </div>

              <div className="space-y-2.5 w-full pt-2">
                <div className="flex items-center justify-between text-xs text-[#55524e] dark:text-[#c4c7c8] tabular-nums">
                  <span>6-Month Incubator Track</span>
                  <span>Cohort Active</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#e9e4dc] dark:bg-[#222222] overflow-hidden">
                  <div className="h-full w-4/5 rounded-full bg-[#047857] dark:bg-[#10B981]" />
                </div>
              </div>
            </button>
          )}

          {/* Row 2 Left: 4-Col Card — Tradify & Axis OS */}
          {(tradify || axis) && (
            <article className="lg:col-span-4 rounded-xl border border-[#ded9d0] dark:border-[#262626] bg-white dark:bg-[#121212] p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="text-xs text-[#55524e] dark:text-[#c4c7c8]">
                  Behavioral FinTech · Personal OS
                </div>
                <h3
                  style={{ fontFamily: 'var(--font-serif)' }}
                  className="text-xl font-semibold leading-snug text-[#141313] dark:text-[#e5e2e1]"
                >
                  Tradify &amp; Axis OS
                </h3>
                <p className="text-sm leading-relaxed text-[#55524e] dark:text-[#c4c7c8]">
                  Rule-based ICT market structure simulator with behavioral lockouts paired with a broadsheet personal command center for academic and sprint execution.
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#ded9d0] dark:border-[#262626]">
                {tradify && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(tradify)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141313] dark:text-[#e5e2e1] hover:opacity-75 transition-opacity whitespace-nowrap"
                  >
                    <span>Open Architecture</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
                {axis && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(axis)}
                    className="inline-flex items-center gap-1 text-xs text-[#55524e] dark:text-[#c4c7c8] hover:text-[#141313] dark:hover:text-[#e5e2e1] transition-colors whitespace-nowrap"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Axis OS</span>
                  </button>
                )}
              </div>
            </article>
          )}

          {/* Row 2 Right: 8-Col Editorial Quote Card — Opens KU Empirical Study */}
          {kuResearch && (
            <button
              type="button"
              onClick={() => onSelectProject(kuResearch)}
              className="lg:col-span-8 text-left group rounded-xl border border-[#ded9d0] dark:border-[#262626] bg-white dark:bg-[#121212] p-7 sm:p-10 flex flex-col justify-between gap-6 hover:border-[#141313]/40 dark:hover:border-[#e5e2e1]/40 transition-colors"
            >
              <div className="border-l border-[#141313]/30 dark:border-[#e5e2e1]/30 pl-6 sm:pl-8 space-y-4">
                <p
                  style={{ fontFamily: 'var(--font-serif)' }}
                  className="italic text-xl sm:text-2xl leading-relaxed text-[#141313] dark:text-[#e5e2e1]"
                >
                  “The highest-leverage consulting happens where empirical human psychology meets structured analytical clarity—measuring ambiguity rigorously before designing organizational change.”
                </p>
                <div className="text-xs text-[#55524e] dark:text-[#c4c7c8]">
                  Empirical Study · Relational Uncertainty &amp; Relationship Anxiety · Kenyatta University (Group 15, APA Chapter 4)
                </div>
              </div>

              <div className="flex items-center justify-end">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141313] dark:text-[#e5e2e1]">
                  <span>Read Empirical Study Dossier</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </button>
          )}

          {/* Row 3 Full-Width Dispatch: Signal Reach */}
          {signalReach && (
            <button
              type="button"
              onClick={() => onSelectProject(signalReach)}
              className="lg:col-span-12 text-left group rounded-xl border border-[#ded9d0] dark:border-[#262626] bg-white dark:bg-[#121212] p-7 sm:px-8 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#141313]/40 dark:hover:border-[#e5e2e1]/40 transition-colors"
            >
              <div className="space-y-1.5 max-w-3xl">
                <div className="text-xs text-[#55524e] dark:text-[#c4c7c8]">
                  Strategy &amp; Outreach Engine · Behavioral Framing
                </div>
                <h3
                  style={{ fontFamily: 'var(--font-serif)' }}
                  className="text-xl font-semibold text-[#141313] dark:text-[#e5e2e1]"
                >
                  {signalReach.title} — {signalReach.subtitle}
                </h3>
                <p className="text-sm text-[#55524e] dark:text-[#c4c7c8]">
                  {signalReach.intervention}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141313] dark:text-[#e5e2e1] shrink-0 whitespace-nowrap">
                <span>Inspect Dossier</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </button>
          )}
        </div>
      )}
    </section>
  );
}
