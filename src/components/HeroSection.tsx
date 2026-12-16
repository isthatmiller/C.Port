import React, { useState } from 'react';
import { ArrowDownRight, Compass, Download, RotateCcw } from 'lucide-react';
import { HERO_VISUAL } from '../data/portfolioData';
import { TrackConfigItem } from '../types/portfolio';

interface HeroSectionProps {
  trackConfig: TrackConfigItem;
  tailoredRole: string;
  tailoredOrg: string;
  onResetTailoredView: () => void;
  onStartTour: () => void;
  onDownloadBrief: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  trackConfig,
  tailoredRole,
  tailoredOrg,
  onResetTailoredView,
  onStartTour,
  onDownloadBrief
}) => {
  const [heroImageError, setHeroImageError] = useState(false);

  return (
    <section id="top" className="mx-auto max-w-[1200px] px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
      {tailoredRole && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#2563EB]/25 bg-[#2563EB]/[0.04] px-4 py-2.5 text-sm text-[#111315]">
          <div>
            <span className="font-semibold text-[#1D4ED8]">Tailored Executive View</span>
            <span className="mx-2 text-zinc-400" aria-hidden="true">·</span>
            <span>
              Prepared for <strong>{tailoredRole}</strong>
              {tailoredOrg ? ` at ${tailoredOrg}` : ''}
            </span>
          </div>
          <button
            type="button"
            onClick={onResetTailoredView}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-[#111315] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset View</span>
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left column: Typographic hierarchy */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-8">
          <div className="space-y-5">
            <p className="text-xs font-medium tracking-wide text-zinc-500">
              <span>Kenyatta University</span>
              <span className="mx-2 text-zinc-300" aria-hidden="true">·</span>
              <span>Nairobi</span>
              <span className="mx-2 text-zinc-300" aria-hidden="true">·</span>
              <span className="text-[#1D4ED8] font-semibold">{trackConfig.badge}</span>
            </p>

            <h1 className="font-display text-balance text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.06] tracking-tight text-[#111315]">
              {trackConfig.headline}
            </h1>

            <p className="max-w-2xl text-[16px] leading-[1.65] text-zinc-600">
              {trackConfig.subheadline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] whitespace-nowrap shrink-0"
            >
              <span>Explore Selected Work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onStartTour}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-[#111315] transition-colors hover:border-zinc-300 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Compass className="h-4 w-4 text-zinc-600" aria-hidden="true" />
              <span>Guided Tour</span>
            </button>

            <button
              type="button"
              onClick={onDownloadBrief}
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-zinc-600 transition-colors hover:text-[#111315] hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Brief</span>
            </button>
          </div>
        </div>

        {/* Right column: Full-height matched editorial photograph */}
        <div className="lg:col-span-5">
          <div className="relative h-72 sm:h-80 lg:h-full min-h-[300px] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100">
            {!heroImageError ? (
              <img
                src={HERO_VISUAL.imageUrl}
                alt={HERO_VISUAL.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setHeroImageError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-zinc-100 via-zinc-50 to-zinc-200 p-6">
                <span className="font-mono text-xs text-zinc-500">Portfolio Monograph</span>
                <p className="font-display text-xl font-semibold text-zinc-800">
                  Psychology · Data Systems · Strategy
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Full-width 4-column proof strip below the split */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-zinc-200 pt-7">
        <div>
          <p className="font-mono text-xs text-zinc-500 tabular-nums">01 · Academic Foundation</p>
          <p className="mt-1 font-display text-base font-semibold text-[#111315]">
            B.A. Counseling Psychology
          </p>
          <p className="mt-0.5 text-xs text-zinc-600">Kenyatta University · 2nd Class Upper (4th Yr)</p>
        </div>

        <div>
          <p className="font-mono text-xs text-zinc-500 tabular-nums">02 · Quantitative Simulation</p>
          <p className="mt-1 font-display text-base font-semibold text-[#111315]">
            Deloitte Data Analytics
          </p>
          <p className="mt-0.5 text-xs text-zinc-600">Data Modeling & Executive Insights</p>
        </div>

        <div>
          <p className="font-mono text-xs text-zinc-500 tabular-nums">03 · Venture Leadership</p>
          <p className="mt-1 font-display text-base font-semibold text-[#111315]">
            Ashoka × World Studios
          </p>
          <p className="mt-0.5 text-xs text-zinc-600">Head of Operations · Make What Matters</p>
        </div>

        <div>
          <p className="font-mono text-xs text-zinc-500 tabular-nums">04 · Shipped Portfolio</p>
          <p className="mt-1 font-display text-base font-semibold text-[#111315]">
            6 Systems & Studies
          </p>
          <p className="mt-0.5 text-xs text-zinc-600">SQL, BigQuery, Python & MECE Trees</p>
        </div>
      </div>
    </section>
  );
};
