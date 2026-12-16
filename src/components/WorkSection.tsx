import React from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { TRACK_CONFIG } from '../data/portfolioData';
import { Project, TrackCategory } from '../types/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface WorkSectionProps {
  projects: Project[];
  activeTrack: TrackCategory;
  searchQuery: string;
  onSelectTrack: (track: TrackCategory) => void;
  onSearchChange: (query: string) => void;
  onSelectProject: (project: Project) => void;
  onResetFilters: () => void;
}

const TRACK_KEYS: TrackCategory[] = ['all', 'strategy', 'data', 'research'];

export const WorkSection: React.FC<WorkSectionProps> = ({
  projects,
  activeTrack,
  searchQuery,
  onSelectTrack,
  onSearchChange,
  onSelectProject,
  onResetFilters
}) => {
  const showFeaturedWide = projects.length > 1;

  return (
    <section id="work" className="mx-auto max-w-[1200px] border-t border-zinc-200 px-6 py-14 lg:py-16">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs text-zinc-500">01 · Selected Portfolio</p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]">
            Case Studies & Built Systems
          </h2>
        </div>

        {/* Track Segmented Controls + Search */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div
            role="tablist"
            aria-label="Filter projects by discipline track"
            className="flex items-center gap-1 overflow-x-auto rounded-lg bg-zinc-100 p-1"
          >
            {TRACK_KEYS.map((trackKey) => {
              const isActive = activeTrack === trackKey;
              return (
                <button
                  key={trackKey}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectTrack(trackKey)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#111315] shadow-xs'
                      : 'text-zinc-600 hover:text-[#111315]'
                  }`}
                >
                  {TRACK_CONFIG[trackKey].label}
                </button>
              );
            })}
          </div>

          <div className="relative flex items-center">
            <label htmlFor="portfolio-search" className="sr-only">
              Search projects, frameworks, or tools
            </label>
            <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            <input
              id="portfolio-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search SQL, ADKAR, MECE..."
              className="w-full sm:w-60 rounded-lg border border-zinc-200 bg-white py-2 pl-8 pr-8 text-xs text-[#111315] placeholder:text-zinc-400 focus:border-[#2563EB] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search filter"
                onClick={() => onSearchChange('')}
                className="absolute right-2 rounded p-0.5 text-zinc-400 hover:text-zinc-700 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {projects.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-zinc-200 bg-white px-6 py-14 text-center">
          <p className="font-display text-lg font-semibold text-[#111315]">
            No matching projects for “{searchQuery}”
          </p>
          <p className="mt-1.5 text-sm text-zinc-600">
            Clear your search term or switch back to All Work to inspect all six case studies.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 inline-flex items-center rounded-lg bg-[#111315] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2563EB] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          data-testid="projects-grid"
          className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => {
            const isLeadCard = showFeaturedWide && index === 0;

            return (
              <article
                key={project.id}
                data-project-id={project.id}
                data-featured={isLeadCard ? 'true' : 'false'}
                className={`group overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors hover:border-zinc-300 ${
                  isLeadCard ? 'md:col-span-2 lg:col-span-2 grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col'
                }`}
              >
                <ProjectVisual
                  project={project}
                  className={
                    isLeadCard
                      ? 'h-60 lg:h-full lg:col-span-6'
                      : 'h-48 w-full shrink-0'
                  }
                />

                <div
                  className={`flex flex-1 flex-col justify-between p-6 ${
                    isLeadCard ? 'lg:col-span-6 lg:p-7' : ''
                  }`}
                >
                  <div>
                    {/* Clean unboxed metadata with typographic separators (Zero-Pill Rule) */}
                    <p className="text-xs font-medium text-zinc-500">
                      <span className="text-[#1D4ED8]">{project.categoryLabel}</span>
                      <span className="mx-2 text-zinc-300" aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                      {isLeadCard && (
                        <>
                          <span className="mx-2 text-zinc-300" aria-hidden="true">·</span>
                          <span>Lead Dossier</span>
                        </>
                      )}
                    </p>

                    <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#111315]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-zinc-700">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-600 line-clamp-3">
                      {project.problem}
                    </p>

                    {/* Tabular metrics row */}
                    <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-zinc-100 pt-4">
                      {project.metrics.slice(0, 2).map((metric) => (
                        <div key={metric.label}>
                          <dt className="text-[11px] font-medium text-zinc-500">{metric.label}</dt>
                          <dd className="mt-0.5 font-mono text-xs font-medium text-[#111315] tabular-nums truncate">
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-zinc-100 pt-4">
                    <p className="truncate text-xs text-zinc-500">
                      {project.stack.slice(0, 3).join(' · ')}
                    </p>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Inspect dossier for ${project.title}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:text-[#111315] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Inspect Dossier</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
