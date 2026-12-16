export type TrackCategory = 'all' | 'strategy' | 'data' | 'research';

export interface MeceNode {
  branch: string;
  items: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<TrackCategory, 'all'>;
  categoryLabel: string;
  year: string;
  featured?: boolean;
  imageUrl?: string;
  imageAlt?: string;
  visualKind: 'photo' | 'market-structure' | 'broadsheet-os' | 'stakeholder-graph';
  metrics: ProjectMetric[];
  problem: string;
  intervention: string;
  impact: string;
  meceTree: MeceNode[];
  stack: string[];
}

export interface Credential {
  id: string;
  type: string;
  title: string;
  org: string;
  year: string;
}

export interface TourStep {
  stepNumber: string;
  title: string;
  body: string;
}

export interface TrackConfigItem {
  label: string;
  badge: string;
  headline: string;
  subheadline: string;
  pinId?: string;
}

export interface TailoredViewParams {
  track: TrackCategory;
  role: string;
  org: string;
  projectId: string;
  autostart: boolean;
}
