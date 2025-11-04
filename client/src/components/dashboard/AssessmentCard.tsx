import React from 'react';
import { Calendar, User, TrendingUp } from 'lucide-react';
import type { AssessmentListItem } from '../../types/index';

interface AssessmentCardProps {
  assessment: AssessmentListItem;
  onClick?: () => void;
}

const AssessmentCard: React.FC<AssessmentCardProps> = ({ assessment, onClick }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation) {
      case 'Build':
        return {
          bg: 'bg-blue-100',
          text: 'text-blue-800',
          border: 'border-blue-200',
          glow: 'shadow-blue-100',
        };
      case 'Buy':
        return {
          bg: 'bg-green-100',
          text: 'text-green-800',
          border: 'border-green-200',
          glow: 'shadow-green-100',
        };
      case 'Hybrid':
        return {
          bg: 'bg-purple-100',
          text: 'text-purple-800',
          border: 'border-purple-200',
          glow: 'shadow-purple-100',
        };
      default:
        return {
          bg: 'bg-gray-100',
          text: 'text-gray-800',
          border: 'border-gray-200',
          glow: 'shadow-gray-100',
        };
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 7) return 'text-green-600';
    if (score >= 5) return 'text-yellow-600';
    return 'text-red-600';
  };

  const colors = getRecommendationColor(assessment.recommendation);

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md hover:border-gray-300 transition-all duration-200 cursor-pointer overflow-hidden group ${colors.glow}`}
    >
      {/* Header with Recommendation Badge */}
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 truncate">
          {assessment.clientName}
        </h3>
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${colors.bg} ${colors.text} ${colors.border}`}
        >
          {assessment.recommendation}
        </span>
      </div>

      {/* Card Body */}
      <div className="px-4 py-4 space-y-3">
        {/* Consultant */}
        <div className="flex items-center text-sm text-gray-600">
          <User className="w-4 h-4 mr-2 flex-shrink-0" />
          <span className="truncate">{assessment.consultantName}</span>
        </div>

        {/* Date */}
        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
          <span>{formatDate(assessment.createdAt)}</span>
        </div>

        {/* Score */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <div className="flex items-center text-sm text-gray-600">
            <TrendingUp className="w-4 h-4 mr-2 flex-shrink-0" />
            <span>Score</span>
          </div>
          <span className={`text-2xl font-bold ${getScoreColor(assessment.weightedScore)}`}>
            {assessment.weightedScore.toFixed(1)}
          </span>
        </div>
      </div>

      {/* Hover Effect Footer */}
      <div className="px-4 py-2 bg-gray-50 border-t border-gray-200 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <p className="text-xs text-gray-500 text-center">Click to view details</p>
      </div>
    </div>
  );
};

export default AssessmentCard;
