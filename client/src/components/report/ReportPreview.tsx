import React from 'react';
import type { Assessment } from '../../types/index';
import { Calendar, User, Award, TrendingUp } from 'lucide-react';
import { DIMENSIONS } from '../../utils/constants';

interface ReportPreviewProps {
  assessment: Assessment;
}

export const ReportPreview: React.FC<ReportPreviewProps> = ({ assessment }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getRecommendationColor = (recommendation: string) => {
    const colorMap: Record<string, string> = {
      'Buy': 'bg-green-100 text-green-800 border-green-300',
      'Hybrid': 'bg-orange-100 text-orange-800 border-orange-300',
      'Build': 'bg-blue-100 text-blue-800 border-blue-300'
    };
    return colorMap[recommendation] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">Report Preview</h3>
            <p className="text-blue-100 text-sm">
              Executive summary for {assessment.clientName}
            </p>
          </div>
          <div className={`px-4 py-2 rounded-lg border ${getRecommendationColor(assessment.recommendation)}`}>
            <p className="text-xs font-semibold uppercase">Recommendation</p>
            <p className="text-lg font-bold">{assessment.recommendation}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Metadata Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <User className="w-5 h-5 text-blue-600 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-gray-600 uppercase">Client</p>
              <p className="text-sm font-bold text-gray-900 truncate">{assessment.clientName}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <User className="w-5 h-5 text-purple-600 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-gray-600 uppercase">Consultant</p>
              <p className="text-sm font-bold text-gray-900 truncate">{assessment.consultantName}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <Calendar className="w-5 h-5 text-green-600 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-gray-600 uppercase">Date</p>
              <p className="text-sm font-bold text-gray-900">
                {assessment.createdAt ? formatDate(assessment.createdAt) : 'N/A'}
              </p>
            </div>
          </div>
        </div>

        {/* Weighted Score */}
        <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Award className="w-6 h-6 text-blue-600" />
              <div>
                <p className="text-xs font-semibold text-blue-800 uppercase">Weighted Score</p>
                <p className="text-2xl font-bold text-blue-900">{assessment.weightedScore.toFixed(2)}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-blue-700">Out of 5.0</p>
              <div className="mt-1 w-32 bg-blue-200 rounded-full h-3">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all"
                  style={{ width: `${(assessment.weightedScore / 5) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Dimension Scores */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-gray-600" />
            Dimension Scores
          </h4>
          <div className="space-y-2">
            {DIMENSIONS.map((dimension) => {
              const score = assessment.scores[dimension.key];
              const weight = assessment.weights[dimension.key];
              const percentage = (score / 5) * 100;

              return (
                <div key={dimension.key} className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: dimension.color }}
                        ></div>
                        <span className="text-sm font-medium text-gray-700">
                          {dimension.label}
                        </span>
                        <span className="text-xs text-gray-500">
                          ({(weight * 100).toFixed(0)}%)
                        </span>
                      </div>
                      <span className="text-sm font-bold text-gray-900">
                        {score.toFixed(1)}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: dimension.color
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Rationale Preview */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-2">Strategic Rationale</h4>
          <div className="bg-purple-50 border-l-4 border-purple-600 p-4 rounded-r-lg">
            <p className="text-sm text-gray-700 line-clamp-3">
              {assessment.aiRationale}
            </p>
          </div>
        </div>

        {/* Next Steps Preview */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-2">Next Steps</h4>
          <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded-r-lg">
            <p className="text-sm text-gray-700 line-clamp-3">
              {assessment.aiNextSteps}
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          This is a preview. Export to view the full detailed report.
        </p>
      </div>
    </div>
  );
};
