// Assessment Types
export interface Scores {
  strategicFit: number;
  costEfficiency: number;
  governanceFit: number;
  integrationComplexity: number;
  timeToMarket: number;
}

export interface Notes {
  strategicFit?: string;
  costEfficiency?: string;
  governanceFit?: string;
  integrationComplexity?: string;
  timeToMarket?: string;
}

export interface Weights {
  strategicFit: number;
  costEfficiency: number;
  governanceFit: number;
  integrationComplexity: number;
  timeToMarket: number;
}

export type Recommendation = 'Build' | 'Buy' | 'Hybrid';

export interface Assessment {
  id?: number;
  clientName: string;
  consultantName: string;
  createdAt?: string;
  updatedAt?: string;
  scores: Scores;
  notes: Notes;
  weights: Weights;
  weightedScore: number;
  recommendation: Recommendation;
  aiRationale: string;
  aiNextSteps: string;
}

export interface AssessmentListItem {
  id: number;
  clientName: string;
  consultantName: string;
  createdAt: string;
  recommendation: Recommendation;
  weightedScore: number;
}

// Analytics Types
export interface AnalyticsData {
  totalAssessments: number;
  uniqueConsultants: number;
  assessmentsByMonth: Array<{ month: string; count: number }>;
  averageScores: Scores;
  recommendationBreakdown: {
    Build: number;
    Buy: number;
    Hybrid: number;
  };
  recentActivity: AssessmentListItem[];
}

// UI Types
export type ViewMode = 'tabbed' | 'single' | 'wizard';

export interface DimensionConfig {
  key: keyof Scores;
  label: string;
  description: string;
  weight: number;
  color: string;
  scoreGuide: {
    score: number;
    label: string;
    description: string;
  }[];
}

export interface ExportOptions {
  includeCharts: boolean;
  includeNotes: boolean;
  includeNextSteps: boolean;
}
