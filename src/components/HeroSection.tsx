import React from 'react';
import { ArrowDown, Check, Copy } from 'lucide-react';

interface HeroSectionProps {
  isDark: boolean;
  targetOrg: string;
  onResetTargetOrg: () => void;
  onExplorePortfolio: () => void;
  onCopyBrief: () => void;
  briefCopied: boolean;
  isTourHighlighted?: boolean;
}

const HERO_IMAGE = '/assets/aistudio/MT_KENYA_d43121cf.jpg';

export function HeroSection({
  isDark,
  targetOrg,
  onResetTargetOrg,
  onExplorePortfolio,
  onCopyBrief,
  briefCopied,
  isTourHighlighted = false
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className={`scroll-mt-16 relative min-h-[80vh] w-full flex items-center justify-center overflow-hidden pt-24 pb-20 px-4 sm:px-6 transition-all duration-300 ${
        isTourHighlighted
          ? 'ring-2 ring-inset ring-[#047857]/75 dark:ring-[#10B981]/75'
          : ''
      }`}
    >
      {/* Full-Bleed Theme-Reactive Mount Kenya Photo */}
      <img
        src={HERO_IMAGE}
        alt="Mount Kenya peaks rising above acacia savannah and highland plains"
        referrerPolicy="no-referrer"
        className={`absolute inset-0 w-full h-full object-cover object-[50%_35%] pointer-events-none select-none transition-all duration-500 ${
          isDark
            ? 'opacity-100 grayscale-0 brightness-75'
            : 'opacity-100 grayscale contrast-100 brightness-95'
        }`}
      />

      {/* Contrast Scrim & Smooth Bottom Page Fade */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, rgba(14,14,14,0.58) 0%, rgba(14,14,14,0.68) 62%, #0e0e0e 100%)'
            : 'linear-gradient(180deg, rgba(250,248,245,0.68) 0%, rgba(250,248,245,0.78) 62%, #FAF8F5 100%)'
        }}
      />

      {/* Centered Editorial Monograph Content */}
      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
        {targetOrg && (
          <div className="flex items-center gap-3 text-xs font-mono text-[#047857] dark:text-[#10B981]">
            <span>Prepared for {targetOrg}</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onResetTargetOrg}
              className="underline hover:opacity-80"
            >
              Reset
            </button>
          </div>
        )}

        <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#4B4844] dark:text-[#c4c7c8]">
          NAIROBI, KENYA // BEHAVIORAL SYSTEMS ARCHITECT
        </p>

        <h1
          style={{ fontFamily: 'var(--font-serif)' }}
          className="text-4xl sm:text-6xl lg:text-[64px] font-semibold leading-[1.08] tracking-tight text-[#141313] dark:text-[#e5e2e1] text-balance"
        >
          Expand Your Horizon
        </h1>

        <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#2c2a29] dark:text-[#c4c7c8]">
          Cecil Miller Otieno — 4th-year B.A. Counseling Psychology at Kenyatta University, combining people analytics, consulting frameworks, and AI tool-building.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={onExplorePortfolio}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-[#141313] dark:bg-[#e5e2e1] text-[#FAF8F5] dark:text-[#0e0e0e] hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            <span>Explore Portfolio</span>
            <ArrowDown className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onCopyBrief}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium border border-[#141313]/25 dark:border-[#e5e2e1]/25 bg-[#FAF8F5]/75 dark:bg-[#121212]/75 backdrop-blur-md text-[#141313] dark:text-[#e5e2e1] hover:border-[#141313]/60 dark:hover:border-[#e5e2e1]/60 transition-colors whitespace-nowrap"
          >
            {briefCopied ? <Check className="w-4 h-4 text-[#047857] dark:text-[#10B981]" /> : <Copy className="w-4 h-4" />}
            <span>{briefCopied ? 'Executive Brief Copied' : 'Copy Executive Brief'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
