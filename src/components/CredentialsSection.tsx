import React from 'react';
import { Credential } from '../types/portfolio';

interface CredentialsSectionProps {
  credentials: Credential[];
}

export function CredentialsSection({ credentials }: CredentialsSectionProps) {
  return (
    <section id="credentials" className="max-w-6xl mx-auto px-4 sm:px-6 py-20 space-y-10">
      <div className="space-y-3">
        <h2
          style={{ fontFamily: 'var(--font-serif)' }}
          className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141313] dark:text-[#e5e2e1]"
        >
          Credentials &amp; Recognition
        </h2>
        <div className="w-12 h-px bg-[#141313]/30 dark:bg-[#e5e2e1]/30" />
      </div>

      <div className="border-t border-[#ded9d0] dark:border-[#262626]">
        {credentials.map((cred) => (
          <div
            key={cred.id}
            className="py-5 border-b border-[#ded9d0] dark:border-[#262626] grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
          >
            <div className="md:col-span-3 text-xs font-mono text-[#047857] dark:text-[#10B981]">
              {cred.type}
            </div>
            <div className="md:col-span-5 text-sm sm:text-base font-medium text-[#141313] dark:text-[#e5e2e1]">
              {cred.title}
            </div>
            <div className="md:col-span-3 text-xs sm:text-sm text-[#55524e] dark:text-[#c4c7c8]">
              {cred.org}
            </div>
            <div className="md:col-span-1 text-xs font-mono text-[#55524e] dark:text-[#c4c7c8] md:text-right tabular-nums">
              {cred.year}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
