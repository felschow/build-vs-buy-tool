import { Router, Request, Response } from 'express';
import { getDatabase } from '../db/database.js';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';
import { validateAssessment } from '../middleware/validation.js';
import { generateRationale, generateNextSteps } from '../services/aiService.js';

const router = Router();

/**
 * Assessment interfaces
 */
interface Scores {
  strategicFit: number;
  costEfficiency: number;
  governanceFit: number;
  integrationComplexity: number;
  timeToMarket: number;
}

interface Notes {
  strategicFit?: string;
  costEfficiency?: string;
  governanceFit?: string;
  integrationComplexity?: string;
  timeToMarket?: string;
}

interface Weights {
  strategicFit: number;
  costEfficiency: number;
  governanceFit: number;
  integrationComplexity: number;
  timeToMarket: number;
}

interface AssessmentRequestBody {
  clientName: string;
  consultantName: string;
  scores: Scores;
  notes: Notes;
  weights: Weights;
}

interface AssessmentRow {
  id: number;
  clientName: string;
  consultantName: string;
  createdAt: string;
  updatedAt: string;
  strategicFitScore: number;
  strategicFitRationale?: string;
  costEfficiencyScore: number;
  costEfficiencyRationale?: string;
  governanceFitScore: number;
  governanceFitRationale?: string;
  integrationComplexityScore: number;
  integrationComplexityRationale?: string;
  timeToMarketScore: number;
  timeToMarketRationale?: string;
  strategicFitWeight: number;
  costEfficiencyWeight: number;
  governanceFitWeight: number;
  integrationComplexityWeight: number;
  timeToMarketWeight: number;
  weightedScore: number;
  recommendation: 'build' | 'buy' | 'hybrid';
  aiRationale?: string;
  aiNextSteps?: string;
}

/**
 * Calculate weighted score from scores and weights
 */
function calculateWeightedScore(scores: Scores, weights: Weights): number {
  return (
    scores.strategicFit * weights.strategicFit +
    scores.costEfficiency * weights.costEfficiency +
    scores.governanceFit * weights.governanceFit +
    scores.integrationComplexity * weights.integrationComplexity +
    scores.timeToMarket * weights.timeToMarket
  );
}

/**
 * Determine recommendation based on weighted score
 * Score < 2.5 = Buy
 * Score 2.5-3.5 = Hybrid
 * Score > 3.5 = Build
 */
function determineRecommendation(weightedScore: number): 'build' | 'buy' | 'hybrid' {
  if (weightedScore > 3.5) {
    return 'build';
  } else if (weightedScore < 2.5) {
    return 'buy';
  } else {
    return 'hybrid';
  }
}

/**
 * Transform database row to API response format
 * Maps from snake_case (database) to camelCase (API)
 */
function transformAssessmentRow(row: any): any {
  return {
    id: row.id,
    clientName: row.client_name,
    consultantName: row.consultant_name,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    scores: {
      strategicFit: row.strategic_fit_score,
      costEfficiency: row.cost_efficiency_score,
      governanceFit: row.governance_fit_score,
      integrationComplexity: row.integration_complexity_score,
      timeToMarket: row.time_to_market_score,
    },
    notes: {
      strategicFit: row.strategic_fit_notes,
      costEfficiency: row.cost_efficiency_notes,
      governanceFit: row.governance_fit_notes,
      integrationComplexity: row.integration_complexity_notes,
      timeToMarket: row.time_to_market_notes,
    },
    weights: {
      strategicFit: row.strategic_fit_weight,
      costEfficiency: row.cost_efficiency_weight,
      governanceFit: row.governance_fit_weight,
      integrationComplexity: row.integration_complexity_weight,
      timeToMarket: row.time_to_market_weight,
    },
    weightedScore: row.weighted_score,
    recommendation: row.recommendation,
    aiRationale: row.ai_rationale,
    aiNextSteps: row.ai_next_steps,
  };
}

/**
 * GET /api/assessments
 * Get all assessments with optional filtering and pagination
 */
