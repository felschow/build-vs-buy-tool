import type { Weights, DimensionConfig } from '../types/index';

export const DEFAULT_WEIGHTS: Weights = {
  strategicFit: 0.30,
  costEfficiency: 0.20,
  governanceFit: 0.15,
  integrationComplexity: 0.15,
  timeToMarket: 0.20
};

export const THRESHOLDS = {
  buy: { max: 2.5 },
  hybrid: { min: 2.5, max: 3.5 },
  build: { min: 3.5 }
};

export const CHART_COLORS = {
  strategicFit: '#0047AB',
  costEfficiency: '#10B981',
  governanceFit: '#F59E0B',
  integrationComplexity: '#8B5CF6',
  timeToMarket: '#EF4444'
};

export const DIMENSIONS: DimensionConfig[] = [
  {
    key: 'strategicFit',
    label: 'Strategic Fit',
    description: 'How well does this capability align with your organization\'s core competencies, strategic objectives, and competitive differentiation?',
    weight: DEFAULT_WEIGHTS.strategicFit,
    color: CHART_COLORS.strategicFit,
    scoreGuide: [
      { score: 1, label: 'Poor Fit', description: 'No alignment with core strategy; commodity capability' },
      { score: 2, label: 'Weak Fit', description: 'Minimal strategic value; could be outsourced' },
      { score: 3, label: 'Moderate Fit', description: 'Some strategic value; not a differentiator' },
      { score: 4, label: 'Strong Fit', description: 'High strategic value; supports competitive advantage' },
      { score: 5, label: 'Critical Fit', description: 'Core to business model; direct competitive differentiator' }
    ]
  },
  {
    key: 'costEfficiency',
    label: 'Cost Efficiency',
    description: 'Evaluate the total cost of ownership including development, licensing, maintenance, and opportunity costs.',
    weight: DEFAULT_WEIGHTS.costEfficiency,
    color: CHART_COLORS.costEfficiency,
    scoreGuide: [
      { score: 1, label: 'Very High Cost', description: 'Building is significantly more expensive' },
      { score: 2, label: 'Higher Cost', description: 'Building costs exceed buying by notable margin' },
      { score: 3, label: 'Comparable Cost', description: 'Build vs buy costs are similar' },
      { score: 4, label: 'Lower Cost', description: 'Building is more cost-effective' },
      { score: 5, label: 'Much Lower Cost', description: 'Building provides substantial cost savings' }
    ]
  },
  {
    key: 'governanceFit',
    label: 'Governance Fit',
    description: 'How critical is full control over data governance, compliance, security, and regulatory requirements?',
    weight: DEFAULT_WEIGHTS.governanceFit,
    color: CHART_COLORS.governanceFit,
    scoreGuide: [
      { score: 1, label: 'Low Control Need', description: 'Standard vendor compliance sufficient' },
      { score: 2, label: 'Limited Control Need', description: 'Minimal governance requirements' },
      { score: 3, label: 'Moderate Control Need', description: 'Some custom governance needed' },
      { score: 4, label: 'High Control Need', description: 'Significant governance requirements' },
      { score: 5, label: 'Critical Control Need', description: 'Must have complete control over data/processes' }
    ]
  },
  {
    key: 'integrationComplexity',
    label: 'Integration Complexity',
    description: 'Assess the technical complexity of integrating with existing systems, data sources, and workflows.',
    weight: DEFAULT_WEIGHTS.integrationComplexity,
    color: CHART_COLORS.integrationComplexity,
    scoreGuide: [
      { score: 1, label: 'Highly Complex', description: 'Extremely difficult to integrate purchased solution' },
      { score: 2, label: 'Complex', description: 'Significant integration challenges with vendors' },
      { score: 3, label: 'Moderate', description: 'Standard integration effort required' },
      { score: 4, label: 'Simple', description: 'Easy integration options available' },
      { score: 5, label: 'Minimal', description: 'Off-the-shelf solutions integrate seamlessly' }
    ]
  },
  {
    key: 'timeToMarket',
    label: 'Time-to-Market',
    description: 'How quickly do you need this capability operational? Consider development time vs implementation time.',
    weight: DEFAULT_WEIGHTS.timeToMarket,
    color: CHART_COLORS.timeToMarket,
    scoreGuide: [
      { score: 1, label: 'Immediate Need', description: 'Need solution operational within weeks' },
      { score: 2, label: 'Urgent Need', description: 'Need solution within 1-3 months' },
      { score: 3, label: 'Standard Timeline', description: '3-6 months acceptable' },
      { score: 4, label: 'Flexible Timeline', description: '6-12 months acceptable' },
      { score: 5, label: 'Long-term Planning', description: '12+ months available for development' }
    ]
  }
];

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';
