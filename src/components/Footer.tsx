import React, { useState } from 'react';
import { Check, Copy, Download, Mail } from 'lucide-react';

interface FooterProps {
  onDownloadBrief: () => void;
  onOpenCommandPalette: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onDownloadBrief, onOpenCommandPalette }) => {
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('cecilraini@gmail.com');
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      // Fallback handled by mailto link
    }
  };

  return (
    <footer id="contact" className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-xl">
            <p className="font-mono text-xs text-zinc-500">04 · Direct Contact</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#111315]">
              Open for Consulting, People Analytics & Research Roles
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              Nairobi, Kenya · Kenyatta University (B.A. Counseling Psychology, 4th Year)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="mailto:cecilraini@gmail.com"
              className="inline-flex items-center gap-2 rounded-lg bg-[#111315] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#2563EB] whitespace-nowrap shrink-0"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>cecilraini@gmail.com</span>
            </a>

            <button
              type="button"
              onClick={() => void handleCopyEmail()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-xs font-medium text-[#111315] hover:bg-zinc-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {emailCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-zinc-200 pt-6 text-xs text-zinc-500">
          <p>© 2026 CecilMiller. All case studies and research records verified.</p>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onDownloadBrief}
              className="inline-flex items-center gap-1.5 hover:text-[#111315] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Brief</span>
            </button>
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="hover:text-[#111315] cursor-pointer"
            >
              Tailored Pitch Engine (⌘K)
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
