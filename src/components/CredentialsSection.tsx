import React from 'react';
import { Download } from 'lucide-react';
import { CREDENTIALS } from '../data/portfolioData';

interface CredentialsSectionProps {
  onDownloadBrief: () => void;
}

export const CredentialsSection: React.FC<CredentialsSectionProps> = ({ onDownloadBrief }) => {
  return (
    <section id="credentials" className="mx-auto max-w-[1200px] border-t border-zinc-200 px-6 py-14 lg:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-zinc-500">03 · Verified Ledger</p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]">
            Research, Certifications & Recognition
          </h2>
        </div>

        <button
          type="button"
          onClick={onDownloadBrief}
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-[#111315] hover:border-zinc-300 hover:bg-zinc-50 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Export Executive Brief (.md)</span>
        </button>
      </div>

      <div className="mt-8 border-t border-zinc-200">
        {CREDENTIALS.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 border-b border-zinc-200 py-5 items-baseline"
          >
            <div className="md:col-span-2 text-xs font-semibold text-[#1D4ED8]">
              {item.type}
            </div>
            <div className="md:col-span-6 font-display text-base font-semibold text-[#111315]">
              {item.title}
            </div>
            <div className="md:col-span-3 text-sm text-zinc-600">
              {item.org}
            </div>
            <div className="md:col-span-1 font-mono text-xs text-zinc-500 tabular-nums md:text-right">
              {item.year}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
