import { Request, Response, NextFunction } from 'express';
import { AppError } from './errorHandler.js';

/**
 * Assessment score interface
 */
interface Score {
  dimension: string;
  value: number;
  rationale?: string;
}

/**
 * Assessment request body interface
 */
interface AssessmentBody {
  clientName?: string;
  consultantName?: string;
  scores?: Score[];
  weights?: {
    strategicFit?: number;
    costEfficiency?: number;
    governanceFit?: number;
    integrationComplexity?: number;
    timeToMarket?: number;
  };
}

/**
 * Validate assessment request body for POST/PUT operations
 */
export const validateAssessment = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const body = req.body as AssessmentBody;

  // Check required fields
  if (!body.clientName || typeof body.clientName !== 'string' || body.clientName.trim() === '') {
    throw new AppError('clientName is required and must be a non-empty string', 400);
  }

  if (!body.consultantName || typeof body.consultantName !== 'string' || body.consultantName.trim() === '') {
    throw new AppError('consultantName is required and must be a non-empty string', 400);
  }

  if (!body.scores || !Array.isArray(body.scores)) {
    throw new AppError('scores is required and must be an array', 400);
  }

  // Validate scores array is not empty
  if (body.scores.length === 0) {
    throw new AppError('scores array must contain at least one score', 400);
  }

  // Expected dimensions
  const expectedDimensions = [
    'strategicFit',
    'costEfficiency',
    'governanceFit',
    'integrationComplexity',
    'timeToMarket',
  ];

  // Validate each score
  const dimensionsSeen = new Set<string>();
  for (const score of body.scores) {
    // Check score structure
    if (!score.dimension || typeof score.dimension !== 'string') {
      throw new AppError('Each score must have a valid dimension string', 400);
    }

    // Check for duplicate dimensions
    if (dimensionsSeen.has(score.dimension)) {
      throw new AppError(`Duplicate dimension found: ${score.dimension}`, 400);
    }
    dimensionsSeen.add(score.dimension);

    // Validate dimension name
    if (!expectedDimensions.includes(score.dimension)) {
      throw new AppError(
        `Invalid dimension: ${score.dimension}. Expected one of: ${expectedDimensions.join(', ')}`,
        400
      );
    }

    // Check score value exists and is a number
    if (typeof score.value !== 'number') {
      throw new AppError(`Score value for ${score.dimension} must be a number`, 400);
    }

    // Validate score value is between 1-5
    if (score.value < 1 || score.value > 5) {
      throw new AppError(
        `Score value for ${score.dimension} must be between 1 and 5 (got ${score.value})`,
        400
      );
    }

    // Validate rationale if provided
    if (score.rationale !== undefined && typeof score.rationale !== 'string') {
      throw new AppError(`Rationale for ${score.dimension} must be a string`, 400);
    }
  }

  // Check all dimensions are present
  for (const expectedDim of expectedDimensions) {
    if (!dimensionsSeen.has(expectedDim)) {
      throw new AppError(`Missing required dimension: ${expectedDim}`, 400);
    }
  }

  // Validate weights if provided
  if (body.weights) {
    const weights = body.weights;
    const weightDimensions = [
      'strategicFit',
      'costEfficiency',
      'governanceFit',
      'integrationComplexity',
      'timeToMarket',
    ];

    // Check each weight is a valid number
    for (const dim of weightDimensions) {
      const weight = weights[dim as keyof typeof weights];
      if (weight !== undefined) {
        if (typeof weight !== 'number') {
          throw new AppError(`Weight for ${dim} must be a number`, 400);
        }
        if (weight < 0 || weight > 1) {
          throw new AppError(`Weight for ${dim} must be between 0 and 1 (got ${weight})`, 400);
        }
      }
    }

    // Calculate sum of weights
    const weightSum =
      (weights.strategicFit || 0) +
      (weights.costEfficiency || 0) +
      (weights.governanceFit || 0) +
      (weights.integrationComplexity || 0) +
      (weights.timeToMarket || 0);

    // Validate weights sum to 1.0 (with small tolerance for floating point)
    const tolerance = 0.01;
    if (Math.abs(weightSum - 1.0) > tolerance) {
      throw new AppError(
        `Weights must sum to 1.0 (got ${weightSum.toFixed(4)}). Please adjust the weight distribution.`,
        400
      );
    }
  }

  // All validations passed
  next();
};

/**
 * Validate query parameters for filtering assessments
 */
export const validateAssessmentQuery = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { consultant, client, recommendation, limit } = req.query;

  // Validate limit if provided
  if (limit !== undefined) {
    const limitNum = Number(limit);
    if (isNaN(limitNum) || limitNum < 1 || limitNum > 1000) {
      throw new AppError('limit must be a number between 1 and 1000', 400);
    }
  }

  // Validate recommendation if provided
  if (recommendation !== undefined) {
    const validRecommendations = ['build', 'buy', 'hybrid'];
    if (!validRecommendations.includes(String(recommendation).toLowerCase())) {
      throw new AppError(
        `recommendation must be one of: ${validRecommendations.join(', ')}`,
        400
      );
    }
  }

  next();
};