router.get(
  '/',
  asyncHandler(async (req: Request, res: Response) => {
    const db = getDatabase();

    // Extract query parameters
    const {
      search,
      recommendation,
      consultant,
      sortBy = 'createdAt',
      order = 'DESC',
      limit = 50,
      offset = 0,
    } = req.query;

    // Build WHERE clause conditions
    const conditions: string[] = [];
    const params: any[] = [];

    if (search && typeof search === 'string') {
      conditions.push('(client_name LIKE ? OR consultant_name LIKE ?)');
      const searchParam = `%${search}%`;
      params.push(searchParam, searchParam);
    }

    if (recommendation && typeof recommendation === 'string') {
      conditions.push('recommendation = ?');
      // Database stores as 'Build', 'Buy', 'Hybrid' (capitalized)
      params.push(recommendation.charAt(0).toUpperCase() + recommendation.slice(1).toLowerCase());
    }

    if (consultant && typeof consultant === 'string') {
      conditions.push('consultant_name = ?');
      params.push(consultant);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    // Validate sortBy column (map camelCase to snake_case)
    const sortColumnMap: Record<string, string> = {
      id: 'id',
      clientName: 'client_name',
      consultantName: 'consultant_name',
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      weightedScore: 'weighted_score',
      recommendation: 'recommendation',
    };
    const sortColumn = sortColumnMap[String(sortBy)] || 'created_at';

    // Validate order
    const sortOrder = String(order).toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    // Validate limit and offset
    const limitNum = Math.min(Math.max(1, Number(limit) || 50), 1000);
    const offsetNum = Math.max(0, Number(offset) || 0);

    // Query for assessments
    const query = `
      SELECT
        id,
        client_name,
        consultant_name,
        created_at,
        updated_at,
        strategic_fit_score,
        strategic_fit_notes,
        cost_efficiency_score,
        cost_efficiency_notes,
        governance_fit_score,
        governance_fit_notes,
        integration_complexity_score,
        integration_complexity_notes,
        time_to_market_score,
        time_to_market_notes,
        strategic_fit_weight,
        cost_efficiency_weight,
        governance_fit_weight,
        integration_complexity_weight,
        time_to_market_weight,
        weighted_score,
        recommendation,
        ai_rationale,
        ai_next_steps
      FROM assessments
      ${whereClause}
      ORDER BY ${sortColumn} ${sortOrder}
      LIMIT ? OFFSET ?
    `;

    params.push(limitNum, offsetNum);

    const rows = db.prepare(query).all(...params);

    // Get total count for pagination
    const countQuery = `SELECT COUNT(*) as total FROM assessments ${whereClause}`;
    const countParams = params.slice(0, -2); // Remove limit and offset
    const countResult = db.prepare(countQuery).get(...countParams) as { total: number };

    // Transform rows to API format
    const assessments = rows.map(transformAssessmentRow);

    res.status(200).json({
      success: true,
      data: {
        assessments,
        pagination: {
          total: countResult.total,
          limit: limitNum,
          offset: offsetNum,
          hasMore: offsetNum + limitNum < countResult.total,
        },
      },
    });
  })
);

/**
 * GET /api/assessments/:id
 * Get a single assessment by ID
 */
router.get(
  '/:id',
  asyncHandler(async (req: Request, res: Response) => {
    const db = getDatabase();
    const { id } = req.params;

    // Validate ID is a number
    const assessmentId = parseInt(id, 10);
    if (isNaN(assessmentId)) {
      throw new AppError('Invalid assessment ID', 400);
    }

    const query = `
      SELECT
        id,
        client_name,
        consultant_name,
        created_at,
        updated_at,
        strategic_fit_score,
        strategic_fit_notes,
        cost_efficiency_score,
        cost_efficiency_notes,
        governance_fit_score,
        governance_fit_notes,
        integration_complexity_score,
        integration_complexity_notes,
        time_to_market_score,
        time_to_market_notes,
        strategic_fit_weight,
        cost_efficiency_weight,
        governance_fit_weight,
        integration_complexity_weight,
        time_to_market_weight,
        weighted_score,
        recommendation,
        ai_rationale,
        ai_next_steps
      FROM assessments
      WHERE id = ?
    `;

    const row = db.prepare(query).get(assessmentId);

    if (!row) {
      throw new AppError(`Assessment with ID ${assessmentId} not found`, 404);
    }

    const assessment = transformAssessmentRow(row);

    res.status(200).json({
      success: true,
      data: assessment,
    });
  })
);

/**
 * POST /api/assessments
 * Create a new assessment
 */
router.post(
  '/',
  validateAssessment,
  asyncHandler(async (req: Request, res: Response) => {
    const db = getDatabase();
    const body = req.body as AssessmentRequestBody;

    // Calculate weighted score
    const weightedScore = calculateWeightedScore(body.scores, body.weights);

    // Determine recommendation
    const recommendation = determineRecommendation(weightedScore);

    // Generate AI rationale and next steps
    const aiRationale = generateRationale(body.scores, body.weights, recommendation);
    const nextStepsArray = generateNextSteps(recommendation);
    const aiNextSteps = nextStepsArray.join('\n');

    // Insert into database (transform camelCase to snake_case)
    const insertQuery = `
      INSERT INTO assessments (
        client_name,
        consultant_name,
        strategic_fit_score,
        strategic_fit_notes,
        cost_efficiency_score,
        cost_efficiency_notes,
        governance_fit_score,
        governance_fit_notes,
        integration_complexity_score,
        integration_complexity_notes,
        time_to_market_score,
        time_to_market_notes,
        strategic_fit_weight,
        cost_efficiency_weight,
        governance_fit_weight,
        integration_complexity_weight,
        time_to_market_weight,
        weighted_score,
        recommendation,
        ai_rationale,
        ai_next_steps
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const result = db
      .prepare(insertQuery)
      .run(
        body.clientName,
        body.consultantName,
        body.scores.strategicFit,
        body.notes.strategicFit || null,
        body.scores.costEfficiency,
        body.notes.costEfficiency || null,
        body.scores.governanceFit,
        body.notes.governanceFit || null,
        body.scores.integrationComplexity,
        body.notes.integrationComplexity || null,
        body.scores.timeToMarket,
        body.notes.timeToMarket || null,
        body.weights.strategicFit,
        body.weights.costEfficiency,
        body.weights.governanceFit,
        body.weights.integrationComplexity,
        body.weights.timeToMarket,
        weightedScore,
        recommendation.charAt(0).toUpperCase() + recommendation.slice(1).toLowerCase(), // Capitalize for DB
        aiRationale,
        aiNextSteps
      );

    // Retrieve the newly created assessment
    const selectQuery = `
      SELECT
        id,
        client_name,
        consultant_name,
        created_at,
        updated_at,
        strategic_fit_score,
        strategic_fit_notes,
        cost_efficiency_score,
        cost_efficiency_notes,
        governance_fit_score,
        governance_fit_notes,
        integration_complexity_score,
        integration_complexity_notes,
        time_to_market_score,
        time_to_market_notes,
        strategic_fit_weight,
        cost_efficiency_weight,
        governance_fit_weight,
        integration_complexity_weight,
        time_to_market_weight,
        weighted_score,
        recommendation,
        ai_rationale,
        ai_next_steps
      FROM assessments
      WHERE id = ?
    `;

    const newAssessment = db.prepare(selectQuery).get(result.lastInsertRowid);

    if (!newAssessment) {
      throw new AppError('Failed to retrieve newly created assessment', 500);
    }

    const assessment = transformAssessmentRow(newAssessment);

    res.status(201).json({
      success: true,
      data: assessment,
    });
  })
);

/**
 * PUT /api/assessments/:id
 * Update an existing assessment
 */
router.put(
  '/:id',
  validateAssessment,
  asyncHandler(async (req: Request, res: Response) => {
    const db = getDatabase();
    const { id } = req.params;
    const body = req.body as AssessmentRequestBody;

    // Validate ID is a number
    const assessmentId = parseInt(id, 10);
    if (isNaN(assessmentId)) {
      throw new AppError('Invalid assessment ID', 400);
    }

    // Check if assessment exists
    const existingAssessment = db
      .prepare('SELECT id FROM assessments WHERE id = ?')
      .get(assessmentId);

    if (!existingAssessment) {
      throw new AppError(`Assessment with ID ${assessmentId} not found`, 404);
    }

    // Calculate weighted score
    const weightedScore = calculateWeightedScore(body.scores, body.weights);

    // Determine recommendation
    const recommendation = determineRecommendation(weightedScore);

    // Generate AI rationale and next steps
    const aiRationale = generateRationale(body.scores, body.weights, recommendation);
    const nextStepsArray = generateNextSteps(recommendation);
    const aiNextSteps = nextStepsArray.join('\n');

    // Update in database (transform camelCase to snake_case)
    const updateQuery = `
      UPDATE assessments
      SET
        client_name = ?,
        consultant_name = ?,
        strategic_fit_score = ?,
        strategic_fit_notes = ?,
        cost_efficiency_score = ?,
        cost_efficiency_notes = ?,
        governance_fit_score = ?,
        governance_fit_notes = ?,
        integration_complexity_score = ?,
        integration_complexity_notes = ?,
        time_to_market_score = ?,
        time_to_market_notes = ?,
        strategic_fit_weight = ?,
        cost_efficiency_weight = ?,
        governance_fit_weight = ?,
        integration_complexity_weight = ?,
        time_to_market_weight = ?,
        weighted_score = ?,
        recommendation = ?,
        ai_rationale = ?,
        ai_next_steps = ?,
        updated_at = datetime('now')
      WHERE id = ?
    `;

    db.prepare(updateQuery).run(
      body.clientName,
      body.consultantName,
      body.scores.strategicFit,
      body.notes.strategicFit || null,
      body.scores.costEfficiency,
      body.notes.costEfficiency || null,
      body.scores.governanceFit,
      body.notes.governanceFit || null,
      body.scores.integrationComplexity,
      body.notes.integrationComplexity || null,
      body.scores.timeToMarket,
      body.notes.timeToMarket || null,
      body.weights.strategicFit,
      body.weights.costEfficiency,
      body.weights.governanceFit,
      body.weights.integrationComplexity,
      body.weights.timeToMarket,
      weightedScore,
      recommendation.charAt(0).toUpperCase() + recommendation.slice(1).toLowerCase(), // Capitalize for DB
      aiRationale,
      aiNextSteps,
      assessmentId
    );

    // Retrieve the updated assessment
    const selectQuery = `
      SELECT
        id,
        client_name,
        consultant_name,
        created_at,
        updated_at,
        strategic_fit_score,
        strategic_fit_notes,
        cost_efficiency_score,
        cost_efficiency_notes,
        governance_fit_score,
        governance_fit_notes,
        integration_complexity_score,
        integration_complexity_notes,
        time_to_market_score,
        time_to_market_notes,
        strategic_fit_weight,
        cost_efficiency_weight,
        governance_fit_weight,
        integration_complexity_weight,
        time_to_market_weight,
        weighted_score,
        recommendation,
        ai_rationale,
        ai_next_steps
      FROM assessments
      WHERE id = ?
    `;

    const updatedAssessment = db.prepare(selectQuery).get(assessmentId);

    if (!updatedAssessment) {
      throw new AppError('Failed to retrieve updated assessment', 500);
    }

    const assessment = transformAssessmentRow(updatedAssessment);

    res.status(200).json({
      success: true,
      data: assessment,
    });
  })
);

/**
 * DELETE /api/assessments/:id
 * Delete an assessment
 */
router.delete(
  '/:id',
  asyncHandler(async (req: Request, res: Response) => {
    const db = getDatabase();
    const { id } = req.params;

    // Validate ID is a number
    const assessmentId = parseInt(id, 10);
    if (isNaN(assessmentId)) {
      throw new AppError('Invalid assessment ID', 400);
    }

    // Check if assessment exists
    const existingAssessment = db
      .prepare('SELECT id FROM assessments WHERE id = ?')
      .get(assessmentId);

    if (!existingAssessment) {
      throw new AppError(`Assessment with ID ${assessmentId} not found`, 404);
    }

    // Delete the assessment
    const deleteQuery = 'DELETE FROM assessments WHERE id = ?';
    db.prepare(deleteQuery).run(assessmentId);

    res.status(200).json({
      success: true,
      message: `Assessment with ID ${assessmentId} deleted successfully`,
    });
  })
);

export default router;
