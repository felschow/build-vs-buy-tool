/**
 * AI Service - Simulated AI text generation
 * Uses template-based generation for rationale and next steps
 */

interface Score {
  dimension: string;
  value: number;
  rationale?: string;
}

interface Weights {
  strategicFit: number;
  costEfficiency: number;
  governanceFit: number;
  integrationComplexity: number;
  timeToMarket: number;
}

type Recommendation = 'build' | 'buy' | 'hybrid';

/**
 * Get dimension display name
 */
const getDimensionName = (dimension: string): string => {
  const names: Record<string, string> = {
    strategicFit: 'Strategic Fit',
    costEfficiency: 'Cost Efficiency',
    governanceFit: 'Governance Fit',
    integrationComplexity: 'Integration Complexity',
    timeToMarket: 'Time-to-Market',
  };
  return names[dimension] || dimension;
};

/**
 * Get score interpretation
 */
const getScoreInterpretation = (value: number): string => {
  if (value >= 4.5) return 'strongly favors building';
  if (value >= 3.5) return 'favors building';
  if (value >= 2.5) return 'is neutral';
  if (value >= 1.5) return 'favors buying';
  return 'strongly favors buying';
};

/**
 * Get weight emphasis
 */
const getWeightEmphasis = (weight: number): string => {
  if (weight >= 0.3) return 'significant';
  if (weight >= 0.2) return 'important';
  if (weight >= 0.15) return 'moderate';
  return 'minor';
};

/**
 * Generate AI rationale for the recommendation
 * Based on scores, weights, and final recommendation
 */
export const generateRationale = (
  scores: Score[],
  weights: Weights,
  recommendation: Recommendation
): string => {
  // Calculate weighted score
  const weightedScore = scores.reduce((sum, score) => {
    const weight = weights[score.dimension as keyof Weights] || 0;
    return sum + score.value * weight;
  }, 0);

  // Find highest and lowest scoring dimensions
  const sortedScores = [...scores].sort((a, b) => b.value - a.value);
  const highestScore = sortedScores[0];
  const lowestScore = sortedScores[sortedScores.length - 1];

  // Find most weighted dimension
  const weightEntries = Object.entries(weights).sort((a, b) => b[1] - a[1]);
  const mostWeightedDim = weightEntries[0][0];
  const mostWeightedScore = scores.find((s) => s.dimension === mostWeightedDim);

  // Build rationale based on recommendation
  let rationale = '';

  if (recommendation === 'build') {
    rationale = `Based on the comprehensive assessment with a weighted score of ${weightedScore.toFixed(
      2
    )}, a **Build** approach is recommended. `;

    rationale += `The analysis reveals that ${getDimensionName(
      highestScore.dimension
    )} (scored ${highestScore.value}/5) ${getScoreInterpretation(highestScore.value)}, `;

    if (mostWeightedScore && mostWeightedScore.dimension !== highestScore.dimension) {
      rationale += `while ${getDimensionName(mostWeightedScore.dimension)} `;
      rationale += `(weighted at ${(weights[mostWeightedDim as keyof Weights] * 100).toFixed(
        0
      )}%, scored ${mostWeightedScore.value}/5) `;
      rationale += `carries ${getWeightEmphasis(weights[mostWeightedDim as keyof Weights])} importance in this decision. `;
    }

    rationale += `Building a custom solution will provide greater control, flexibility, and strategic alignment. `;

    if (lowestScore.value < 3) {
      rationale += `However, attention should be paid to ${getDimensionName(
        lowestScore.dimension
      )}, `;
      rationale += `which scored lower (${lowestScore.value}/5) and may require additional planning and resources.`;
    } else {
      rationale += `All dimensions scored favorably for building, indicating strong organizational readiness.`;
    }
  } else if (recommendation === 'buy') {
    rationale = `Based on the comprehensive assessment with a weighted score of ${weightedScore.toFixed(
      2
    )}, a **Buy** approach is recommended. `;

    rationale += `The analysis indicates that ${getDimensionName(
      lowestScore.dimension
    )} (scored ${lowestScore.value}/5) ${getScoreInterpretation(lowestScore.value)}, `;

    if (mostWeightedScore) {
      rationale += `and ${getDimensionName(mostWeightedScore.dimension)} `;
      rationale += `(weighted at ${(weights[mostWeightedDim as keyof Weights] * 100).toFixed(
        0
      )}%, scored ${mostWeightedScore.value}/5) `;
      rationale += `is a ${getWeightEmphasis(weights[mostWeightedDim as keyof Weights])} factor. `;
    }

    rationale += `Purchasing an existing solution will accelerate time-to-value, reduce development risk, and leverage proven technology. `;

    if (highestScore.value > 3) {
      rationale += `While ${getDimensionName(highestScore.dimension)} scored higher (${
        highestScore.value
      }/5), `;
      rationale += `the overall assessment suggests that buying will better serve the organization's needs and constraints.`;
    } else {
      rationale += `The scores consistently indicate that buying is the most pragmatic path forward.`;
    }
  } else {
    // hybrid
    rationale = `Based on the comprehensive assessment with a weighted score of ${weightedScore.toFixed(
      2
    )}, a **Hybrid** approach is recommended. `;

    rationale += `The analysis reveals a balanced situation where ${getDimensionName(
      highestScore.dimension
    )} `;
    rationale += `(scored ${highestScore.value}/5) ${getScoreInterpretation(highestScore.value)}, `;
    rationale += `while ${getDimensionName(lowestScore.dimension)} (scored ${
      lowestScore.value
    }/5) ${getScoreInterpretation(lowestScore.value)}. `;

    if (mostWeightedScore) {
      rationale += `${getDimensionName(mostWeightedScore.dimension)}, `;
      rationale += `weighted at ${(weights[mostWeightedDim as keyof Weights] * 100).toFixed(
        0
      )}%, `;
      rationale += `scored ${mostWeightedScore.value}/5, further supporting a balanced approach. `;
    }

    rationale += `A hybrid strategy allows the organization to buy core capabilities for faster deployment `;
    rationale += `while building custom components for unique requirements and competitive differentiation. `;
    rationale += `This approach balances time-to-market with strategic control.`;
  }

  return rationale;
};

