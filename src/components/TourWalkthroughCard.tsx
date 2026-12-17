import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import { getTourProgressPct, WALKTHROUGH_STEPS, WalkthroughStep } from '../utils/tourLogic';

interface TourWalkthroughCardProps {
  currentStepIndex: number | null;
  onNext: () => void;
  onBack: () => void;
  onClose: () => void;
}

export function TourWalkthroughCard({
  currentStepIndex,
  onNext,
  onBack,
  onClose
}: TourWalkthroughCardProps) {
  useEffect(() => {
    if (currentStepIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentStepIndex, onClose]);

  if (currentStepIndex === null) return null;

  const totalSteps = WALKTHROUGH_STEPS.length;
  const step: WalkthroughStep = WALKTHROUGH_STEPS[currentStepIndex] || WALKTHROUGH_STEPS[0];
  const isFirst = currentStepIndex === 0;
  const isLast = currentStepIndex === totalSteps - 1;
  const progressPct = getTourProgressPct(currentStepIndex, totalSteps);

  return (
    <aside
      role="region"
      aria-label="Portfolio Guided Tour"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-[calc(100vw-2rem)] sm:w-[390px] rounded-xl border border-[#ded9d0] dark:border-[#262626] bg-[#FAF8F5]/95 dark:bg-[#121212]/95 backdrop-blur-xl text-[#141313] dark:text-[#e5e2e1] shadow-2xl overflow-hidden transition-colors duration-300"
    >
      {/* Top Progress Track */}
      <div className="w-full h-[2px] bg-[#ded9d0] dark:bg-[#262626]">
        <div
          className="h-full bg-[#047857] dark:bg-[#10B981] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="p-5 space-y-4">
        {/* Header: Eyebrow + Step Counter + Skip */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#047857] dark:text-[#10B981]">
            {step.eyebrow}
          </span>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-mono text-[#55524e] dark:text-[#c4c7c8] tabular-nums">
              {currentStepIndex + 1}/{totalSteps}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Skip tour"
              className="inline-flex items-center gap-1 text-xs text-[#55524e] dark:text-[#c4c7c8] hover:text-[#141313] dark:hover:text-[#e5e2e1] transition-colors"
            >
              <span>Skip</span>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Step Content */}
        <div className="space-y-1.5">
          <h3
            style={{ fontFamily: 'var(--font-serif)' }}
            className="text-lg font-semibold leading-snug text-[#141313] dark:text-[#e5e2e1]"
          >
            {step.title}
          </h3>
          <p className="text-xs sm:text-sm leading-relaxed text-[#55524e] dark:text-[#c4c7c8]">
            {step.description}
          </p>
        </div>

        {/* Controls: Back + Next / Finish */}
        <div className="pt-2 border-t border-[#ded9d0] dark:border-[#262626] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            disabled={isFirst}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#ded9d0] dark:border-[#262626] text-xs font-medium text-[#141313] dark:text-[#e5e2e1] hover:border-[#141313]/40 dark:hover:border-[#e5e2e1]/40 disabled:opacity-35 disabled:pointer-events-none transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={isLast ? onClose : onNext}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold bg-[#141313] dark:bg-[#e5e2e1] text-[#FAF8F5] dark:text-[#0e0e0e] hover:opacity-90 transition-opacity"
          >
            {isLast ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Finish</span>
              </>
            ) : (
              <>
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </div>
    </aside>
  );
}
