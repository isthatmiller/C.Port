import React, { useState } from 'react';
import { Command, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommandPalette }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/90 bg-[#FAFAF9]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-3.5">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#111315] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] rounded-sm"
        >
          CecilMiller
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600">
          <a
            href="#work"
            className="hover:text-[#111315] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Work
          </a>
          <a
            href="#methodology"
            className="hover:text-[#111315] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Methodology
          </a>
          <a
            href="#credentials"
            className="hover:text-[#111315] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Credentials
          </a>
          <a
            href="#contact"
            className="hover:text-[#111315] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="inline-flex items-center gap-2 rounded-lg bg-[#111315] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ask Portfolio</span>
            <kbd className="hidden sm:inline font-mono text-[11px] text-zinc-300">⌘K</kbd>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-zinc-200 bg-white p-2 text-zinc-700 hover:bg-zinc-100 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-zinc-200 bg-white px-6 py-3 flex items-center justify-between gap-4 text-sm font-medium text-zinc-700"
        >
          <a href="#work" onClick={() => setMobileMenuOpen(false)} className="py-1.5 whitespace-nowrap">
            Work
          </a>
          <a href="#methodology" onClick={() => setMobileMenuOpen(false)} className="py-1.5 whitespace-nowrap">
            Methodology
          </a>
          <a href="#credentials" onClick={() => setMobileMenuOpen(false)} className="py-1.5 whitespace-nowrap">
            Credentials
          </a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="py-1.5 whitespace-nowrap">
            Contact
          </a>
        </nav>
      )}
    </header>
  );
};