/**
 * Generate next steps based on recommendation
 */
export const generateNextSteps = (recommendation: Recommendation): string[] => {
  const nextSteps: Record<Recommendation, string[]> = {
    build: [
      'Conduct a detailed technical feasibility study and architecture design',
      'Assemble a cross-functional development team with required expertise',
      'Create a comprehensive project plan with milestones, timelines, and resource allocation',
      'Establish governance framework for ongoing maintenance and evolution',
      'Define success metrics and KPIs to measure the solution effectiveness',
      'Plan for infrastructure, security, and compliance requirements',
      'Develop a risk mitigation strategy for identified challenges',
      'Secure executive sponsorship and stakeholder buy-in',
    ],
    buy: [
      'Define detailed functional and non-functional requirements',
      'Research and create a shortlist of vendor solutions that meet requirements',
      'Conduct vendor demonstrations and proof-of-concept evaluations',
      'Assess total cost of ownership including licensing, implementation, and maintenance',
      'Review vendor security, compliance, and SLA commitments',
      'Plan integration strategy with existing systems and infrastructure',
      'Negotiate contracts and establish clear success criteria',
      'Develop change management and training plan for adoption',
    ],
    hybrid: [
      'Identify which components to buy vs. build based on strategic value and complexity',
      'Research vendor solutions for purchased components and establish evaluation criteria',
      'Define integration architecture between purchased and custom-built components',
      'Create a phased implementation roadmap starting with purchased solutions',
      'Assemble development team for custom components and establish design principles',
      'Establish governance model for managing vendor relationships and internal development',
      'Plan for data flow, security, and compliance across hybrid solution',
      'Define success metrics for both purchased and built components',
    ],
  };

  return nextSteps[recommendation];
};

/**
 * Generate a summary description of the assessment
 */
export const generateSummary = (
  scores: Score[],
  weights: Weights,
  recommendation: Recommendation
): string => {
  const weightedScore = scores.reduce((sum, score) => {
    const weight = weights[score.dimension as keyof Weights] || 0;
    return sum + score.value * weight;
  }, 0);

  const action = recommendation === 'build' ? 'Building' : recommendation === 'buy' ? 'Buying' : 'Hybrid approach for';

  return `${action} is recommended based on a weighted score of ${weightedScore.toFixed(
    2
  )}/5.0 across five key dimensions: Strategic Fit, Cost Efficiency, Governance Fit, Integration Complexity, and Time-to-Market.`;
};
