import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { Assessment } from '../../types/index';
import { FileText, TrendingUp } from 'lucide-react';

interface TemplateCardProps {
  sample: Assessment;
}

const TemplateCard: React.FC<TemplateCardProps> = ({ sample }) => {
  const navigate = useNavigate();

  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation) {
      case 'Build':
        return {
          bg: 'bg-green-100',
          text: 'text-green-800',
          border: 'border-green-200',
        };
      case 'Buy':
        return {
          bg: 'bg-blue-100',
          text: 'text-blue-800',
          border: 'border-blue-200',
        };
      case 'Hybrid':
        return {
          bg: 'bg-purple-100',
          text: 'text-purple-800',
          border: 'border-purple-200',
        };
      default:
        return {
          bg: 'bg-gray-100',
          text: 'text-gray-800',
          border: 'border-gray-200',
        };
    }
  };

  const colors = getRecommendationColor(sample.recommendation);

  const handleUseTemplate = () => {
    // Navigate to new assessment form with pre-filled data
    navigate('/assessment/new', {
      state: {
        template: {
          scores: sample.scores,
          notes: sample.notes,
          weights: sample.weights,
        },
      },
    });
  };

  // Calculate average score for display
  const scoreValues = Object.values(sample.scores);
  const averageScore = scoreValues.reduce((sum, score) => sum + score, 0) / scoreValues.length;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow overflow-hidden">
      {/* Header with colored stripe */}
      <div className={`h-2 ${colors.bg}`}></div>

      <div className="p-6">
        {/* Client Name */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-900">{sample.clientName}</h3>
          </div>
        </div>

        {/* Recommendation Badge */}
        <div className="mb-4">
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${colors.bg} ${colors.text} ${colors.border}`}
          >
            {sample.recommendation}
          </span>
        </div>

        {/* Score Preview */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600 flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              Average Score
            </span>
            <span className="text-lg font-bold text-gray-900">{averageScore.toFixed(1)}</span>
          </div>

          {/* Score bars preview */}
          <div className="space-y-1.5">
            {Object.entries(sample.scores).slice(0, 3).map(([key, value]) => (
              <div key={key} className="flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${colors.bg} transition-all`}
                    style={{ width: `${(value / 5) * 100}%` }}
                  ></div>
                </div>
                <span className="text-xs text-gray-500 w-6 text-right">{value}</span>
              </div>
            ))}
            {Object.keys(sample.scores).length > 3 && (
              <p className="text-xs text-gray-400 text-center">
                +{Object.keys(sample.scores).length - 3} more
              </p>
            )}
          </div>
        </div>

        {/* Weighted Score */}
        <div className="flex items-center justify-between py-3 mb-4 border-t border-b border-gray-200">
          <span className="text-sm font-medium text-gray-700">Weighted Score</span>
          <span className="text-xl font-bold text-gray-900">
            {sample.weightedScore.toFixed(2)}
            <span className="text-sm text-gray-500 font-normal"> / 5.0</span>
          </span>
        </div>

        {/* Use Template Button */}
        <button
          onClick={handleUseTemplate}
          className="w-full px-4 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          Use as Template
        </button>

        {/* Consultant Info */}
        {sample.consultantName && (
          <p className="mt-3 text-xs text-gray-500 text-center">
            Created by {sample.consultantName}
          </p>
        )}
      </div>
    </div>
  );
};

export default TemplateCard;
