import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Link2, Loader2, Sparkles, X } from 'lucide-react';
import { PROJECTS, TRACK_CONFIG } from '../data/portfolioData';
import { Project, TrackCategory } from '../types/portfolio';
import { buildTailoredPitchUrl } from '../utils/portfolioLogic';

interface CommandPaletteModalProps {
  isOpen: boolean;
  initialPrompt?: string;
  activeTrack: TrackCategory;
  onClose: () => void;
  onSelectProjectById: (projectId: string) => void;
  onApplyTailoredView: (track: TrackCategory, role: string, org: string) => void;
}

type PaletteTab = 'ask' | 'pitch';

interface AskResponse {
  answer: string;
  referencedProjectIds: string[];
}

interface PitchResponse {
  executiveSummary: string;
  whyFitPoints: string[];
  recommendedProjectIds: string[];
}

const SUGGESTED_QUESTIONS = [
  'How does counseling psychology inform his data analytics work?',
  'Explain C.ARCH’s consulting and BigQuery architecture.',
  'Summarize his operations leadership at Ashoka × World Studios.'
];

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  isOpen,
  initialPrompt = '',
  activeTrack,
  onClose,
  onSelectProjectById,
  onApplyTailoredView
}) => {
  const [activeTab, setActiveTab] = useState<PaletteTab>('ask');

  // Ask AI state
  const [question, setQuestion] = useState(initialPrompt);
  const [askLoading, setAskLoading] = useState(false);
  const [askError, setAskError] = useState<string | null>(null);
  const [askResult, setAskResult] = useState<AskResponse | null>(null);

  // Tailored Pitch Engine state
  const [targetRole, setTargetRole] = useState('People Analytics Associate');
  const [targetOrg, setTargetOrg] = useState('');
  const [targetTrack, setTargetTrack] = useState<TrackCategory>(activeTrack);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [pitchLoading, setPitchLoading] = useState(false);
  const [pitchError, setPitchError] = useState<string | null>(null);
  const [pitchResult, setPitchResult] = useState<PitchResponse | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTargetTrack(activeTrack);
      if (initialPrompt) {
        setActiveTab('ask');
        setQuestion(initialPrompt);
      }
    }
  }, [isOpen, initialPrompt, activeTrack]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const tailoredUrl = buildTailoredPitchUrl(origin, pathname, {
    track: targetTrack,
    role: targetRole,
    org: targetOrg
  });

  const handleAskSubmit = async (promptOverride?: string) => {
    const query = (promptOverride ?? question).trim();
    if (!query) {
      setAskError('Enter a question to query the portfolio.');
      return;
    }

    setQuestion(query);
    setAskLoading(true);
    setAskError(null);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 45000);

    try {
      const response = await fetch('/api/portfolio/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: query, track: activeTrack }),
        signal: controller.signal
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to get response from portfolio assistant.');
      }
      setAskResult(data as AskResponse);
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setAskError('The AI request timed out after 45 seconds. Please try again.');
      } else {
        const message = err instanceof Error ? err.message : 'Unable to reach portfolio AI endpoint.';
        setAskError(message);
      }
    } finally {
      window.clearTimeout(timeoutId);
      setAskLoading(false);
    }
  };

  const handleCopyTailoredUrl = async () => {
    try {
      await navigator.clipboard.writeText(tailoredUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      setPitchError('Clipboard access was denied. Copy the URL directly from the preview field.');
    }
  };

  const handleGeneratePitch = async () => {
    if (!targetRole.trim()) {
      setPitchError('Enter a target role before generating an AI fit brief.');
      return;
    }

    setPitchLoading(true);
    setPitchError(null);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 45000);

    try {
      const response = await fetch('/api/portfolio/pitch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetRole: targetRole.trim(),
          organization: targetOrg.trim(),
          track: targetTrack
        }),
        signal: controller.signal
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to synthesize tailored pitch brief.');
      }
      setPitchResult(data as PitchResponse);
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setPitchError('The pitch synthesis request timed out after 45 seconds. You can still copy the tailored URL above.');
      } else {
        const message = err instanceof Error ? err.message : 'Unable to reach pitch synthesis endpoint.';
        setPitchError(message);
      }
    } finally {
      window.clearTimeout(timeoutId);
      setPitchLoading(false);
    }
  };

  const resolveProject = (id: string): Project | undefined => PROJECTS.find((p) => p.id === id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 p-4 pt-12 sm:pt-20 backdrop-blur-[2px]"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Portfolio Command Palette"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-2xl"
      >
        {/* Top Tabs */}
        <div className="flex items-center justify-between gap-4 border-b border-zinc-200 px-5 py-4">
          <div role="tablist" aria-label="Command palette modes" className="flex items-center gap-1 rounded-lg bg-zinc-100 p-1">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'ask'}
              onClick={() => setActiveTab('ask')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'ask' ? 'bg-white text-[#111315] shadow-xs' : 'text-zinc-600 hover:text-[#111315]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ask Portfolio AI</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'pitch'}
              onClick={() => setActiveTab('pitch')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'pitch' ? 'bg-white text-[#111315] shadow-xs' : 'text-zinc-600 hover:text-[#111315]'
              }`}
            >
              <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tailored Pitch Engine</span>
            </button>
          </div>

          <button
            type="button"
            aria-label="Close command palette"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-[#111315] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tab 1: Ask AI */}
        {activeTab === 'ask' && (
          <div className="p-5 sm:p-6 space-y-5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleAskSubmit();
              }}
              className="flex flex-col sm:flex-row gap-2.5"
            >
              <label htmlFor="ai-question-input" className="sr-only">
                Ask a question about CecilMiller’s projects or experience
              </label>
              <input
                id="ai-question-input"
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask about C.ARCH, BigQuery work, psychology research, or Deloitte prep..."
                className="flex-1 rounded-lg border border-zinc-200 bg-[#FAFAF9] px-3.5 py-2.5 text-sm text-[#111315] placeholder:text-zinc-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={askLoading}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {askLoading ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    <span>Thinking</span>
                  </>
                ) : (
                  <span>Ask AI</span>
                )}
              </button>
            </form>

            <div>
              <p className="text-xs font-medium text-zinc-500">Suggested Queries</p>
              <div className="mt-2 flex flex-col gap-1.5">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void handleAskSubmit(q)}
                    className="flex items-center justify-between rounded-lg border border-zinc-200/80 bg-[#FAFAF9] px-3 py-2 text-left text-xs font-medium text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100/70 cursor-pointer"
                  >
                    <span>{q}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>

            {askError && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-relaxed text-red-800"
              >
                <strong className="font-semibold">Unable to complete AI query: </strong>
                {askError}
              </div>
            )}

            {askResult && (
              <div className="rounded-xl border border-zinc-200 bg-[#FAFAF9] p-4 space-y-3">
                <p className="font-mono text-[11px] font-medium text-[#1D4ED8]">Portfolio Briefing</p>
                <p className="text-sm leading-relaxed text-[#111315] whitespace-pre-line">
                  {askResult.answer}
                </p>

                {askResult.referencedProjectIds.length > 0 && (
                  <div className="border-t border-zinc-200 pt-3">
                    <p className="text-[11px] font-medium text-zinc-500">Referenced Case Studies</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {askResult.referencedProjectIds.map((id) => {
                        const proj = resolveProject(id);
                        if (!proj) return null;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => onSelectProjectById(id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#111315] hover:border-[#2563EB] hover:text-[#1D4ED8] cursor-pointer"
                          >
                            <span>{proj.title}</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Tailored Pitch Engine */}
        {activeTab === 'pitch' && (
          <div className="p-5 sm:p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="pitch-role-input" className="block text-xs font-semibold text-[#111315]">
                  Target Role
                </label>
                <input
                  id="pitch-role-input"
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="e.g. Management Consulting Analyst"
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-[#FAFAF9] px-3 py-2 text-sm text-[#111315] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="pitch-org-input" className="block text-xs font-semibold text-[#111315]">
                  Organization (Optional)
                </label>
                <input
                  id="pitch-org-input"
                  type="text"
                  value={targetOrg}
                  onChange={(e) => setTargetOrg(e.target.value)}
                  placeholder="e.g. Dalberg, Deloitte, McKinsey"
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-[#FAFAF9] px-3 py-2 text-sm text-[#111315] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="pitch-track-select" className="block text-xs font-semibold text-[#111315]">
                Pinned Portfolio Track
              </label>
              <select
                id="pitch-track-select"
                value={targetTrack}
                onChange={(e) => setTargetTrack(e.target.value as TrackCategory)}
                className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-[#FAFAF9] px-3 py-2 text-sm text-[#111315] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              >
                {(['all', 'strategy', 'data', 'research'] as TrackCategory[]).map((key) => (
                  <option key={key} value={key}>
                    {TRACK_CONFIG[key].badge}
                  </option>
                ))}
              </select>
            </div>

            {/* Shareable Tailored Link Box */}
            <div className="rounded-xl border border-zinc-200 bg-[#FAFAF9] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#111315]">Custom Tailored Portfolio URL</span>
                <button
                  type="button"
                  onClick={() => onApplyTailoredView(targetTrack, targetRole, targetOrg)}
                  className="text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                >
                  Apply View Now
                </button>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  aria-label="Generated tailored portfolio URL"
                  value={tailoredUrl}
                  className="flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-xs text-zinc-700 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => void handleCopyTailoredUrl()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#111315] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#2563EB] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedUrl ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-zinc-200 pt-4">
              <p className="text-xs text-zinc-500">
                Synthesize a role-calibrated executive brief grounded in verified credentials.
              </p>
              <button
                type="button"
                disabled={pitchLoading}
                onClick={() => void handleGeneratePitch()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {pitchLoading ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    <span>Synthesizing</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Generate AI Fit Brief</span>
                  </>
                )}
              </button>
            </div>

            {pitchError && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-relaxed text-red-800"
              >
                <strong className="font-semibold">Pitch synthesis notice: </strong>
                {pitchError}
              </div>
            )}

            {pitchResult && (
              <div className="rounded-xl border border-zinc-200 bg-[#FAFAF9] p-4 space-y-3">
                <p className="font-mono text-[11px] font-medium text-[#1D4ED8]">
                  Executive Fit Summary
                </p>
                <p className="text-sm leading-relaxed text-[#111315]">
                  {pitchResult.executiveSummary}
                </p>
                {pitchResult.whyFitPoints.length > 0 && (
                  <ul className="space-y-1.5 border-t border-zinc-200 pt-3 text-xs leading-relaxed text-zinc-700">
                    {pitchResult.whyFitPoints.map((point) => (
                      <li key={point} className="flex items-baseline gap-2">
                        <span className="font-mono text-[#2563EB]" aria-hidden="true">→</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
