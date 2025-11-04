import type { Scores, Weights, Recommendation } from '../types/index';
import { THRESHOLDS } from './constants';

export function calculateWeightedScore(scores: Scores, weights: Weights): number {
  const result =
    scores.strategicFit * weights.strategicFit +
    scores.costEfficiency * weights.costEfficiency +
    scores.governanceFit * weights.governanceFit +
    scores.integrationComplexity * weights.integrationComplexity +
    scores.timeToMarket * weights.timeToMarket;

  return Math.round(result * 100) / 100;
}

export function getRecommendation(weightedScore: number): Recommendation {
  if (weightedScore < THRESHOLDS.buy.max) return 'Buy';
  if (weightedScore <= THRESHOLDS.hybrid.max) return 'Hybrid';
  return 'Build';
}

export function calculate2x2Position(scores: Scores): { x: number; y: number } {
  // Strategic Value (Y-axis) = avg of Strategic Fit & Time-to-Market
  const strategicValue = (scores.strategicFit + scores.timeToMarket) / 2;

  // Control Need (X-axis) = avg of Governance Fit & Integration Complexity
  const controlNeed = (scores.governanceFit + scores.integrationComplexity) / 2;

  return { x: controlNeed, y: strategicValue };
}

export function validateWeights(weights: Weights): boolean {
  const sum = Object.values(weights).reduce((acc, val) => acc + val, 0);
  return Math.abs(sum - 1.0) < 0.01; // Allow small floating point error
}

export function normalizeWeights(weights: Weights): Weights {
  const sum = Object.values(weights).reduce((acc, val) => acc + val, 0);
  if (sum === 0) return weights;

  return {
    strategicFit: weights.strategicFit / sum,
    costEfficiency: weights.costEfficiency / sum,
    governanceFit: weights.governanceFit / sum,
    integrationComplexity: weights.integrationComplexity / sum,
    timeToMarket: weights.timeToMarket / sum
  };
}
