export type TourSectionId = 'top' | 'selected-work' | 'micro-lab' | 'smart-insights';

export interface WalkthroughStep {
  index: number;
  targetId: TourSectionId;
  eyebrow: string;
  title: string;
  description: string;
  requiredMicroLabTab?: 'excel';
}

export const WALKTHROUGH_STEPS: WalkthroughStep[] = [
  {
    index: 0,
    targetId: 'top',
    eyebrow: 'Step 01 · Hero Banner',
    title: 'Hybrid Behavioral & Analytical Positioning',
    description:
      'Cecil Miller bridges a B.A. in Counseling Psychology (Kenyatta University) with quantitative People Analytics (SQL, BigQuery, Excel) and Strategy & Operations leadership.'
  },
  {
    index: 1,
    targetId: 'selected-work',
    eyebrow: 'Step 02 · Selected Systems',
    title: 'Selected Systems Bento Grid',
    description:
      'Click any card—from C.ARCH to Betterment Shymalla Movement—to open a slide-over Dossier featuring structured Brief, MECE Tree, and Stack tabs.'
  },
  {
    index: 2,
    targetId: 'micro-lab',
    eyebrow: 'Step 03 · Technical Micro-Lab',
    title: 'Hands-On Excel Logic Inspector',
    description:
      'Switched automatically to the Excel Logic tab. Click XLOOKUP, SUMIFS, or IF in the highlighted formula bar to trace live cell references and computed outputs.',
    requiredMicroLabTab: 'excel'
  },
  {
    index: 3,
    targetId: 'smart-insights',
    eyebrow: 'Step 04 · Smart Insights',
    title: '2-Minute Problem Scoper & Pitch URL',
    description:
      'Enter any role and challenge in the highlighted 2-Minute Problem Scoper card to generate a 3-part Pyramid Principle brief, or copy a tailored Pitch URL.'
  }
];

export function nextTourStep(current: number, total: number = WALKTHROUGH_STEPS.length): number | null {
  if (current + 1 >= total) {
    return null;
  }
  return current + 1;
}

export function prevTourStep(current: number): number {
  return Math.max(0, current - 1);
}

export function getTourProgressPct(current: number, total: number = WALKTHROUGH_STEPS.length): number {
  if (total <= 0) return 0;
  return Math.round(((current + 1) / total) * 100);
}
