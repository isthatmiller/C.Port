import React from 'react';
import { ChevronLeft, ChevronRight, Command, X } from 'lucide-react';
import { TOUR_STEPS } from '../data/portfolioData';

interface GuidedTourDrawerProps {
  isOpen: boolean;
  currentStepIndex: number;
  onStepChange: (index: number) => void;
  onClose: () => void;
  onOpenCommandPalette: () => void;
}

export const GuidedTourDrawer: React.FC<GuidedTourDrawerProps> = ({
  isOpen,
  currentStepIndex,
  onStepChange,
  onClose,
  onOpenCommandPalette
}) => {
  if (!isOpen) return null;

  const step = TOUR_STEPS[currentStepIndex] || TOUR_STEPS[0];
  const isFirst = currentStepIndex === 0;
  const isLast = currentStepIndex === TOUR_STEPS.length - 1;

  return (
    <aside
      aria-label="Portfolio guided tour"
      className="fixed bottom-5 right-5 z-40 w-[calc(100%-2.5rem)] max-w-sm rounded-2xl border border-zinc-200 bg-white p-5 shadow-xl"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
          Guided Tour · {currentStepIndex + 1} of {TOUR_STEPS.length}
        </span>
        <button
          type="button"
          aria-label="Close guided tour"
          onClick={onClose}
          className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <h3 className="mt-2 font-display text-base font-bold text-[#111315]">
        {step.title}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
        {step.body}
      </p>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-zinc-100 pt-3">
        <button
          type="button"
          disabled={isFirst}
          onClick={() => onStepChange(Math.max(0, currentStepIndex - 1))}
          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-600 hover:bg-zinc-100 disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Previous</span>
        </button>

        {isLast ? (
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCommandPalette();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open ⌘K Engine</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onStepChange(Math.min(TOUR_STEPS.length - 1, currentStepIndex + 1))}
            className="inline-flex items-center gap-1 rounded-lg bg-[#111315] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#2563EB] cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </aside>
  );
};
