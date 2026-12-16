import React from 'react';
import { METHODOLOGY_PILLARS } from '../data/portfolioData';

export const MethodologySection: React.FC = () => {
  return (
    <section id="methodology" className="mx-auto max-w-[1200px] border-t border-zinc-200 px-6 py-14 lg:py-16">
      <div className="max-w-2xl">
        <p className="font-mono text-xs text-zinc-500">02 · Operating Architecture</p>
        <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]">
          Three-Pillar Synthesis
        </h2>
        <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-600">
          Human systems rarely fail from missing software alone—they stall when behavioral friction,
          fragmented data, and unstructured problem framing collide.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-zinc-200 pt-8">
        {METHODOLOGY_PILLARS.map((pillar) => (
          <div key={pillar.index} className="space-y-2.5">
            <p className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
              {pillar.index}
            </p>
            <h3 className="font-display text-lg font-bold text-[#111315]">
              {pillar.title}
            </h3>
            <p className="text-xs font-medium text-zinc-500">
              {pillar.subtitle}
            </p>
            <p className="pt-1 text-sm leading-relaxed text-zinc-600">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
