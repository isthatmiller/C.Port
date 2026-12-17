import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, Lightbulb, Link2, Loader2, Mail } from 'lucide-react';
import { Project, TrackCategory } from '../types/portfolio';
import {
  buildFocusPitchUrl,
  buildGroundedProblemScope,
  buildScopeMailtoUrl,
  ProblemScopeBrief
} from '../utils/portfolioLogic';

interface SmartInsightsSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
  defaultOrg?: string;
  defaultDiscipline?: TrackCategory;
  isTourHighlighted?: boolean;
}

type DisciplineOption = 'all' | 'data' | 'research' | 'strategy';
type ResearchDirection = 'Synthesize' | 'Evaluate Fit' | 'Technical Breakdown';

const INSIGHT_STEPS = [
  {
    id: 'objective',
    title: 'Choose an objective',
    summary:
      'Anchor the inquiry around an organization or hiring mandate—whether a Deloitte data analytics simulation follow-up, a strategy case team, or a behavioral science unit.',
    detail: 'Filters dossier telemetry by consulting track, quantitative stack, and empirical research relevance.'
  },
  {
    id: 'generate',
    title: 'Generate insights',
    summary:
      'Interrogate verified deliverables across C.ARCH (SQL/BigQuery), Betterment Shymalla Movement (Ashoka × World Studios), and Kenyatta University Chapter 4 statistical findings.',
    detail: 'Synthesizes problem-intervention-impact chains without fabricated metrics or generic filler.'
  },
  {
    id: 'validate',
    title: 'Validate at scale',
    summary:
      'Package a tailored URL (?focus=...&org=...) or email a ready-to-send 3-part Pyramid Principle scope directly to Cecil Miller.',
    detail: 'Supports instant executive brief copying and reproducible case walkthrough requests.'
  }
];

const DISCIPLINE_OPTIONS: { value: DisciplineOption; label: string }[] = [
  { value: 'all', label: 'All Disciplines' },
  { value: 'data', label: 'Data & Analytics' },
  { value: 'research', label: 'Behavioral Science' },
  { value: 'strategy', label: 'Strategy & Ops' }
];

const DIRECTION_OPTIONS: ResearchDirection[] = [
  'Synthesize',
  'Evaluate Fit',
  'Technical Breakdown'
];

