import { Router, Request, Response } from 'express';
import { getDatabase } from '../db/database.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = Router();

/**
 * Transform database row to API response format
 * (Same transformation as in assessments route)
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
 * GET /api/samples
 * Get sample/template assessments
 * Filters assessments where consultant_name = 'Template' or client_name starts with 'Sample:'
 */
router.get(
  '/',
  asyncHandler(async (req: Request, res: Response) => {
    const db = getDatabase();

    // Query for sample assessments
    // Filter by consultant_name = 'Template' OR client_name LIKE 'Sample:%'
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
      WHERE consultant_name = 'Template' OR client_name LIKE 'Sample:%'
      ORDER BY created_at DESC
    `;

    const rows = db.prepare(query).all();

    // Transform rows to API format
    const samples = rows.map(transformAssessmentRow);

    res.status(200).json({
      success: true,
      data: {
        samples,
        count: samples.length,
      },
    });
  })
);

export default router;
