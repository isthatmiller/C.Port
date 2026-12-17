import { TRACK_CONFIG } from '../data/portfolioData';
import { Credential, Project, TailoredViewParams, TrackCategory } from '../types/portfolio';

const VALID_TRACKS: TrackCategory[] = ['all', 'strategy', 'data', 'research'];

export function isValidTrack(value: string | null | undefined): value is TrackCategory {
  return Boolean(value && VALID_TRACKS.includes(value as TrackCategory));
}

export function filterAndOrderProjects(
  projects: Project[],
  activeTrack: TrackCategory,
  searchQuery: string
): Project[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = projects.filter((project) => {
    const matchesTrack = activeTrack === 'all' || project.category === activeTrack;
    if (!matchesTrack) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      project.title,
      project.subtitle,
      project.categoryLabel,
      project.problem,
      project.intervention,
      project.impact,
      ...project.stack,
      ...project.metrics.map((m) => `${m.label} ${m.value}`),
      ...project.meceTree.flatMap((node) => [node.branch, ...node.items])
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  const pinId = TRACK_CONFIG[activeTrack]?.pinId;

  return [...filtered].sort((a, b) => {
    if (pinId) {
      if (a.id === pinId && b.id !== pinId) return -1;
      if (b.id === pinId && a.id !== pinId) return 1;
    }
    if (a.featured && !b.featured) return -1;
    if (b.featured && !a.featured) return 1;
    return 0;
  });
}

export function parsePortfolioParams(search: string): TailoredViewParams {
  const params = new URLSearchParams(search);
  const rawTrack = params.get('track') || params.get('focus');
  const track: TrackCategory = isValidTrack(rawTrack) ? rawTrack : 'all';
  const role = (params.get('role') || '').trim().slice(0, 80);
  const org = (params.get('org') || '').trim().slice(0, 80);
  const projectId = (params.get('project') || '').trim();
  const autostart = params.get('autostart') === '1';

  return { track, role, org, projectId, autostart };
}

export function buildTailoredPitchUrl(
  origin: string,
  pathname: string,
  options: { track: TrackCategory; role?: string; org?: string }
): string {
  const params = new URLSearchParams();
  if (options.track && options.track !== 'all') {
    params.set('track', options.track);
  }
  const cleanRole = (options.role || '').trim();
  const cleanOrg = (options.org || '').trim();
  if (cleanRole) {
    params.set('role', cleanRole);
  }
  if (cleanOrg) {
    params.set('org', cleanOrg);
  }
  const queryString = params.toString();
  const normalizedPath = pathname || '/';
  return `${origin}${normalizedPath}${queryString ? `?${queryString}` : ''}`;
}

export function buildFocusPitchUrl(
  origin: string,
  pathname: string,
  options: { focus: TrackCategory; org?: string }
): string {
  const params = new URLSearchParams();
  if (options.focus && options.focus !== 'all') {
    params.set('focus', options.focus);
  }
  const cleanOrg = (options.org || '').trim();
  if (cleanOrg) {
    params.set('org', cleanOrg);
  }
  const queryString = params.toString();
  const normalizedPath = pathname || '/';
  return `${origin}${normalizedPath}${queryString ? `?${queryString}` : ''}`;
}

export function generateExecutiveBriefMarkdown(
  projects: Project[],
  credentials: Credential[],
  activeTrack: TrackCategory,
  customRole?: string,
  customOrg?: string
): string {
  const trackInfo = TRACK_CONFIG[activeTrack];
  const orderedProjects = filterAndOrderProjects(projects, activeTrack, '');

  const lines: string[] = [
    '# Cecil Miller — Executive Consulting & Analytics Brief',
    '',
    `**View:** ${trackInfo.badge}`,
    ...(customRole ? [`**Target Role:** ${customRole}${customOrg ? ` (${customOrg})` : ''}`] : []),
    `**Thesis:** ${trackInfo.headline}`,
    '',
    '## Core Profile',
    '- **Academic:** B.A. Counseling Psychology (4th Year, 2nd Class Upper), Kenyatta University',
    '- **Operations Leadership:** Head of Operations, Betterment Shymalla Movement × Make What Matters Global Incubator (Ashoka & World Studios)',
    '- **Analytics & Engineering:** SQL, BigQuery, Python, Excel Automation, React, TypeScript, Behavioral Research Design',
    '- **Email:** cecilmillerotieno@gmail.com',
    '- **Phone / WhatsApp:** 0792 095 534 / +254 792 095 534',
    '- **LinkedIn:** https://www.linkedin.com/in/cecilmiller-otieno-503574406',
    '',
    '## Selected Case Studies & Systems',
    ''
  ];

  for (const project of orderedProjects) {
    lines.push(`### ${project.title} — ${project.subtitle}`);
    lines.push(`- **Track:** ${project.categoryLabel} (${project.year})`);
    lines.push(`- **Key Metrics:** ${project.metrics.map((m) => `${m.label}: ${m.value}`).join(' | ')}`);
    lines.push(`- **Problem:** ${project.problem}`);
    lines.push(`- **Intervention:** ${project.intervention}`);
    lines.push(`- **Impact:** ${project.impact}`);
    lines.push(`- **Stack & Frameworks:** ${project.stack.join(', ')}`);
    lines.push('');
  }

  lines.push('## Verified Credentials & Recognition', '');
  for (const cred of credentials) {
    lines.push(`- **${cred.type} (${cred.year}):** ${cred.title} — ${cred.org}`);
  }

  return lines.join('\n');
}

export interface ProblemScopeBrief {
  coreHypothesis: string;
  firstDiagnosticMetric: string;
  matchingProofOfWork: string;
  referencedProjectIds: string[];
}

export function buildGroundedProblemScope(
  organization: string,
  problem: string,
  discipline: TrackCategory,
  direction: string
): ProblemScopeBrief {
  const cleanOrg = organization.trim() || 'your team';
  const cleanProblem = problem.trim() || 'fragmented analytics, behavioral drop-off, or operational workflow ambiguity';
  const lower = `${cleanOrg} ${cleanProblem}`.toLowerCase();

  const isDataHeavy =
    discipline === 'data' ||
    /sql|bigquery|data|excel|attrition|analytics|deloitte|kpi|dashboard|survey|metric/.test(lower);
  const isResearchHeavy =
    discipline === 'research' ||
    /psych|behavior|anxiety|retention|cohort|human|research|apa|burnout|engagement/.test(lower);
  const isOpsHeavy =
    discipline === 'strategy' ||
    /ops|operations|incubator|venture|strategy|stakeholder|outreach|drop-off|growth|workflow/.test(lower);

  if (isDataHeavy && !isResearchHeavy) {
    return {
      coreHypothesis: `For ${cleanOrg} (${direction}), "${cleanProblem}" stems primarily from fragmented source schemas and unstandardized diagnostic grouping—delaying root-cause isolation until ingestion hygiene and cohort-level segmentation are automated.`,
      firstDiagnosticMetric:
        'Schema Null-Rate & Segment Variance Ratio — isolating which team or tenure slice accounts for >60% of variance before designing broad interventions.',
      matchingProofOfWork:
        'C.ARCH (interactive SQL/BigQuery studio, automated data cleaning & .XLSX/C-Suite brief export) + Deloitte Data Analytics Job Simulation (forensic data modeling & executive synthesis) + Tradify behavioral telemetry rules.',
      referencedProjectIds: ['c-arch', 'tradify']
    };
  }

  if (isResearchHeavy && !isOpsHeavy) {
    return {
      coreHypothesis: `For ${cleanOrg} (${direction}), "${cleanProblem}" reflects unmeasured behavioral friction and ambiguity strain—meaning structural policy tweaks will underperform until underlying psychological drivers are empirically quantified.`,
      firstDiagnosticMetric:
        'Psychometric Ambiguity-to-Strain Correlation (r) & Weekly Behavioral Adherence Rate across high-variance subgroups.',
      matchingProofOfWork:
        'Kenyatta University Empirical Study on Relational Uncertainty & Relationship Anxiety (APA Chapter 4 statistical tabulation & correlation modeling) + Tradify behavioral lockout architecture + C.ARCH people analytics.',
      referencedProjectIds: ['ku-research', 'c-arch', 'tradify']
    };
  }

  return {
    coreHypothesis: `For ${cleanOrg} (${direction}), "${cleanProblem}" is an operational-behavioral bottleneck: unclear milestone cadences compound cognitive load, requiring a MECE issue-tree split before allocating execution bandwidth.`,
    firstDiagnosticMetric:
      'Week-2 Activation & Milestone Completion SLA (%) segmented by cohort track to separate onboarding confusion from execution tooling friction.',
    matchingProofOfWork:
      'Betterment Shymalla Movement × Make What Matters Global Incubator (Head of Operations, Ashoka & World Studios) + Signal Reach stakeholder framing + Axis OS execution telemetry + Deloitte Simulation.',
    referencedProjectIds: ['bsm-mwm', 'signal-reach', 'axis']
  };
}

export function buildScopeMailtoUrl(
  organization: string,
  problem: string,
  scope: ProblemScopeBrief
): string {
  const cleanOrg = organization.trim() || 'Prospective Organization';
  const cleanProblem = problem.trim() || 'General Portfolio & Problem Scoping Inquiry';
  const subject = `2-Minute Problem Scope — ${cleanOrg}`;
  const body = [
    `Hi Cecil,`,
    '',
    `Organization / Role: ${cleanOrg}`,
    `Problem / Hiring Goal: ${cleanProblem}`,
    '',
    `1) Core Hypothesis:`,
    scope.coreHypothesis,
    '',
    `2) First Diagnostic Metric:`,
    scope.firstDiagnosticMetric,
    '',
    `3) Matching Proof-of-Work:`,
    scope.matchingProofOfWork,
    '',
    `— Sent via Cecil Miller's 2-Minute Problem Scoper`,
    `Email: cecilmillerotieno@gmail.com | Phone / WhatsApp: 0792 095 534 / +254 792 095 534`
  ].join('\n');

  return `mailto:cecilmillerotieno@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

