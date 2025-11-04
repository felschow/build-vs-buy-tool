import Database from 'better-sqlite3';

/**
 * Analytics data interfaces
 */
interface AssessmentsByMonth {
  month: string;
  count: number;
}

interface AverageScores {
  strategicFit: number;
  costEfficiency: number;
  governanceFit: number;
  integrationComplexity: number;
  timeToMarket: number;
}

interface RecommendationBreakdown {
  recommendation: string;
  count: number;
  percentage: number;
}

interface ConsultantActivity {
  consultant: string;
  assessmentCount: number;
  lastAssessment: string;
}

interface RecentActivity {
  id: number;
  clientName: string;
  consultantName: string;
  recommendation: string;
  createdAt: string;
}

interface AnalyticsData {
  totalAssessments: number;
  uniqueConsultants: number;
  assessmentsByMonth: AssessmentsByMonth[];
  averageScores: AverageScores;
  recommendationBreakdown: RecommendationBreakdown[];
  consultantActivity: ConsultantActivity[];
  recentActivity: RecentActivity[];
}

/**
 * Calculate analytics data from the database
 */
export const calculateAnalytics = (db: Database.Database): AnalyticsData => {
  // Get total assessments
  const totalAssessmentsResult = db
    .prepare('SELECT COUNT(*) as count FROM assessments')
    .get() as { count: number };
  const totalAssessments = totalAssessmentsResult.count;

  // Get unique consultants
  const uniqueConsultantsResult = db
    .prepare('SELECT COUNT(DISTINCT consultantName) as count FROM assessments')
    .get() as { count: number };
  const uniqueConsultants = uniqueConsultantsResult.count;

  // Get assessments by month (last 12 months)
  const assessmentsByMonth = db
    .prepare(
      `
      SELECT
        strftime('%Y-%m', createdAt) as month,
        COUNT(*) as count
      FROM assessments
      WHERE createdAt >= date('now', '-12 months')
      GROUP BY strftime('%Y-%m', createdAt)
      ORDER BY month DESC
    `
    )
    .all() as AssessmentsByMonth[];

  // Get average scores across all assessments
  const averageScoresResult = db
    .prepare(
      `
      SELECT
        AVG(strategicFitScore) as strategicFit,
        AVG(costEfficiencyScore) as costEfficiency,
        AVG(governanceFitScore) as governanceFit,
        AVG(integrationComplexityScore) as integrationComplexity,
        AVG(timeToMarketScore) as timeToMarket
      FROM assessments
    `
    )
    .get() as AverageScores | null;

  const averageScores: AverageScores = averageScoresResult
    ? {
        strategicFit: Math.round((averageScoresResult.strategicFit || 0) * 100) / 100,
        costEfficiency: Math.round((averageScoresResult.costEfficiency || 0) * 100) / 100,
        governanceFit: Math.round((averageScoresResult.governanceFit || 0) * 100) / 100,
        integrationComplexity:
          Math.round((averageScoresResult.integrationComplexity || 0) * 100) / 100,
        timeToMarket: Math.round((averageScoresResult.timeToMarket || 0) * 100) / 100,
      }
    : {
        strategicFit: 0,
        costEfficiency: 0,
        governanceFit: 0,
        integrationComplexity: 0,
        timeToMarket: 0,
      };

  // Get recommendation breakdown
  const recommendationData = db
    .prepare(
      `
      SELECT
        recommendation,
        COUNT(*) as count
      FROM assessments
      GROUP BY recommendation
    `
    )
    .all() as { recommendation: string; count: number }[];

  const recommendationBreakdown: RecommendationBreakdown[] = recommendationData.map((item) => ({
    recommendation: item.recommendation,
    count: item.count,
    percentage: totalAssessments > 0 ? Math.round((item.count / totalAssessments) * 100) : 0,
  }));

  // Get consultant activity (top 10 most active)
  const consultantActivity = db
    .prepare(
      `
      SELECT
        consultantName as consultant,
        COUNT(*) as assessmentCount,
        MAX(createdAt) as lastAssessment
      FROM assessments
      GROUP BY consultantName
      ORDER BY assessmentCount DESC, lastAssessment DESC
      LIMIT 10
    `
    )
    .all() as ConsultantActivity[];

  // Get recent activity (last 10 assessments)
  const recentActivity = db
    .prepare(
      `
      SELECT
        id,
        clientName,
        consultantName,
        recommendation,
        createdAt
      FROM assessments
      ORDER BY createdAt DESC
      LIMIT 10
    `
    )
    .all() as RecentActivity[];

  return {
    totalAssessments,
    uniqueConsultants,
    assessmentsByMonth,
    averageScores,
    recommendationBreakdown,
    consultantActivity,
    recentActivity,
  };
};

/**
 * Get trend data for a specific metric
 */
export const getTrendData = (
  db: Database.Database,
  metric: 'assessments' | 'scores',
  months: number = 6
): any[] => {
  if (metric === 'assessments') {
    return db
      .prepare(
        `
        SELECT
          strftime('%Y-%m', createdAt) as month,
          COUNT(*) as count
        FROM assessments
        WHERE createdAt >= date('now', '-${months} months')
        GROUP BY strftime('%Y-%m', createdAt)
        ORDER BY month ASC
      `
      )
      .all();
  } else if (metric === 'scores') {
    return db
      .prepare(
        `
        SELECT
          strftime('%Y-%m', createdAt) as month,
          AVG(weightedScore) as avgScore
        FROM assessments
        WHERE createdAt >= date('now', '-${months} months')
        GROUP BY strftime('%Y-%m', createdAt)
        ORDER BY month ASC
      `
      )
      .all();
  }

  return [];
};

/**
 * Get consultant performance metrics
 */
export const getConsultantMetrics = (
  db: Database.Database,
  consultantName: string
): any => {
  const metrics = db
    .prepare(
      `
      SELECT
        COUNT(*) as totalAssessments,
        AVG(weightedScore) as avgWeightedScore,
        COUNT(DISTINCT clientName) as uniqueClients,
        MIN(createdAt) as firstAssessment,
        MAX(createdAt) as lastAssessment
      FROM assessments
      WHERE consultantName = ?
    `
    )
    .get(consultantName);

  const recommendationDist = db
    .prepare(
      `
      SELECT
        recommendation,
        COUNT(*) as count
      FROM assessments
      WHERE consultantName = ?
      GROUP BY recommendation
    `
    )
    .all(consultantName);

  return {
    ...metrics,
    recommendationDistribution: recommendationDist,
  };
};
