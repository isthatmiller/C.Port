import { Credential, Project, TourStep, TrackCategory, TrackConfigItem } from '../types/portfolio';

export const HERO_VISUAL = {
  imageUrl: '/src/assets/images/hero_architectural_desk_1797454274390.jpg',
  imageAlt: 'Consulting strategy notebook with issue-tree sketches beside an analytics laptop in natural daylight'
};

export const PROJECTS: Project[] = [
  {
    id: 'c-arch',
    title: 'C.ARCH',
    subtitle: 'Consulting Architecture & People Analytics Workbench',
    category: 'data',
    categoryLabel: 'Data & AI Systems',
    year: '2026',
    featured: true,
    visualKind: 'photo',
    imageUrl: '/assets/aistudio/expressway_983cb932.jpg',
    imageAlt: 'Nairobi Expressway and Westlands GTC skyline at twilight',
    metrics: [
      { label: 'Core Engine', value: 'SQL / BigQuery + Python' },
      { label: 'Output', value: 'C-Suite Briefs & .XLSX' },
      { label: 'Architecture', value: 'MECE & What-If Sim' }
    ],
    problem:
      'Organizational and people datasets often arrive fragmented across messy spreadsheets, delaying executive decision-making and hypothesis testing.',
    intervention:
      'Architected an end-to-end analytics web workbench featuring automated data cleaning, upload protocol diagnostics, an interactive SQL/BigQuery studio, MECE grouping, and multi-tab Excel and executive brief exports.',
    impact:
      'Compresses raw survey and HR/operational dataset cleanup into structured, board-ready consulting deliverables in minutes.',
    meceTree: [
      {
        branch: '1. Data Hygiene & Ingestion',
        items: [
          'Schema validation & null-handling',
          'Upload protocol advisory',
          'Multi-file reconciliation'
        ]
      },
      {
        branch: '2. Analytical Modeling',
        items: [
          'Interactive SQL & BigQuery studio',
          'Excel formula builder (XLOOKUP / SUMIFS)',
          'What-if scenario simulation'
        ]
      },
      {
        branch: '3. Executive Synthesis',
        items: [
          'MECE issue-tree structuring',
          'Automated C-suite narrative brief',
          'Formatted multi-tab workbook export'
        ]
      }
    ],
    stack: ['Python', 'Streamlit', 'React', 'SQL / BigQuery', 'Excel Automation']
  },
  {
    id: 'bsm-mwm',
    title: 'Betterment Shymalla Movement × Make What Matters',
    subtitle: 'Youth Entrepreneurship & Operations Strategy (Ashoka & World Studios)',
    category: 'strategy',
    categoryLabel: 'Strategy & Ops',
    year: '2026',
    visualKind: 'photo',
    imageUrl: '/src/assets/images/nairobi_strategy_session_1797454277438.jpg',
    imageAlt: 'Young founders collaborating around a sunlit strategy table in Nairobi with system sketches',
    metrics: [
      { label: 'Role', value: 'Head of Operations' },
      { label: 'Incubator', value: '6-Month Global Cohort' },
      { label: 'Focus', value: 'Entrepreneurship Track' }
    ],
    problem:
      'Scaling youth holistic wellness and grassroots entrepreneurship requires structured operational workflows and measurable venture milestones.',
    intervention:
      'Leading operational execution alongside founder Wendy Shymalla within the 6-month Make What Matters Global Incubator by World Studios and Ashoka, spearheading the entrepreneurship challenge space.',
    impact:
      'Translating behavioral insight and structured strategy frameworks (ADKAR, Pyramid Principle) into repeatable venture playbooks for young founders.',
    meceTree: [
      {
        branch: '1. Venture Readiness',
        items: ['Founder mindset & behavioral resilience', 'Problem-solution fit diagnostics']
      },
      {
        branch: '2. Operational Cadence',
        items: ['Sprint governance & milestone tracking', 'Stakeholder & mentor alignment']
      },
      {
        branch: '3. Ecosystem Scale',
        items: ['Ashoka & World Studios incubator deliverables', 'Community replication model']
      }
    ],
    stack: ['Prosci ADKAR', 'McKinsey 7S', 'Operations Strategy', 'Program Design']
  },
  {
    id: 'ku-research',
    title: 'Relational Uncertainty & Anxiety Study',
    subtitle: 'Empirical Quantitative Research — Kenyatta University (Group 15)',
    category: 'research',
    categoryLabel: 'Behavioral Research',
    year: '2026',
    visualKind: 'photo',
    imageUrl: '/src/assets/images/behavioral_research_monograph_1797454274509.jpg',
    imageAlt: 'Hardcover psychology monographs beside a brass pen and printed statistical scatter plots',
    metrics: [
      { label: 'Institution', value: 'Kenyatta University' },
      { label: 'Standard', value: 'APA Chapter 4 Analysis' },
      { label: 'Standing', value: '2nd Class Upper (4th Yr)' }
    ],
    problem:
      'Ambiguity in interpersonal commitments drives measurable cognitive and emotional strain among university cohorts.',
    intervention:
      'Co-led empirical behavioral research examining the statistical association between relational uncertainty and relationship anxiety among university students, authoring full APA Chapter Four statistical findings.',
    impact:
      'Demonstrates rigorous psychometric measurement, hypothesis testing, and quantitative behavioral interpretation applicable to organizational people analytics.',
    meceTree: [
      {
        branch: '1. Psychometric Design',
        items: ['Validated uncertainty & anxiety scales', 'University cohort sampling']
      },
      {
        branch: '2. Statistical Analysis',
        items: ['Correlation & regression testing', 'APA Chapter 4 data tabulation']
      },
      {
        branch: '3. Behavioral Implications',
        items: ['Attachment & ambiguity mechanisms', 'Counseling & organizational parallels']
      }
    ],
    stack: ['Quantitative Survey Design', 'Statistical Analysis', 'APA Research', 'Counseling Psychology']
  },
  {
    id: 'tradify',
    title: 'Tradify',
    subtitle: 'Rule-Based ICT Market Structure & Trading Simulator',
    category: 'data',
    categoryLabel: 'Data & AI Systems',
    year: '2026',
    visualKind: 'market-structure',
    metrics: [
      { label: 'Methodology', value: 'ICT & Market Structure' },
      { label: 'Safeguards', value: 'Killzone & News Lockouts' },
      { label: 'Mode', value: 'Blind Bar Replay' }
    ],
    problem:
      'Discretionary traders suffer from emotional bias, hindsight distortion, and overtrading outside high-probability liquidity windows.',
    intervention:
      'Built a behavioral-first trading workbench featuring blind bar replay, automated session and news lockouts, interactive Practice Lab tutorials, and expectancy/drawdown telemetry.',
    impact:
      'Enforces disciplined rule execution and structured post-trade psychological review across major FX pairs.',
    meceTree: [
      {
        branch: '1. Behavioral Guardrails',
        items: ['Killzone & high-impact news lockouts', 'Pre-trade checklist gating']
      },
      {
        branch: '2. Technical Execution',
        items: ['Blind historical candle replay', 'Manual markup & TP/SL risk metrics']
      },
      {
        branch: '3. Skill Acquisition',
        items: ['5 interactive Practice Lab modules', 'AI sidebar mentor & glossary']
      }
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Lightweight Charts', 'Behavioral Guardrails']
  },
  {
    id: 'axis',
    title: 'Axis',
    subtitle: 'Broadsheet Personal Command Center & Academic OS',
    category: 'strategy',
    categoryLabel: 'Strategy & Ops',
    year: '2026',
    visualKind: 'broadsheet-os',
    metrics: [
      { label: 'Aesthetic', value: 'Editorial Broadsheet' },
      { label: 'Modules', value: 'Schedule, Habits & CV' },
      { label: 'Backend', value: 'Firebase + Workspace' }
    ],
    problem:
      'Managing fourth-year university coursework, consulting builds, and daily high-output work sprints across disconnected apps creates cognitive drag.',
    intervention:
      'Engineered a unified broadsheet-inspired command center integrating academic timetables (APS 408–431), habit streaks, mental-dump task triage, and portfolio/CV tracking.',
    impact:
      'Centralizes daily execution and cognitive bandwidth allocation in a single distraction-free interface.',
    meceTree: [
      {
        branch: '1. Time & Academic Control',
        items: ['Physical & online class sync', 'Deep-work sprint allocation']
      },
      {
        branch: '2. Cognitive Offloading',
        items: ['Rapid mental-dump parser', 'Priority & habit telemetry']
      },
      {
        branch: '3. Career Assets',
        items: ['Live CV & deliverable tracker', 'Cloud sync via Firebase']
      }
    ],
    stack: ['React', 'Tailwind CSS', 'Firebase Auth & Firestore', 'Workspace Sync']
  },
  {
    id: 'signal-reach',
    title: 'Signal Reach',
    subtitle: 'Stakeholder Mapping & Tailored Outreach Engine',
    category: 'strategy',
    categoryLabel: 'Strategy & Ops',
    year: '2026',
    visualKind: 'stakeholder-graph',
    metrics: [
      { label: 'Input', value: 'Project / Venture Brief' },
      { label: 'Engine', value: 'Persona Segmentation' },
      { label: 'Output', value: 'Context-Calibrated Pitch' }
    ],
    problem:
      'Generic cold outreach fails because decision-makers evaluate initiatives through distinct institutional incentives.',
    intervention:
      'Developed an outreach distribution app that ingests project summaries, maps relevant stakeholder archetypes, and generates tailored, high-signal communication drafts.',
    impact:
      'Accelerates partnership, mentorship, and graduate recruitment outreach with psychology-backed framing.',
    meceTree: [
      {
        branch: '1. Context Ingestion',
        items: ['Core value proposition extraction', 'Proof-point indexing']
      },
      {
        branch: '2. Stakeholder Matrix',
        items: ['Decision-maker role mapping', 'Incentive & pain-point alignment']
      },
      {
        branch: '3. Message Calibration',
        items: ['Pyramid Principle structuring', 'Channel-specific tone adaptation']
      }
    ],
    stack: ['Prompt Architecture', 'Behavioral Framing', 'Stakeholder Matrix']
  }
];

export const CREDENTIALS: Credential[] = [
  {
    id: 'cred-ku',
    type: 'Empirical Research',
    title: 'The Association Between Relational Uncertainty and Relationship Anxiety Among University Students',
    org: 'Kenyatta University • B.A. Counseling Psychology (4th Year)',
    year: '2026'
  },
  {
    id: 'cred-deloitte',
    type: 'Certification',
    title: 'Deloitte Data Analytics Job Simulation — Verified Completion',
    org: 'Deloitte (Data Modeling, Forensic Technology & Executive Insights)',
    year: '2026'
  },
  {
    id: 'cred-ashoka',
    type: 'Global Incubator',
    title: 'Make What Matters Global Incubator — Entrepreneurship Lead',
    org: 'World Studios × Ashoka (Betterment Shymalla Movement)',
    year: '2026'
  },
  {
    id: 'cred-ihub',
    type: 'Speaking',
    title: 'Featured Guest Speaker — The Comrade Clubhouse Podcast',
    org: 'iHUB Nairobi',
    year: '2026'
  },
  {
    id: 'cred-chess-nationals',
    type: 'Competition',
    title: 'Chess National Championships — Certificate of Participation',
    org: 'National Championship Competitor',
    year: 'Verified'
  }
];

export const TOUR_STEPS: TourStep[] = [
  {
    stepNumber: '01',
    title: '01. Hybrid Positioning',
    body: 'Cecil Miller bridges a B.A. in Counseling Psychology (Kenyatta University) with quantitative analytics (SQL, BigQuery, Excel) and full-stack AI prototyping.'
  },
  {
    stepNumber: '02',
    title: '02. Interactive Dossiers & MECE Trees',
    body: 'Select any case study card to inspect the underlying problem breakdown, MECE issue tree, and technical architecture—not just surface screenshots.'
  },
  {
    stepNumber: '03',
    title: '03. Dynamic Pitch Engine (⌘K)',
    body: 'Open the Command Palette via Ask Portfolio (or ⌘K / Ctrl+K) to interrogate the portfolio with AI or generate custom tailored URLs for consulting and analytics roles.'
  }
];

export const TRACK_CONFIG: Record<TrackCategory, TrackConfigItem> = {
  all: {
    label: 'All Work',
    badge: 'General Executive View',
    headline: 'Architecting human-centered systems through psychology, data, and AI.',
    subheadline:
      'Fourth-year Counseling Psychology researcher, operations lead, and analytics builder turning complex human and operational ambiguity into structured execution.'
  },
  strategy: {
    label: 'Strategy & Ops',
    badge: 'Management Consulting & Operations Track',
    headline: 'Structuring ambiguous operational challenges into scalable human systems.',
    subheadline:
      'Applying MECE problem decomposition, Prosci ADKAR change frameworks, and operational governance across social ventures and executive workflows.',
    pinId: 'bsm-mwm'
  },
  data: {
    label: 'Data & AI Systems',
    badge: 'People Analytics & Data Systems Track',
    headline: 'Turning messy behavioral and operational data into C-suite clarity.',
    subheadline:
      'Engineering SQL and BigQuery workbenches, automated Excel synthesis, and behavioral guardrails that accelerate executive decision-making.',
    pinId: 'c-arch'
  },
  research: {
    label: 'Behavioral Research',
    badge: 'Behavioral Science & Research Track',
    headline: 'Grounding organizational decisions in empirical psychometric and statistical rigor.',
    subheadline:
      'Translating quantitative behavioral science, survey design, and statistical hypothesis testing into actionable human-systems insight.',
    pinId: 'ku-research'
  }
};

export const METHODOLOGY_PILLARS = [
  {
    index: '01',
    title: 'Behavioral Science Foundation',
    subtitle: 'B.A. Counseling Psychology · Kenyatta University',
    description:
      'Quantitative survey design, psychometric measurement, attachment and cognitive-load theory applied directly to organizational change and user behavior.'
  },
  {
    index: '02',
    title: 'Quantitative & Data Systems',
    subtitle: 'SQL · BigQuery · Python · Excel Automation',
    description:
      'Schema diagnostics, multi-table reconciliation, statistical regression, and reproducible executive workbooks built for messy real-world datasets.'
  },
  {
    index: '03',
    title: 'Consulting Architecture',
    subtitle: 'MECE · Pyramid Principle · Prosci ADKAR',
    description:
      'Decomposing open-ended operational bottlenecks into mutually exclusive, collectively exhaustive workstreams with measurable venture milestones.'
  }
];
