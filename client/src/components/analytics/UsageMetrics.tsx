import React from 'react';
import type { AnalyticsData, Recommendation } from '../../types/index';
import { Users, FileText, BarChart3, TrendingUp, TrendingDown } from 'lucide-react';

interface UsageMetricsProps {
  analyticsData: AnalyticsData;
}

export const UsageMetrics: React.FC<UsageMetricsProps> = ({ analyticsData }) => {
  // Calculate average weighted score
  const averageScore = Object.values(analyticsData.averageScores).reduce((sum, val) => sum + val, 0) /
    Object.values(analyticsData.averageScores).length;

  // Find most common recommendation
  const recommendations = analyticsData.recommendationBreakdown;
  const mostCommonRecommendation = (Object.keys(recommendations) as Recommendation[]).reduce((a, b) =>
    recommendations[a] > recommendations[b] ? a : b
  );

  // Calculate trends (mock data for now - would need historical data from API)
  const assessmentTrend = 'up'; // Would calculate from historical data
  const assessmentTrendPercent = 12.5; // Would calculate from historical data

  const consultantTrend = 'up'; // Would calculate from historical data
  const consultantTrendPercent = 8.3; // Would calculate from historical data

  const metrics = [
    {
      label: 'Total Assessments',
      value: analyticsData.totalAssessments,
      icon: FileText,
      color: 'blue',
      trend: assessmentTrend,
      trendPercent: assessmentTrendPercent,
      description: 'All-time assessments completed'
    },
    {
      label: 'Unique Consultants',
      value: analyticsData.uniqueConsultants,
      icon: Users,
      color: 'purple',
      trend: consultantTrend,
      trendPercent: consultantTrendPercent,
      description: 'Active consultants using the tool'
    },
    {
      label: 'Average Score',
      value: averageScore.toFixed(2),
      icon: BarChart3,
      color: 'green',
      trend: null,
      trendPercent: 0,
      description: 'Mean weighted score across dimensions'
    },
    {
      label: 'Most Common',
      value: mostCommonRecommendation,
      icon: TrendingUp,
      color: getRecommendationColor(mostCommonRecommendation),
      trend: null,
      trendPercent: 0,
      description: `${recommendations[mostCommonRecommendation]} ${mostCommonRecommendation} recommendations`
    }
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900">Key Metrics</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          const colorClasses = getColorClasses(metric.color);

          return (
            <div
              key={metric.label}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${colorClasses.bg}`}>
                  <Icon className={`w-6 h-6 ${colorClasses.text}`} />
                </div>
                {metric.trend && (
                  <div className={`flex items-center gap-1 text-sm font-semibold ${
                    metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {metric.trend === 'up' ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    <span>{metric.trendPercent}%</span>
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <p className="text-sm font-medium text-gray-600">{metric.label}</p>
                <p className="text-3xl font-bold text-gray-900">{metric.value}</p>
                <p className="text-xs text-gray-500">{metric.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recommendation breakdown bar */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommendation Distribution</h3>

        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="h-8 bg-gray-100 rounded-full overflow-hidden flex">
                {(Object.keys(recommendations) as Recommendation[]).map((rec) => {
                  const percentage = (recommendations[rec] / analyticsData.totalAssessments) * 100;
                  if (percentage === 0) return null;

                  return (
                    <div
                      key={rec}
                      className={`h-full flex items-center justify-center text-xs font-semibold text-white ${
                        getRecommendationBgClass(rec)
                      }`}
                      style={{ width: `${percentage}%` }}
                      title={`${rec}: ${recommendations[rec]} (${percentage.toFixed(1)}%)`}
                    >
                      {percentage > 10 && `${percentage.toFixed(0)}%`}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {(Object.keys(recommendations) as Recommendation[]).map((rec) => {
              const count = recommendations[rec];
              const percentage = (count / analyticsData.totalAssessments) * 100;

              return (
                <div key={rec} className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full ${getRecommendationBgClass(rec)}`}></div>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-semibold text-gray-900">{rec}</span>
                      <span className="text-xs text-gray-500">{percentage.toFixed(1)}%</span>
                    </div>
                    <p className="text-xs text-gray-600">{count} assessments</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper functions
function getColorClasses(color: string) {
  const colorMap: Record<string, { bg: string; text: string }> = {
    blue: { bg: 'bg-blue-100', text: 'text-blue-600' },
    purple: { bg: 'bg-purple-100', text: 'text-purple-600' },
    green: { bg: 'bg-green-100', text: 'text-green-600' },
    orange: { bg: 'bg-orange-100', text: 'text-orange-600' },
    red: { bg: 'bg-red-100', text: 'text-red-600' }
  };

  return colorMap[color] || colorMap.blue;
}

function getRecommendationColor(recommendation: Recommendation): string {
  const colorMap: Record<Recommendation, string> = {
    'Buy': 'green',
    'Hybrid': 'orange',
    'Build': 'blue'
  };

  return colorMap[recommendation];
}

function getRecommendationBgClass(recommendation: Recommendation): string {
  const classMap: Record<Recommendation, string> = {
    'Buy': 'bg-green-500',
    'Hybrid': 'bg-orange-500',
    'Build': 'bg-blue-600'
  };

  return classMap[recommendation];
}
