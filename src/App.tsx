import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Command, Compass, Download, ArrowUpRight, X, Sparkles,
  Layers, GitBranch, Terminal, Check, Copy, Link2, Search,
  Briefcase, Database, Brain, ChevronRight, ExternalLink,
  Sun, Moon, PanelLeftClose, PanelLeftOpen, BookOpen, Quote
} from 'lucide-react';

// --- TYPES ---
type TrackCategory = 'all' | 'strategy' | 'data' | 'research';
type ThemeMode = 'dark' | 'light';

interface MeceNode {
  branch: string;
  items: string[];
}

interface Project {
  id: string;
  issueTag: string;
  title: string;
  subtitle: string;
  category: Exclude<TrackCategory, 'all'>;
  categoryLabel: string;
  footerTag: string;
  metrics: { label: string; value: string }[];
  problem: string;
  intervention: string;
  impact: string;
  meceTree: MeceNode[];
  stack: string[];
}

// --- PORTFOLIO DATA ---
const PROJECTS: Project[] = [
  {
    id: 'c-arch',
    issueTag: 'FEATURED // PEOPLE ANALYTICS',
    title: 'C.ARCH — Consulting Architecture & People Analytics',
    subtitle: 'Diagnostic workforce telemetry engine pairing MECE issue trees with BigQuery retention modeling.',
    category: 'data',
    categoryLabel: 'Data & AI Systems',
    footerTag: 'SQL / BIGQUERY + PYTHON',
    metrics: [
      { label: 'Attrition Delta', value: '-18.4%' },
      { label: 'Org Velocity', value: '94.2' },
      { label: 'ADKAR Index', value: '4.6 / 5' }
    ],
    problem: 'Organizational and people datasets often arrive fragmented across messy spreadsheets, delaying executive decision-making and hypothesis testing.',
    intervention: 'Architected an end-to-end analytics web workbench featuring automated data cleaning, upload protocol diagnostics, an interactive SQL/BigQuery studio, MECE grouping, and multi-tab Excel/executive brief exports.',
    impact: 'Compresses raw survey and HR/operational dataset cleanup into structured, board-ready consulting deliverables in minutes.',
    meceTree: [
      { branch: '1. Data Hygiene & Ingestion', items: ['Schema validation & null-handling', 'Upload protocol advisory', 'Multi-file reconciliation'] },
      { branch: '2. Analytical Modeling', items: ['Interactive SQL & BigQuery studio', 'Excel formula builder (XLOOKUP/SUMIFS)', 'What-if scenario simulation'] },
      { branch: '3. Executive Synthesis', items: ['MECE issue-tree structuring', 'Automated C-suite narrative brief', 'Formatted multi-tab workbook export'] }
    ],
    stack: ['Python', 'Streamlit', 'React', 'Google AI Studio', 'SQL / BigQuery', 'Excel Automation']
  },
  {
    id: 'bsm-mwm',
    issueTag: 'VENTURE OPS // ASHOKA × WORLD STUDIOS',
    title: 'Betterment Shymalla Movement (BSM) × Make What Matters',
    subtitle: 'Youth entrepreneurship operations inside the Ashoka & World Studios Global Incubator.',
    category: 'strategy',
    categoryLabel: 'Strategy & Ops',
    footerTag: 'HEAD OF OPERATIONS',
    metrics: [
      { label: 'Role', value: 'Head of Operations' },
      { label: 'Incubator', value: '6-Month Cohort' },
      { label: 'Focus', value: 'Entrepreneurship' }
    ],
    problem: 'Scaling youth holistic wellness and grassroots entrepreneurship requires structured operational workflows and measurable venture milestones.',
    intervention: 'Leading operational execution alongside founder Wendy Shymalla within the 6-month Make What Matters Global Incubator by World Studios and Ashoka, spearheading the entrepreneurship challenge space.',
    impact: 'Translating behavioral insight and structured strategy frameworks (ADKAR, Pyramid Principle) into repeatable venture playbooks for young founders.',
    meceTree: [
      { branch: '1. Venture Readiness', items: ['Founder mindset & behavioral resilience', 'Problem-solution fit diagnostics'] },
      { branch: '2. Operational Cadence', items: ['Sprint governance & milestone tracking', 'Stakeholder & mentor alignment'] },
      { branch: '3. Ecosystem Scale', items: ['Ashoka & World Studios incubator deliverables', 'Community replication model'] }
    ],
    stack: ['Prosci ADKAR', 'McKinsey 7S', 'Operations Strategy', 'Program Design']
  },
  {
    id: 'tradify',
    issueTag: 'FINTECH // SIMULATOR',
    title: 'Tradify',
    subtitle: 'ICT technical market analysis and trading workbench simulator.',
    category: 'data',
    categoryLabel: 'Data & AI Systems',
    footerTag: 'KILLZONE & NEWS LOCKOUTS',
    metrics: [
      { label: 'Framework', value: 'ICT Structure' },
      { label: 'Safeguard', value: 'News Lockout' },
      { label: 'Mode', value: 'Blind Replay' }
    ],
    problem: 'Discretionary traders suffer from emotional bias, hindsight distortion, and overtrading outside high-probability liquidity windows.',
    intervention: 'Built a behavioral-first trading workbench featuring blind bar replay, automated session/news lockouts, interactive Practice Lab tutorials, and expectancy/drawdown telemetry.',
    impact: 'Enforces disciplined rule execution and structured post-trade psychological review across major FX pairs.',
    meceTree: [
      { branch: '1. Behavioral Guardrails', items: ['Killzone & high-impact news lockouts', 'Pre-trade checklist gating'] },
      { branch: '2. Technical Execution', items: ['Blind historical candle replay', 'Manual markup & TP/SL risk metrics'] },
      { branch: '3. Skill Acquisition', items: ['5 interactive Practice Lab modules', 'AI sidebar mentor & glossary'] }
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Lightweight Charts', 'Google AI Studio']
  },
  {
    id: 'axis',
    issueTag: 'BEHAVIORAL OS',
    title: 'Axis',
    subtitle: 'Broadsheet-style personal command center for academic scheduling, habits, and portfolio management.',
    category: 'strategy',
    categoryLabel: 'Strategy & Ops',
    footerTag: 'FIREBASE + WORKSPACE',
    metrics: [
      { label: 'Design', value: 'Broadsheet' },
      { label: 'Tracking', value: 'Habits & CV' },
      { label: 'Sync', value: 'Cloud Live' }
    ],
    problem: 'Managing fourth-year university coursework, consulting builds, and daily high-output work sprints across disconnected apps creates cognitive drag.',
    intervention: 'Engineered a unified broadsheet-inspired command center integrating academic timetables (APS 408–431), habit streaks, mental-dump task triage, and portfolio/CV tracking.',
    impact: 'Centralizes daily execution and cognitive bandwidth allocation in a single distraction-free interface.',
    meceTree: [
      { branch: '1. Time & Academic Control', items: ['Physical & online class sync', 'Deep-work sprint allocation'] },
      { branch: '2. Cognitive Offloading', items: ['Rapid mental-dump parser', 'Priority & habit telemetry'] },
      { branch: '3. Career Assets', items: ['Live CV & deliverable tracker', 'Cloud sync via Firebase'] }
    ],
    stack: ['React', 'Tailwind CSS', 'Firebase Auth & Firestore', 'Google AI Studio']
  },
  {
    id: 'signal-reach',
    issueTag: 'AI OUTREACH ENGINE',
    title: 'Signal Reach',
    subtitle: 'Automated stakeholder mapping and tailored outreach engine.',
    category: 'strategy',
    categoryLabel: 'Strategy & Ops',
    footerTag: 'PYTHON + AI STUDIO',
    metrics: [
      { label: 'Input', value: 'Venture Brief' },
      { label: 'Targeting', value: 'Persona Map' },
      { label: 'Framing', value: 'Pyramid Logic' }
    ],
    problem: 'Generic cold outreach fails because decision-makers evaluate initiatives through distinct institutional incentives.',
    intervention: 'Developed an outreach distribution app that ingests project summaries, maps relevant stakeholder archetypes, and generates tailored, high-signal communication drafts.',
    impact: 'Accelerates partnership, mentorship, and graduate recruitment outreach with psychology-backed framing.',
    meceTree: [
      { branch: '1. Context Ingestion', items: ['Core value proposition extraction', 'Proof-point indexing'] },
      { branch: '2. Stakeholder Matrix', items: ['Decision-maker role mapping', 'Incentive & pain-point alignment'] },
      { branch: '3. Message Calibration', items: ['Pyramid Principle structuring', 'Channel-specific tone adaptation'] }
    ],
    stack: ['Google AI Studio', 'Prompt Architecture', 'Behavioral Framing']
  },
  {
    id: 'ku-research',
    issueTag: 'EMPIRICAL RESEARCH // KENYATTA UNIVERSITY',
    title: 'Relational Uncertainty & Relationship Anxiety Study',
    subtitle: 'Quantitative behavioral investigation and APA Chapter Four statistical analysis (Group 15).',
    category: 'research',
    categoryLabel: 'Behavioral Research',
    footerTag: 'APA QUANTITATIVE ANALYSIS',
    metrics: [
      { label: 'Institution', value: 'Kenyatta Univ.' },
      { label: 'Standing', value: '2nd Upper' },
      { label: 'Method', value: 'APA Quantitative' }
    ],
    problem: 'Ambiguity in interpersonal commitments drives measurable cognitive and emotional strain among university cohorts.',
    intervention: 'Co-led empirical behavioral research examining the statistical association between relational uncertainty and relationship anxiety among university students, authoring full APA Chapter Four statistical findings.',
    impact: 'Demonstrates rigorous psychometric measurement, hypothesis testing, and quantitative behavioral interpretation applicable to organizational people analytics.',
    meceTree: [
      { branch: '1. Psychometric Design', items: ['Validated uncertainty & anxiety scales', 'University cohort sampling'] },
      { branch: '2. Statistical Analysis', items: ['Correlation & regression testing', 'APA Chapter 4 data tabulation'] },
      { branch: '3. Behavioral Implications', items: ['Attachment & ambiguity mechanisms', 'Counseling & organizational parallels'] }
    ],
    stack: ['Quantitative Survey Design', 'Statistical Analysis', 'APA Research', 'Counseling Psychology']
  }
];

const CREDENTIALS = [
  {
    type: 'Empirical Research',
    title: 'Relational Uncertainty & Relationship Anxiety Among University Students',
    meta: 'Kenyatta University, APA Quantitative Analysis'
  },
  {
    type: 'Certification',
    title: 'Deloitte Data Analytics Job Simulation',
    meta: 'Verified Completion'
  },
  {
    type: 'Venture & Leadership',
    title: 'Head of Operations — Betterment Shymalla Movement',
    meta: 'Ashoka & World Studios'
  },
  {
    type: 'Speaking',
    title: 'Featured Guest — The Comrade Clubhouse Podcast at iHUB Nairobi',
    meta: 'iHUB Nairobi'
  }
];

const TRACK_CONFIG: Record<TrackCategory, { edition: string; headline: string; pullQuote: string; pinId?: string }> = {
  all: {
    edition: 'EDITION 01 // OBSIDIAN HORIZON',
    headline: 'Designing resilient human systems from Nairobi to the global stage.',
    pullQuote: '“The highest-leverage consulting happens where empirical human behavior meets structured analytical tooling.”'
  },
  strategy: {
    edition: 'EDITION 02 // STRATEGY & OPS',
    headline: 'Structuring ambiguous operational challenges into scalable human systems.',
    pullQuote: '“Frameworks like MECE and ADKAR only create value when translated into daily operational cadence.”',
    pinId: 'bsm-mwm'
  },
  data: {
    edition: 'EDITION 03 // PEOPLE ANALYTICS',
    headline: 'Turning messy behavioral and operational data into C-suite clarity.',
    pullQuote: '“Raw spreadsheets are noise; structured SQL, BigQuery, and hypothesis-driven modeling turn them into executive conviction.”',
    pinId: 'c-arch'
  },
  research: {
    edition: 'EDITION 04 // BEHAVIORAL SCIENCE',
    headline: 'Applying empirical psychology and quantitative rigor to human decision-making.',
    pullQuote: '“Understanding relational uncertainty and cognitive load in the lab directly informs how we design resilient workplaces.”',
    pinId: 'ku-research'
  }
};

const HERO_SKYLINE_IMAGE = '/assets/aistudio/nairobi-skyline_6827cdbe.jpg';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTrack, setActiveTrack] = useState<TrackCategory>('all');
  const [targetOrg, setTargetOrg] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [drawerTab, setDrawerTab] = useState<'brief' | 'mece' | 'stack'>('brief');
  const [cmdOpen, setCmdOpen] = useState(false);

  // Interactive Guided Tour State
  const [tourStep, setTourStep] = useState<number | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const dossierRef = useRef<HTMLElement>(null);
  const flagshipRef = useRef<HTMLElement>(null);
  const credentialsRef = useRef<HTMLElement>(null);

  // Command Palette States
  const [aiQuery, setAiQuery] = useState('');
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [pitchFocus, setPitchFocus] = useState<TrackCategory>('data');
  const [pitchOrgInput, setPitchOrgInput] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [briefCopied, setBriefCopied] = useState(false);

  const isDark = theme === 'dark';

  // Interactive Tour Steps with Real Viewport Scrolling & Drawer Automation
  const TOUR_STEPS = [
    {
      id: 'hero',
      title: '01 // Cover Thesis & Positioning',
      body: 'CecilMiller bridges a 4th-year B.A. in Counseling Psychology (Kenyatta University) with BigQuery people analytics and AI-native prototyping.',
      ref: heroRef,
      action: () => setSelectedProject(null)
    },
    {
      id: 'dossier',
      title: '02 // Executive Dossier (CMO-26)',
      body: 'At-a-glance consulting telemetry: Head of Ops @ Betterment Shymalla Movement (Ashoka × World Studios), MECE/ADKAR frameworks, and Python/SQL stack.',
      ref: dossierRef,
      action: () => setSelectedProject(null)
    },
    {
      id: 'flagship',
      title: '03 // Interactive MECE Architecture',
      body: 'Each card opens a slide-over dossier. Here is C.ARCH’s live MECE issue tree—switch tabs to inspect the Executive Brief or Tech Stack.',
      ref: flagshipRef,
      action: () => {
        setSelectedProject(PROJECTS[0]);
        setDrawerTab('mece');
      }
    },
    {
      id: 'credentials',
      title: '04 // Research, Credentials & Speaking',
      body: 'Backed by APA quantitative research at Kenyatta University, Deloitte Data Analytics certification, and podcast speaking at iHUB Nairobi.',
      ref: credentialsRef,
      action: () => setSelectedProject(null)
    }
  ];

  useEffect(() => {
    if (tourStep === null) return;
    const current = TOUR_STEPS[tourStep];
    if (current?.action) current.action();
    if (current?.ref?.current) {
      current.ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [tourStep]);

  // Parse URL parameters (?focus=data&org=Deloitte)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const focusParam = params.get('focus') as TrackCategory | null;
    const orgParam = params.get('org');
    if (focusParam && ['all', 'strategy', 'data', 'research'].includes(focusParam)) {
      setActiveTrack(focusParam);
    }
    if (orgParam) setTargetOrg(orgParam);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
        setSelectedProject(null);
        setTourStep(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const displayedProjects = useMemo(() => {
    const pinId = TRACK_CONFIG[activeTrack].pinId;
    let list =
      activeTrack === 'all'
        ? [...PROJECTS]
        : PROJECTS.filter((p) => p.category === activeTrack || p.id === 'c-arch');

    if (pinId) {
      list.sort((a, b) => (a.id === pinId ? -1 : b.id === pinId ? 1 : 0));
    }
    return list;
  }, [activeTrack]);

  const generatedPitchUrl = useMemo(() => {
    const base = window.location.origin + window.location.pathname;
    const params = new URLSearchParams();
    if (pitchFocus !== 'all') params.set('focus', pitchFocus);
    if (pitchOrgInput.trim()) params.set('org', pitchOrgInput.trim());
    const qs = params.toString();
    return qs ? `${base}?${qs}` : base;
  }, [pitchFocus, pitchOrgInput]);

  const handleCopyPitchLink = () => {
    navigator.clipboard.writeText(generatedPitchUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleDownloadExecutiveBrief = () => {
    const summary = `CECILMILLER OTIENO — EXECUTIVE DOSSIER (${TRACK_CONFIG[activeTrack].edition})
Location: Nairobi, Kenya | Education: B.A. Counseling Psychology (4th Yr, Kenyatta University)
Role: Head of Operations, Betterment Shymalla Movement (Make What Matters Global Incubator - Ashoka & World Studios)
Frameworks: MECE, Pyramid Principle, Issue Trees, McKinsey 7S, Prosci ADKAR
Technical Stack: Python, SQL/BigQuery, Advanced Excel (XLOOKUP, SUMIFS, PivotTables), Tableau, Google AI Studio

FLAGSHIP WORK:
${displayedProjects.map((p) => `• ${p.title}: ${p.subtitle}`).join('\n')}
`;
    navigator.clipboard.writeText(summary);
    setBriefCopied(true);
    setTimeout(() => setBriefCopied(false), 2500);
  };

  const handleAskDossier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;
    setAiLoading(true);
    setAiAnswer(null);

    const q = aiQuery.toLowerCase();
    let reply = '';
    if (q.includes('sql') || q.includes('excel') || q.includes('data') || q.includes('c.arch')) {
      reply =
        'CecilMiller combines SQL/BigQuery, Python, Tableau, and advanced Excel (XLOOKUP, SUMIFS, PivotTables, Slicers) inside C.ARCH—a consulting analytics workbench that cleans raw datasets, runs what-if simulations, and exports C-suite briefs. Verified via his Deloitte Data Analytics simulation.';
    } else if (q.includes('psych') || q.includes('research') || q.includes('counseling')) {
      reply =
        'As a 4th-year B.A. Counseling Psychology student at Kenyatta University (Second Class Upper), Cecil applies behavioral science and empirical quantitative research (APA Chapter 4 statistical analysis on relational uncertainty & anxiety) to people analytics, organizational change (ADKAR), and user behavior.';
    } else if (q.includes('lead') || q.includes('ops') || q.includes('bsm') || q.includes('consulting')) {
      reply =
        'As Head of Operations at Betterment Shymalla Movement (BSM), Cecil leads the entrepreneurship challenge space in the 6-month Make What Matters Global Incubator by World Studios & Ashoka, applying MECE, Pyramid Principle, and McKinsey 7S frameworks.';
    } else {
      reply =
        'CecilMiller Otieno operates at the intersection of Counseling Psychology, management consulting frameworks (MECE, Pyramid Principle, ADKAR), and AI-enabled analytics tools (C.ARCH, Tradify, Axis)—based in Nairobi and open to graduate consulting and people analytics roles.';
    }
    setTimeout(() => {
      setAiAnswer(reply);
      setAiLoading(false);
    }, 250);
  };

  const serifStyle = { fontFamily: "'Playfair Display', 'Times New Roman', Georgia, serif" };
  const activeTourId = tourStep !== null ? TOUR_STEPS[tourStep]?.id : null;

  // Dual Theme Tokens: Obsidian Horizon (Dark) vs. Archival Newsprint (Light)
  const bgMain = isDark ? 'bg-[#050505] text-[#F3F4F6]' : 'bg-[#FAF8F5] text-[#111827]';
  const bgSidebar = isDark ? 'bg-[#090B0D] border-[#1F2428]' : 'bg-[#F3EFEA] border-[#D6D1C7]';
  const bgCard = isDark ? 'bg-[#0E1012] border-[#1F2428]' : 'bg-[#FFFFFF] border-[#D6D1C7] shadow-sm';
  const textMuted = isDark ? 'text-[#9CA3AF]' : 'text-[#4B5563]';
  const borderRule = isDark ? 'border-[#1F2428]' : 'border-[#D6D1C7]';
  const accentText = isDark ? 'text-[#10B981]' : 'text-[#047857]';
  const accentBg = isDark ? 'bg-[#10B981]' : 'bg-[#047857]';

  return (
    <div className={`min-h-screen flex transition-colors duration-300 ${bgMain}`}>
      {/* COLLAPSIBLE LEFT SIDEBAR */}
      <aside
        className={`sticky top-0 h-screen z-30 border-r flex flex-col justify-between transition-all duration-300 shrink-0 ${bgSidebar} ${
          sidebarOpen ? 'w-64' : 'w-16'
        }`}
      >
        <div className="p-4 space-y-5">
          {/* Masthead + Collapse Button */}
          <div className="flex items-center justify-between">
            {sidebarOpen ? (
              <div>
                <button
                  onClick={() => {
                    setActiveTrack('all');
                    setTargetOrg('');
                  }}
                  style={serifStyle}
                  className="text-2xl font-bold tracking-tight"
                >
                  CMO<span className={accentText}>.</span>
                </button>
                <div className={`text-[10px] font-mono tracking-widest uppercase ${textMuted}`}>
                  OBSIDIAN HORIZON // 26
                </div>
              </div>
            ) : (
              <button
                onClick={() => setActiveTrack('all')}
                style={serifStyle}
                className="text-xl font-bold mx-auto"
              >
                C<span className={accentText}>.</span>
              </button>
            )}

            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={`p-1.5 rounded-lg border ${borderRule} hover:border-[#10B981] transition-colors ${
                !sidebarOpen ? 'mx-auto mt-2' : ''
              }`}
              title={sidebarOpen ? 'Collapse Sidebar' : 'Expand Sidebar'}
            >
              {sidebarOpen ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
            </button>
          </div>

          {/* Dedicated Light / Dark Mode Toggle */}
          <button
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className={`w-full flex items-center justify-center gap-2 py-2 px-2.5 rounded-lg border ${borderRule} ${
              isDark ? 'bg-[#14171A] hover:border-[#10B981]' : 'bg-white hover:border-[#047857]'
            } text-xs font-mono transition-all`}
            title="Switch Light / Dark Editorial Theme"
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                {sidebarOpen && <span>Newsprint Light</span>}
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#047857] shrink-0" />
                {sidebarOpen && <span>Obsidian Dark</span>}
              </>
            )}
          </button>

          {/* Editorial Sections Navigation */}
          <div className="space-y-1.5 pt-1">
            {sidebarOpen && (
              <div className={`text-[10px] font-mono uppercase tracking-wider px-2 pb-1 ${textMuted}`}>
                Portfolio Sections
              </div>
            )}
            {(
              [
                { id: 'all', label: 'All Systems', icon: BookOpen },
                { id: 'strategy', label: 'Consulting & Ops', icon: Briefcase },
                { id: 'data', label: 'Data & AI Apps', icon: Database },
                { id: 'research', label: 'Behavioral Research', icon: Brain }
              ] as { id: TrackCategory; label: string; icon: any }[]
            ).map((item) => {
              const Icon = item.icon;
              const active = activeTrack === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTrack(item.id)}
                  className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-xs font-medium transition-all ${
                    active
                      ? isDark
                        ? 'bg-[#06281E] text-[#10B981] border border-[#10B981]'
                        : 'bg-[#047857] text-white'
                      : `${textMuted} hover:opacity-100`
                  }`}
                  title={item.label}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {sidebarOpen && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Interactive Controls */}
        <div className={`p-4 border-t ${borderRule} space-y-2`}>
          <button
            onClick={() => setTourStep(0)}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg border ${borderRule} text-xs font-mono hover:border-[#10B981] transition-all`}
            title="Start Interactive Guided Tour"
          >
            <Compass className={`w-4 h-4 shrink-0 ${accentText}`} />
            {sidebarOpen && <span>Guided Tour</span>}
          </button>

          <button
            onClick={() => setCmdOpen(true)}
            className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg border ${borderRule} text-xs font-mono hover:border-[#10B981] transition-all`}
            title="Open Command Center & Dynamic Pitch Link Generator"
          >
            <span className="flex items-center gap-2.5">
              <Command className={`w-4 h-4 shrink-0 ${accentText}`} />
              {sidebarOpen && <span>Pitch & AI</span>}
            </span>
            {sidebarOpen && <span className={`text-[10px] ${accentText}`}>⌘K</span>}
          </button>
        </div>
      </aside>

      {/* MAIN WORKSPACE */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Floating Status Bar */}
        <header className={`sticky top-0 z-20 border-b ${borderRule} backdrop-blur-md ${isDark ? 'bg-[#050505]/90' : 'bg-[#FAF8F5]/90'}`}>
          <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 px-3 py-1 rounded-full border border-[#1F2428]/50 text-[11px] font-mono">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span className={textMuted}>NAIROBI, KE // OPEN TO ROLES</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleDownloadExecutiveBrief}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded text-xs font-mono border transition-all ${
                  isDark
                    ? 'bg-[#0E1012] border-[#1F2428] text-[#9CA3AF] hover:text-white hover:border-[#10B981]'
                    : 'bg-white border-[#D6D1C7] text-[#374151] hover:border-[#047857]'
                }`}
              >
                {briefCopied ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Download className="w-3.5 h-3.5 text-[#10B981]" />}
                <span>{briefCopied ? 'Brief Copied' : 'Copy Brief'}</span>
              </button>

              <a
                href="mailto:cecilmiller10@gmail.com"
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded text-xs font-medium border transition-all ${
                  isDark
                    ? 'bg-[#06281E] border-[#10B981] text-white hover:bg-[#10B981] hover:text-[#002113]'
                    : 'bg-[#047857] border-[#047857] text-white hover:opacity-90'
                }`}
              >
                Get in Touch
              </a>
            </div>
          </div>
        </header>

        {/* FULL-BLEED ATMOSPHERIC HERO SECTION */}
        <section
          ref={heroRef}
          className={`relative w-full border-b ${borderRule} overflow-hidden transition-all duration-300 ${
            activeTourId === 'hero' ? 'ring-2 ring-[#10B981]' : ''
          }`}
        >
          {activeTrack === 'all' && (
            <>
              <img
                src={HERO_SKYLINE_IMAGE}
                alt="Nairobi skyline"
                className={`absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none transition-opacity duration-500 ${
                  isDark ? 'opacity-45' : 'opacity-15'
                }`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: isDark
                    ? 'linear-gradient(115deg, rgba(5,5,5,0.92) 0%, rgba(6,40,30,0.52) 52%, rgba(5,5,5,0.78) 100%)'
                    : 'linear-gradient(115deg, rgba(250,248,245,0.94) 0%, rgba(250,248,245,0.82) 55%, rgba(243,239,234,0.88) 100%)'
                }}
              />
            </>
          )}

          <div className="relative z-10 max-w-6xl mx-auto px-6 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8 flex flex-col gap-5">
              {targetOrg && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#10B981]/15 border border-[#10B981]/40 text-xs font-mono text-[#10B981] w-fit">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>TAILORED FOR: {targetOrg.toUpperCase()}</span>
                </div>
              )}

              <span className={`font-mono text-xs uppercase tracking-wider font-semibold ${accentText}`}>
                {TRACK_CONFIG[activeTrack].edition}
              </span>

              <h1 style={serifStyle} className="text-4xl sm:text-5xl lg:text-[52px] font-bold leading-[1.1] tracking-tight">
                {TRACK_CONFIG[activeTrack].headline}
              </h1>

              <p className={`text-base sm:text-lg max-w-2xl leading-relaxed ${isDark ? 'text-[#E5E7EB]' : 'text-[#374151]'}`}>
                <span style={serifStyle} className={`float-left text-5xl font-bold leading-none mr-3 mt-1 ${accentText}`}>
                  C
                </span>
                ecilMiller Otieno — Behavioral Systems Architect &amp; Strategy Consultant. Combining Kenyatta University Counseling Psychology with BigQuery people analytics and AI-native rapid prototyping.
              </p>

              <blockquote
                style={serifStyle}
                className={`border-l-2 pl-4 italic text-sm sm:text-base ${
                  isDark ? 'border-[#10B981] text-[#9CA3AF]' : 'border-[#047857] text-[#4B5563]'
                }`}
              >
                {TRACK_CONFIG[activeTrack].pullQuote}
              </blockquote>
            </div>

            {/* Executive Dossier Card */}
            <aside
              ref={dossierRef}
              className={`lg:col-span-4 rounded-xl border p-6 flex flex-col gap-4 backdrop-blur-md transition-all duration-300 ${
                isDark ? 'bg-[#050505]/90 border-[#1F2428]' : 'bg-white/95 border-[#D6D1C7] shadow-md'
              } ${activeTourId === 'dossier' ? 'ring-2 ring-[#10B981]' : ''}`}
            >
              <header className={`flex items-center justify-between border-b ${borderRule} pb-3`}>
                <h2 style={serifStyle} className="text-xl font-semibold">Executive Dossier</h2>
                <span className={`font-mono text-xs font-semibold ${accentText}`}>CMO-26</span>
              </header>

              <dl className="flex flex-col gap-3 text-xs font-mono">
                <div className={`flex flex-col gap-0.5 border-b ${borderRule} pb-2.5`}>
                  <dt className={`uppercase ${textMuted}`}>Focus</dt>
                  <dd className="text-sm">Human Capital &amp; Strategy</dd>
                </div>
                <div className={`flex flex-col gap-0.5 border-b ${borderRule} pb-2.5`}>
                  <dt className={`uppercase ${textMuted}`}>Frameworks</dt>
                  <dd className="text-sm">MECE, Pyramid Principle, ADKAR</dd>
                </div>
                <div className={`flex flex-col gap-0.5 border-b ${borderRule} pb-2.5`}>
                  <dt className={`uppercase ${textMuted}`}>Stack</dt>
                  <dd className="text-sm">Python, SQL/BigQuery, Excel, AI Studio</dd>
                </div>
                <div className="flex flex-col gap-0.5">
                  <dt className={`uppercase ${textMuted}`}>Current Role</dt>
                  <dd className={`text-sm font-semibold ${accentText}`}>Head of Ops, Betterment Shymalla Movement</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        {/* MAIN CONTENT */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 flex flex-col gap-16">
          {/* Flagship Systems Bento Grid */}
          <section
            ref={flagshipRef}
            className={`flex flex-col gap-8 rounded-xl transition-all duration-300 ${
              activeTourId === 'flagship' ? 'ring-2 ring-[#10B981] p-4' : ''
            }`}
          >
            <div className="flex items-baseline justify-between gap-4">
              <h2 style={serifStyle} className="text-3xl sm:text-4xl font-bold">Flagship Systems</h2>
              <span className={`font-mono text-xs ${textMuted}`}>{displayedProjects.length} ACTIVE WORKBENCHES</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {displayedProjects.map((project, idx) => {
                const isCArchHero = project.id === 'c-arch' && idx === 0;

                if (isCArchHero) {
                  return (
                    <article
                      key={project.id}
                      onClick={() => {
                        setSelectedProject(project);
                        setDrawerTab('brief');
                      }}
                      className={`lg:col-span-2 cursor-pointer rounded-xl border p-6 lg:p-8 flex flex-col gap-6 transition-all hover:border-[#10B981] ${bgCard}`}
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-5 flex flex-col gap-4">
                          <span className={`font-mono text-xs font-semibold ${accentText}`}>{project.issueTag}</span>
                          <h3 style={serifStyle} className="text-2xl font-bold">{project.title}</h3>
                          <p className={`text-sm leading-relaxed ${textMuted}`}>{project.subtitle}</p>
                          <div>
                            <span
                              className={`inline-flex items-center gap-2 px-4 py-2 rounded border text-xs font-mono ${
                                isDark
                                  ? 'bg-[#14171A] border-[#1F2428] text-[#10B981]'
                                  : 'bg-[#FAF8F5] border-[#D6D1C7] text-[#047857]'
                              }`}
                            >
                              Inspect Architecture →
                            </span>
                          </div>
                        </div>

                        {/* Embedded Telemetry + SQL Query Preview (From Stitch) */}
                        <div className={`lg:col-span-7 rounded-lg border p-5 flex flex-col gap-4 ${isDark ? 'bg-[#050505] border-[#1F2428]' : 'bg-[#FAF8F5] border-[#D6D1C7]'}`}>
                          <div className="grid grid-cols-3 gap-3">
                            {project.metrics.map((m) => (
                              <div key={m.label} className={`rounded border p-3 flex flex-col gap-1 ${bgCard}`}>
                                <span className={`font-mono text-[11px] ${textMuted}`}>{m.label}</span>
                                <span className={`font-mono text-lg font-bold ${m.label === 'Attrition Delta' ? accentText : ''}`}>
                                  {m.value}
                                </span>
                              </div>
                            ))}
                          </div>
                          <code className={`font-mono text-xs rounded border p-3 overflow-x-auto ${bgCard} ${textMuted}`}>
                            SELECT dept_id, ROUND(AVG(engagement_z), 2) AS cohesion_score FROM people_ops.cohort_signals GROUP BY 1;
                          </code>
                        </div>
                      </div>
                    </article>
                  );
                }

                return (
                  <article
                    key={project.id}
                    onClick={() => {
                      setSelectedProject(project);
                      setDrawerTab('brief');
                    }}
                    className={`group cursor-pointer h-full rounded-xl border p-6 flex flex-col justify-between gap-4 transition-all hover:border-[#10B981] ${bgCard}`}
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className={`font-mono text-xs font-semibold ${accentText}`}>{project.issueTag}</span>
                        <ArrowUpRight className={`w-4 h-4 ${textMuted} group-hover:text-[#10B981]`} />
                      </div>
                      <h3 style={serifStyle} className="text-xl font-bold group-hover:text-[#10B981] transition-colors">
                        {project.title}
                      </h3>
                      <p className={`text-sm leading-relaxed ${textMuted}`}>{project.subtitle}</p>
                    </div>
                    <span className={`font-mono text-xs pt-3 border-t ${borderRule} ${textMuted}`}>
                      {project.footerTag}
                    </span>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Research, Credentials & Speaking */}
          <section
            ref={credentialsRef}
            className={`flex flex-col gap-4 rounded-xl transition-all duration-300 ${
              activeTourId === 'credentials' ? 'ring-2 ring-[#10B981] p-4' : ''
            }`}
          >
            <h2 style={serifStyle} className="text-3xl sm:text-4xl font-bold">Research, Credentials &amp; Speaking</h2>
            <div className={`border-t ${borderRule}`}>
              {CREDENTIALS.map((c, idx) => (
                <div key={idx} className={`py-4 border-b ${borderRule} flex flex-wrap items-center justify-between gap-2`}>
                  <span className={`font-mono text-xs font-semibold ${accentText}`}>{c.type}</span>
                  <span className="text-sm sm:text-base font-medium">{c.title}</span>
                  <span className={`font-mono text-xs ${textMuted}`}>{c.meta}</span>
                </div>
              ))}
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className={`border-t ${borderRule} py-5 px-6`}>
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <nav className="flex items-center gap-6 text-xs font-medium">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className={`${textMuted} hover:text-[#10B981]`}>LinkedIn</a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className={`${textMuted} hover:text-[#10B981]`}>GitHub</a>
              <a href="mailto:cecilmiller10@gmail.com" className={`${textMuted} hover:text-[#10B981]`}>Email</a>
            </nav>
            <p className={`font-mono text-xs ${textMuted}`}>OFF-AXIS // TEPACHE BREWING · CONSCIOUS RAP WRITING · CHESS.COM</p>
          </div>
        </footer>
      </div>

      {/* SLIDE-OVER ARCHITECTURAL DOSSIER DRAWER */}
      {selectedProject && (
        <div className="fixed inset-0 z-40 flex justify-end bg-black/70 backdrop-blur-xs">
          <div className={`w-full max-w-xl border-l ${borderRule} h-full overflow-y-auto p-6 sm:p-8 flex flex-col justify-between shadow-2xl ${isDark ? 'bg-[#0A0C0E] text-white' : 'bg-[#FAF8F5] text-[#111827]'}`}>
            <div className="space-y-6">
              <div className={`flex items-start justify-between gap-4 border-b ${borderRule} pb-4`}>
                <div>
                  <span className={`text-xs font-mono uppercase font-semibold ${accentText}`}>
                    {selectedProject.issueTag}
                  </span>
                  <h3 style={serifStyle} className="text-2xl sm:text-3xl font-bold mt-1">
                    {selectedProject.title}
                  </h3>
                  <p className={`text-sm mt-1 ${textMuted}`}>{selectedProject.subtitle}</p>
                </div>
                <button onClick={() => setSelectedProject(null)} className={`p-2 rounded-lg border ${borderRule}`}>
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Interactive Sub-Tabs */}
              <div className={`grid grid-cols-3 gap-1.5 p-1 rounded-lg border ${borderRule} font-mono text-xs`}>
                <button
                  onClick={() => setDrawerTab('brief')}
                  className={`py-2 px-2 rounded flex items-center justify-center gap-1.5 ${
                    drawerTab === 'brief' ? `${accentBg} text-white` : textMuted
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>01. Brief</span>
                </button>
                <button
                  onClick={() => setDrawerTab('mece')}
                  className={`py-2 px-2 rounded flex items-center justify-center gap-1.5 ${
                    drawerTab === 'mece' ? `${accentBg} text-white` : textMuted
                  }`}
                >
                  <GitBranch className="w-3.5 h-3.5" />
                  <span>02. MECE Tree</span>
                </button>
                <button
                  onClick={() => setDrawerTab('stack')}
                  className={`py-2 px-2 rounded flex items-center justify-center gap-1.5 ${
                    drawerTab === 'stack' ? `${accentBg} text-white` : textMuted
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>03. Stack</span>
                </button>
              </div>

              {drawerTab === 'brief' && (
                <div className="space-y-4 text-sm leading-relaxed">
                  <div className={`p-4 rounded-lg border ${bgCard} space-y-1`}>
                    <div className={`text-xs font-mono uppercase ${textMuted}`}>01 // The Bottleneck</div>
                    <p>{selectedProject.problem}</p>
                  </div>
                  <div className={`p-4 rounded-lg border ${bgCard} space-y-1`}>
                    <div className={`text-xs font-mono uppercase ${accentText}`}>02 // System Intervention</div>
                    <p>{selectedProject.intervention}</p>
                  </div>
                  <div className={`p-4 rounded-lg border ${isDark ? 'bg-[#06281E] border-[#10B981]/40' : 'bg-[#047857]/10 border-[#047857]/30'} space-y-1`}>
                    <div className={`text-xs font-mono uppercase font-semibold ${accentText}`}>03 // Outcome & Leverage</div>
                    <p className="font-medium">{selectedProject.impact}</p>
                  </div>
                </div>
              )}

              {drawerTab === 'mece' && (
                <div className="space-y-4">
                  <p className={`text-xs font-mono ${textMuted}`}>
                    MUTUALLY EXCLUSIVE, COLLECTIVELY EXHAUSTIVE (MECE) ISSUE TREE:
                  </p>
                  {selectedProject.meceTree.map((node, i) => (
                    <div key={i} className={`p-4 rounded-lg border ${bgCard} space-y-2`}>
                      <div className={`text-xs font-mono font-bold ${accentText}`}>{node.branch}</div>
                      <ul className={`space-y-1.5 pl-3 border-l ${borderRule}`}>
                        {node.items.map((leaf, j) => (
                          <li key={j} className="text-xs flex items-center gap-2">
                            <ChevronRight className={`w-3 h-3 ${accentText}`} />
                            <span>{leaf}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {drawerTab === 'stack' && (
                <div className="space-y-3">
                  <div className={`text-xs font-mono ${textMuted}`}>CORE TOOLS, METHODS & INFRASTRUCTURE:</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span key={tech} className={`px-3 py-1.5 rounded-md border ${bgCard} text-xs font-mono`}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className={`pt-6 border-t ${borderRule} flex items-center justify-between text-xs font-mono`}>
              <span className={textMuted}>CECILMILLER OTIENO</span>
              <a
                href="mailto:cecilmiller10@gmail.com?subject=Portfolio%20Walkthrough%20Request"
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-white font-semibold ${accentBg}`}
              >
                <span>Request Walkthrough</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* CMD+K COMMAND PALETTE & PITCH LINK GENERATOR */}
      {cmdOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-black/75 backdrop-blur-xs">
          <div className={`w-full max-w-2xl rounded-2xl border ${borderRule} shadow-2xl overflow-hidden ${isDark ? 'bg-[#0B0D0F] text-white' : 'bg-[#FAF8F5] text-[#111827]'}`}>
            <div className={`flex items-center justify-between px-5 py-3.5 border-b ${borderRule}`}>
              <div className={`flex items-center gap-2 text-xs font-mono font-semibold ${accentText}`}>
                <Command className="w-4 h-4" />
                <span>COMMAND CENTER // AI CONCIERGE & PITCH ENGINE</span>
              </div>
              <button onClick={() => setCmdOpen(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-6">
              <div className="space-y-2.5">
                <label className={`text-xs font-mono uppercase flex items-center gap-1.5 ${textMuted}`}>
                  <Search className={`w-3.5 h-3.5 ${accentText}`} />
                  <span>Ask Dossier AI</span>
                </label>
                <form onSubmit={handleAskDossier} className="flex gap-2">
                  <input
                    type="text"
                    value={aiQuery}
                    onChange={(e) => setAiQuery(e.target.value)}
                    placeholder="Ask about Counseling Psychology, SQL/BigQuery, or BSM Ops..."
                    className={`flex-1 px-3.5 py-2 rounded-lg border ${borderRule} bg-transparent text-sm outline-none`}
                  />
                  <button type="submit" disabled={aiLoading} className={`px-4 py-2 rounded-lg text-white text-xs font-mono font-semibold ${accentBg}`}>
                    {aiLoading ? '...' : 'Ask'}
                  </button>
                </form>
                {aiAnswer && (
                  <div className={`p-3.5 rounded-lg border text-xs sm:text-sm leading-relaxed ${isDark ? 'bg-[#06281E] border-[#10B981]/40' : 'bg-[#047857]/10 border-[#047857]/30'}`}>
                    {aiAnswer}
                  </div>
                )}
              </div>

              <div className={`p-4 rounded-xl border ${bgCard} space-y-3`}>
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-mono uppercase font-semibold flex items-center gap-1.5 ${accentText}`}>
                    <Link2 className="w-3.5 h-3.5" />
                    <span>Dynamic Pitch Link Generator</span>
                  </span>
                  <span className={`text-[10px] font-mono ${textMuted}`}>AUTO-TAILORS COVER & PINS</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={`block text-[11px] font-mono mb-1 ${textMuted}`}>TARGET TRACK</label>
                    <select
                      value={pitchFocus}
                      onChange={(e) => setPitchFocus(e.target.value as TrackCategory)}
                      className={`w-full px-3 py-2 rounded-lg border ${borderRule} bg-transparent text-xs font-mono outline-none`}
                    >
                      <option value="data" className="text-black">Data & People Analytics</option>
                      <option value="strategy" className="text-black">Strategy & Consulting</option>
                      <option value="research" className="text-black">Behavioral Research</option>
                      <option value="all" className="text-black">All Systems</option>
                    </select>
                  </div>
                  <div>
                    <label className={`block text-[11px] font-mono mb-1 ${textMuted}`}>TARGET FIRM / ORG</label>
                    <input
                      type="text"
                      value={pitchOrgInput}
                      onChange={(e) => setPitchOrgInput(e.target.value)}
                      placeholder="e.g., Deloitte, McKinsey, SmartPlans"
                      className={`w-full px-3 py-2 rounded-lg border ${borderRule} bg-transparent text-xs font-mono outline-none`}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <code className={`flex-1 px-3 py-2 rounded border ${borderRule} text-[11px] truncate ${textMuted}`}>
                    {generatedPitchUrl}
                  </code>
                  <button
                    onClick={handleCopyPitchLink}
                    className={`px-3 py-2 rounded-lg text-white text-xs font-mono flex items-center gap-1.5 shrink-0 ${accentBg}`}
                  >
                    {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedLink ? 'Copied' : 'Copy URL'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* INTERACTIVE SCROLL-AND-SPOTLIGHT GUIDED TOUR */}
      {tourStep !== null && (
        <div className={`fixed bottom-6 left-6 z-50 w-80 sm:w-96 rounded-xl border-2 border-[#10B981] p-5 shadow-2xl space-y-4 ${isDark ? 'bg-[#0B0D0F] text-white' : 'bg-[#FAF8F5] text-[#111827]'}`}>
          <div className="flex items-center justify-between">
            <span className={`text-[11px] font-mono font-bold ${accentText}`}>
              GUIDED TOUR ({tourStep + 1} / {TOUR_STEPS.length})
            </span>
            <button
              onClick={() => {
                setTourStep(null);
                setSelectedProject(null);
              }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-1.5">
            <h4 style={serifStyle} className="text-lg font-bold">
              {TOUR_STEPS[tourStep].title}
            </h4>
            <p className={`text-xs leading-relaxed ${textMuted}`}>{TOUR_STEPS[tourStep].body}</p>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => {
                setTourStep(null);
                setSelectedProject(null);
              }}
              className={`text-xs font-mono ${textMuted} hover:underline`}
            >
              End Tour
            </button>
            <div className="flex items-center gap-2">
              {tourStep > 0 && (
                <button
                  onClick={() => setTourStep(tourStep - 1)}
                  className={`px-3 py-1.5 rounded-lg border ${borderRule} text-xs font-mono`}
                >
                  ← Back
                </button>
              )}
              <button
                onClick={() => {
                  if (tourStep < TOUR_STEPS.length - 1) {
                    setTourStep(tourStep + 1);
                  } else {
                    setTourStep(null);
                    setSelectedProject(null);
                  }
                }}
                className={`px-3.5 py-1.5 rounded-lg text-white text-xs font-mono font-semibold ${accentBg}`}
              >
                {tourStep < TOUR_STEPS.length - 1 ? 'Next Section →' : 'Finish'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}