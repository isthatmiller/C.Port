import React, { useEffect, useRef, useState } from 'react';
import { Compass, Moon, Search, Sun, X } from 'lucide-react';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onStartTour: () => void;
  isTourActive: boolean;
}

export function Navbar({
  isDark,
  onToggleTheme,
  searchQuery,
  onSearchChange,
  onStartTour,
  isTourActive
}: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const desktopInputRef = useRef<HTMLInputElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!searchOpen) return;
    if (window.innerWidth < 640) {
      mobileInputRef.current?.focus();
    } else {
      desktopInputRef.current?.focus();
    }
  }, [searchOpen]);

  const handleCloseSearch = () => {
    onSearchChange('');
    setSearchOpen(false);
  };

  const isExpanded = searchOpen || Boolean(searchQuery);

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b backdrop-blur-xl bg-[#FAF8F5]/85 dark:bg-[#0e0e0e]/85 border-[#ded9d0] dark:border-[#262626] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-8">
        {/* Left: Brand Wordmark + Clean Single-Line Links */}
        <div className="flex items-center gap-8 min-w-0">
          <a
            href="#top"
            style={{ fontFamily: 'var(--font-serif)' }}
            className="text-base sm:text-xl font-bold tracking-tight text-[#141313] dark:text-[#e5e2e1] whitespace-nowrap shrink-0"
          >
            Cecil Miller.
          </a>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6 text-sm font-medium text-[#55524e] dark:text-[#c4c7c8]">
            <a
              href="#selected-work"
              className="hover:text-[#141313] dark:hover:text-[#e5e2e1] transition-colors whitespace-nowrap shrink-0"
            >
              Selected Work
            </a>
            <a
              href="#smart-insights"
              className="hover:text-[#141313] dark:hover:text-[#e5e2e1] transition-colors whitespace-nowrap shrink-0"
            >
              Smart Insights
            </a>
            <a
              href="#credentials"
              className="hover:text-[#141313] dark:hover:text-[#e5e2e1] transition-colors whitespace-nowrap shrink-0"
            >
              Credentials
            </a>
          </nav>
        </div>

        {/* Right: Expandable Search + Sun/Moon Toggle + Start Tour + Get in Touch */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Desktop / Tablet inline search */}
          {isExpanded ? (
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#ded9d0] dark:border-[#262626] bg-white dark:bg-[#121212] transition-all">
              <Search className="w-3.5 h-3.5 text-[#55524e] dark:text-[#c4c7c8] shrink-0" aria-hidden="true" />
              <input
                ref={desktopInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Filter systems..."
                aria-label="Filter portfolio systems"
                className="w-40 lg:w-44 bg-transparent text-xs text-[#141313] dark:text-[#e5e2e1] placeholder:text-[#78746e] dark:placeholder:text-[#848788] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleCloseSearch}
                aria-label="Clear and close search"
                className="p-0.5 rounded hover:bg-[#FAF8F5] dark:hover:bg-[#1d1d1d] text-[#55524e] dark:text-[#c4c7c8]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : null}

          {/* Mobile search button (or desktop collapsed button) */}
          <button
            type="button"
            onClick={() => (isExpanded ? handleCloseSearch() : setSearchOpen(true))}
            aria-label={isExpanded ? 'Close search' : 'Search portfolio systems'}
            className={`${isExpanded ? 'sm:hidden' : ''} p-1.5 sm:p-2 rounded-lg border border-[#ded9d0] dark:border-[#262626] bg-white/70 dark:bg-[#121212]/80 text-[#141313] dark:text-[#e5e2e1] hover:border-[#141313]/40 dark:hover:border-[#e5e2e1]/40 transition-colors`}
          >
            {isExpanded ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-1.5 sm:p-2 rounded-lg border border-[#ded9d0] dark:border-[#262626] bg-white/70 dark:bg-[#121212]/80 text-[#141313] dark:text-[#e5e2e1] hover:border-[#141313]/40 dark:hover:border-[#e5e2e1]/40 transition-colors"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onStartTour}
            aria-pressed={isTourActive}
            className={`inline-flex items-center gap-1.5 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg border text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              isTourActive
                ? 'border-[#047857] dark:border-[#10B981] bg-[#047857]/10 dark:bg-[#10B981]/15 text-[#047857] dark:text-[#10B981]'
                : 'border-[#ded9d0] dark:border-[#262626] bg-white/70 dark:bg-[#121212]/80 text-[#141313] dark:text-[#e5e2e1] hover:border-[#141313]/40 dark:hover:border-[#e5e2e1]/40'
            }`}
          >
            <Compass className="hidden sm:inline w-3.5 h-3.5 shrink-0" />
            <span>Start Tour</span>
          </button>

          <a
            href="mailto:cecilmillerotieno@gmail.com"
            className="px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg text-[11px] sm:text-xs font-semibold bg-[#141313] dark:bg-[#e5e2e1] text-[#FAF8F5] dark:text-[#0e0e0e] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Mobile Search Strip below header */}
      {isExpanded && (
        <div className="sm:hidden border-t border-[#ded9d0] dark:border-[#262626] bg-[#FAF8F5]/95 dark:bg-[#0e0e0e]/95 px-4 py-2.5">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#ded9d0] dark:border-[#262626] bg-white dark:bg-[#121212]">
            <Search className="w-3.5 h-3.5 text-[#55524e] dark:text-[#c4c7c8] shrink-0" aria-hidden="true" />
            <input
              ref={mobileInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Filter systems by stack, track, or title..."
              aria-label="Filter portfolio systems on mobile"
              className="w-full bg-transparent text-xs text-[#141313] dark:text-[#e5e2e1] placeholder:text-[#78746e] dark:placeholder:text-[#848788] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleCloseSearch}
              aria-label="Clear mobile search"
              className="p-0.5 rounded text-[#55524e] dark:text-[#c4c7c8]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
