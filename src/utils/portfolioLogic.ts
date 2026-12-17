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
    '- **Contact:** cecilraini@gmail.com',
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
