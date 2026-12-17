import React from 'react';

export function Footer() {
  return (
    <footer className="border-t border-[#ded9d0] dark:border-[#262626] bg-[#FAF8F5] dark:bg-[#0e0e0e] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span
            style={{ fontFamily: 'var(--font-serif)' }}
            className="text-lg font-bold tracking-tight text-[#141313] dark:text-[#e5e2e1]"
          >
            Cecil Miller.
          </span>
          <span className="text-xs text-[#55524e] dark:text-[#c4c7c8]">
            © 2026 · Nairobi, Kenya
          </span>
        </div>

        <nav aria-label="Footer Links" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#55524e] dark:text-[#c4c7c8]">
          <a
            href="mailto:cecilmillerotieno@gmail.com"
            className="hover:text-[#141313] dark:hover:text-[#e5e2e1] transition-colors"
          >
            Email
          </a>
          <a
            href="tel:+254792095534"
            className="hover:text-[#141313] dark:hover:text-[#e5e2e1] transition-colors tabular-nums whitespace-nowrap"
          >
            0792 095 534 / +254 792 095 534
          </a>
          <a
            href="https://www.linkedin.com/in/cecilmiller-otieno-503574406"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#141313] dark:hover:text-[#e5e2e1] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#141313] dark:hover:text-[#e5e2e1] transition-colors"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