export function SmartInsightsSection({
  projects,
  onSelectProject,
  defaultOrg = '',
  defaultDiscipline = 'all',
  isTourHighlighted = false
}: SmartInsightsSectionProps) {
  const [organization, setOrganization] = useState(defaultOrg);
  const [discipline, setDiscipline] = useState<DisciplineOption>(defaultDiscipline);
  const [direction, setDirection] = useState<ResearchDirection>('Synthesize');
  const [problemInput, setProblemInput] = useState('');
  const [scopeBrief, setScopeBrief] = useState<ProblemScopeBrief | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [copiedPitchUrl, setCopiedPitchUrl] = useState(false);

  const pitchUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return buildFocusPitchUrl(window.location.origin, window.location.pathname, {
      focus: discipline,
      org: organization
    });
  }, [discipline, organization]);

  const scopeMailtoHref = useMemo(() => {
    if (!scopeBrief) return 'mailto:cecilmillerotieno@gmail.com';
    return buildScopeMailtoUrl(organization, problemInput, scopeBrief);
  }, [organization, problemInput, scopeBrief]);

  const handleCopyPitchUrl = async () => {
    try {
      await navigator.clipboard.writeText(pitchUrl);
      setCopiedPitchUrl(true);
      setTimeout(() => setCopiedPitchUrl(false), 2000);
    } catch {
      setCopiedPitchUrl(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedOrg = organization.trim();
    const trimmedProblem = problemInput.trim();

    if (!trimmedOrg && !trimmedProblem) {
      setError('Please enter an organization/role or a brief problem or hiring goal.');
      return;
    }

    setLoading(true);
    setError(null);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    try {
      const res = await fetch('/api/portfolio/scope', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          organization: trimmedOrg,
          problem: trimmedProblem,
          track: discipline,
          direction
        })
      });

      const data = (await res.json()) as Partial<ProblemScopeBrief> & { error?: string };

      if (
        res.ok &&
        data.coreHypothesis &&
        data.firstDiagnosticMetric &&
        data.matchingProofOfWork
      ) {
        setScopeBrief({
          coreHypothesis: data.coreHypothesis,
          firstDiagnosticMetric: data.firstDiagnosticMetric,
          matchingProofOfWork: data.matchingProofOfWork,
          referencedProjectIds: Array.isArray(data.referencedProjectIds)
            ? data.referencedProjectIds
            : []
        });
      } else {
        setScopeBrief(buildGroundedProblemScope(trimmedOrg, trimmedProblem, discipline, direction));
      }
      setActiveStepIdx(1);
    } catch {
      setScopeBrief(buildGroundedProblemScope(trimmedOrg, trimmedProblem, discipline, direction));
      setActiveStepIdx(1);
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  const referencedProjects = (scopeBrief?.referencedProjectIds || [])
    .map((id) => projects.find((p) => p.id === id))
    .filter((p): p is Project => Boolean(p));

  return (
    <section
      id="smart-insights"
      className={`scroll-mt-20 w-full border-y border-[#ded9d0] dark:border-[#262626] bg-[#f2eee7] dark:bg-[#0A0A0A] transition-all duration-300 ${
        isTourHighlighted
          ? 'ring-2 ring-inset ring-[#047857]/55 dark:ring-[#10B981]/55'
          : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left (60% -> 7 cols): Subtle Faded Background + 2-Minute Problem Scoper Card */}
        <div className="lg:col-span-7 relative rounded-2xl border border-[#ded9d0] dark:border-[#262626] overflow-hidden p-5 sm:p-8 flex items-center">
          <img
            src="/assets/aistudio/image_ec413db7.png"
            alt="Nairobi commercial skyline"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-[center_58%] grayscale opacity-15 dark:opacity-20 pointer-events-none select-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#f2eee7]/90 via-[#f2eee7]/80 to-[#f2eee7]/95 dark:from-[#0A0A0A]/90 dark:via-[#0A0A0A]/75 dark:to-[#0A0A0A]/92 pointer-events-none"
          />

          <div
            className={`relative z-10 w-full rounded-xl border border-[#ded9d0] dark:border-[#262626] bg-white/90 dark:bg-[#121212]/90 backdrop-blur-xl p-6 sm:p-7 space-y-5 shadow-sm transition-all duration-300 ${
              isTourHighlighted
                ? 'ring-2 ring-[#047857] dark:ring-[#10B981]'
                : ''
            }`}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#ded9d0] dark:border-[#262626] pb-4">
              <h3
                style={{ fontFamily: 'var(--font-serif)' }}
                className="text-xl font-semibold text-[#141313] dark:text-[#e5e2e1]"
              >
                2-Minute Problem Scoper
              </h3>
              <span className="text-xs text-[#55524e] dark:text-[#c4c7c8]">
                Pyramid Principle Mini-Brief
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="insight-org"
                  className="block text-xs font-medium text-[#55524e] dark:text-[#c4c7c8] mb-1.5"
                >
                  Organization / Role
                </label>
                <input
                  id="insight-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="e.g., Deloitte Consulting, McKinsey, People Analytics"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#ded9d0] dark:border-[#262626] bg-[#FAF8F5] dark:bg-[#0e0e0e] text-sm text-[#141313] dark:text-[#e5e2e1] placeholder:text-[#86817a] dark:placeholder:text-[#717576] focus:outline-none focus:border-[#047857] dark:focus:border-[#10B981]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="insight-discipline"
                    className="block text-xs font-medium text-[#55524e] dark:text-[#c4c7c8] mb-1.5"
                  >
                    Discipline
                  </label>
                  <select
                    id="insight-discipline"
                    value={discipline}
                    onChange={(e) => setDiscipline(e.target.value as DisciplineOption)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#ded9d0] dark:border-[#262626] bg-[#FAF8F5] dark:bg-[#0e0e0e] text-sm text-[#141313] dark:text-[#e5e2e1] focus:outline-none focus:border-[#047857] dark:focus:border-[#10B981]"
                  >
                    {DISCIPLINE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="insight-direction"
                    className="block text-xs font-medium text-[#55524e] dark:text-[#c4c7c8] mb-1.5"
                  >
                    Research Direction
                  </label>
                  <select
                    id="insight-direction"
                    value={direction}
                    onChange={(e) => setDirection(e.target.value as ResearchDirection)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#ded9d0] dark:border-[#262626] bg-[#FAF8F5] dark:bg-[#0e0e0e] text-sm text-[#141313] dark:text-[#e5e2e1] focus:outline-none focus:border-[#047857] dark:focus:border-[#10B981]"
                  >
                    {DIRECTION_OPTIONS.map((dir) => (
                      <option key={dir} value={dir}>
                        {dir}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="insight-question"
                  className="block text-xs font-medium text-[#55524e] dark:text-[#c4c7c8] mb-1.5"
                >
                  Brief Problem or Hiring Goal
                </label>
                <textarea
                  id="insight-question"
                  rows={3}
                  value={problemInput}
                  onChange={(e) => setProblemInput(e.target.value)}
                  placeholder="Describe a hiring mandate, fragmented HR dataset, or behavioral retention problem..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#ded9d0] dark:border-[#262626] bg-[#FAF8F5] dark:bg-[#0e0e0e] text-sm text-[#141313] dark:text-[#e5e2e1] placeholder:text-[#86817a] dark:placeholder:text-[#717576] focus:outline-none focus:border-[#047857] dark:focus:border-[#10B981] resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold bg-[#141313] dark:bg-[#e5e2e1] text-[#FAF8F5] dark:text-[#0e0e0e] hover:opacity-90 disabled:opacity-50 transition-opacity whitespace-nowrap"
                >
                  {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{loading ? 'Scoping...' : 'Create Insight'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyPitchUrl}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-medium text-[#141313] dark:text-[#e5e2e1] transition-all whitespace-nowrap ${
                    isTourHighlighted
                      ? 'border-[#047857] dark:border-[#10B981] ring-2 ring-[#047857]/60 dark:ring-[#10B981]/60 bg-[#047857]/5 dark:bg-[#10B981]/10'
                      : 'border-[#ded9d0] dark:border-[#262626] hover:border-[#141313]/40 dark:hover:border-[#e5e2e1]/40'
                  }`}
                >
                  {copiedPitchUrl ? (
                    <Check className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />
                  ) : (
                    <Link2 className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedPitchUrl ? 'Tailored URL Copied' : 'Copy Tailored Pitch URL'}</span>
                </button>
              </div>
            </form>

            {/* Compact Live Tailored URL Preview */}
            <div className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg border border-[#ded9d0] dark:border-[#262626] bg-[#FAF8F5] dark:bg-[#0e0e0e] text-[11px] font-mono text-[#55524e] dark:text-[#c4c7c8]">
              <span className="truncate">{pitchUrl}</span>
              <button
                type="button"
                onClick={handleCopyPitchUrl}
                aria-label="Copy tailored pitch URL"
                className="shrink-0 hover:text-[#141313] dark:hover:text-[#e5e2e1]"
              >
                {copiedPitchUrl ? <Check className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-300 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 px-4 py-3 text-xs text-red-700 dark:text-red-300"
              >
                {error}
              </div>
            )}

            {scopeBrief && (
              <div className="rounded-lg border border-[#ded9d0] dark:border-[#262626] bg-[#FAF8F5] dark:bg-[#0e0e0e] p-5 space-y-4">
                <div className="space-y-3 divide-y divide-[#ded9d0] dark:divide-[#262626]">
                  <div className="space-y-1">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#047857] dark:text-[#10B981]">
                      1 · Core Hypothesis
                    </div>
                    <p className="text-sm leading-relaxed text-[#141313] dark:text-[#e5e2e1]">
                      {scopeBrief.coreHypothesis}
                    </p>
                  </div>

                  <div className="pt-3 space-y-1">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#047857] dark:text-[#10B981]">
                      2 · First Diagnostic Metric
                    </div>
                    <p className="text-sm leading-relaxed text-[#141313] dark:text-[#e5e2e1]">
                      {scopeBrief.firstDiagnosticMetric}
                    </p>
                  </div>

                  <div className="pt-3 space-y-1">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#047857] dark:text-[#10B981]">
                      3 · Matching Proof-of-Work
                    </div>
                    <p className="text-sm leading-relaxed text-[#141313] dark:text-[#e5e2e1]">
                      {scopeBrief.matchingProofOfWork}
                    </p>
                  </div>
                </div>

                {referencedProjects.length > 0 && (
                  <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[#ded9d0] dark:border-[#262626]">
                    <span className="text-xs text-[#55524e] dark:text-[#c4c7c8]">
                      Inspect Dossiers:
                    </span>
                    {referencedProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => onSelectProject(proj)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857] dark:text-[#10B981] hover:underline"
                      >
                        <span>{proj.title}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    ))}
                  </div>
                )}

                <div className="pt-3 border-t border-[#ded9d0] dark:border-[#262626] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#55524e] dark:text-[#c4c7c8]">
                    Ready to discuss this scope?
                  </span>
                  <a
                    href={scopeMailtoHref}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#141313] dark:bg-[#e5e2e1] text-[#FAF8F5] dark:text-[#0e0e0e] hover:opacity-90 transition-opacity whitespace-nowrap"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Send This Scope to Cecil</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right (40% -> 5 cols): Smart Insights Interactive Accordion */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#047857] dark:text-[#10B981]">
              <Lightbulb className="w-5 h-5" aria-hidden="true" />
              <span className="text-xs font-mono uppercase tracking-[0.18em]">
                Synthesis Workflow
              </span>
            </div>
            <h2
              style={{ fontFamily: 'var(--font-serif)' }}
              className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141313] dark:text-[#e5e2e1]"
            >
              Smart Insights
            </h2>
            <p className="text-sm leading-relaxed text-[#55524e] dark:text-[#c4c7c8]">
              Explore how behavioral theory, quantitative rigor, and operational ownership converge across specific consulting roles.
            </p>
          </div>

          <div className="space-y-0">
            {INSIGHT_STEPS.map((step, index) => {
              const isActive = activeStepIdx === index;
              return (
                <div
                  key={step.id}
                  className="relative border-t border-[#ded9d0] dark:border-[#262626] py-5"
                >
                  {isActive && (
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 h-[2px] bg-[#047857] dark:bg-[#10B981] animate-insights-bar"
                    />
                  )}
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setActiveStepIdx(index)}
                    className="w-full text-left flex items-center justify-between gap-4"
                  >
                    <span
                      style={{ fontFamily: 'var(--font-serif)' }}
                      className={`text-lg font-semibold transition-colors ${
                        isActive
                          ? 'text-[#141313] dark:text-[#e5e2e1]'
                          : 'text-[#6c6862] dark:text-[#8d9192] hover:text-[#141313] dark:hover:text-[#e5e2e1]'
                      }`}
                    >
                      {step.title}
                    </span>
                    <span className="text-xs font-mono text-[#55524e] dark:text-[#c4c7c8] tabular-nums">
                      0{index + 1}
                    </span>
                  </button>

                  {isActive && (
                    <div className="mt-3 space-y-2 pr-4">
                      <p className="text-sm leading-relaxed text-[#2c2a29] dark:text-[#c4c7c8]">
                        {step.summary}
                      </p>
                      <p className="text-xs text-[#6c6862] dark:text-[#8d9192]">
                        {step.detail}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
            <div className="border-t border-[#ded9d0] dark:border-[#262626]" />
          </div>
        </div>
      </div>
    </section>
  );
}
