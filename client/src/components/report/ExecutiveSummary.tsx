import React from 'react';
import type { Assessment } from '../../types/index';
import { TwoByTwoMatrix } from '../visualizations/TwoByTwoMatrix';
import { RadarChart } from '../visualizations/RadarChart';
import { ScoreBreakdown } from '../visualizations/ScoreBreakdown';
import { Calendar, User, Award, Target, Lightbulb, CheckCircle2 } from 'lucide-react';
import { DIMENSIONS } from '../../utils/constants';

interface ExecutiveSummaryProps {
  assessment: Assessment;
}

export const ExecutiveSummary: React.FC<ExecutiveSummaryProps> = ({ assessment }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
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
    <div className="max-w-7xl mx-auto bg-white print:bg-white">
      {/* Header Section */}
      <div className="border-b-4 border-blue-600 pb-8 mb-8">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Build vs. Buy Assessment
            </h1>
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">
              Executive Summary Report
            </h2>
          </div>
          <div className="text-right">
            <div className={`inline-block px-6 py-3 rounded-lg border-2 ${getRecommendationColor(assessment.recommendation)}`}>
              <p className="text-xs font-semibold uppercase tracking-wider mb-1">Recommendation</p>
              <p className="text-2xl font-bold">{assessment.recommendation}</p>
            </div>
          </div>
        </div>

        {/* Client & Consultant Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <User className="w-8 h-8 text-blue-600" />
            <div>
              <p className="text-xs font-semibold text-gray-600 uppercase">Client</p>
              <p className="text-lg font-bold text-gray-900">{assessment.clientName}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <User className="w-8 h-8 text-purple-600" />
            <div>
              <p className="text-xs font-semibold text-gray-600 uppercase">Consultant</p>
              <p className="text-lg font-bold text-gray-900">{assessment.consultantName}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <Calendar className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-xs font-semibold text-gray-600 uppercase">Assessment Date</p>
              <p className="text-lg font-bold text-gray-900">
                {assessment.createdAt ? formatDate(assessment.createdAt) : 'N/A'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics Section */}
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Award className="w-6 h-6 text-blue-600" />
          Key Metrics
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          <div className="col-span-2 md:col-span-2 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
            <p className="text-sm font-semibold text-blue-800 uppercase mb-1">Weighted Score</p>
            <p className="text-4xl font-bold text-blue-900">{assessment.weightedScore.toFixed(2)}</p>
            <p className="text-xs text-blue-700 mt-1">Out of 5.0</p>
          </div>
          {DIMENSIONS.map((dimension) => {
            const score = assessment.scores[dimension.key];
            return (
              <div
                key={dimension.key}
                className="p-4 bg-gray-50 rounded-lg border border-gray-200"
              >
                <p className="text-xs font-semibold text-gray-600 uppercase mb-1 truncate">
                  {dimension.label}
                </p>
                <p className="text-2xl font-bold text-gray-900">{score.toFixed(1)}</p>
                <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${(score / 5) * 100}%`,
                      backgroundColor: dimension.color
                    }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Rationale Section */}
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Target className="w-6 h-6 text-purple-600" />
          Strategic Rationale
        </h3>
        <div className="bg-purple-50 border-l-4 border-purple-600 p-6 rounded-r-lg">
          <div className="prose max-w-none">
            <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
              {assessment.aiRationale}
            </p>
          </div>
        </div>
      </div>

      {/* Visualizations Section */}
      <div className="mb-8 space-y-8 page-break-before print:page-break-before">
        <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Lightbulb className="w-6 h-6 text-yellow-600" />
          Visual Analysis
        </h3>

        {/* 2x2 Matrix */}
        <div className="print:page-break-inside-avoid">
          <TwoByTwoMatrix scores={assessment.scores} clientName={assessment.clientName} />
        </div>

        {/* Radar Chart */}
        <div className="print:page-break-inside-avoid">
          <RadarChart scores={assessment.scores} />
        </div>

        {/* Score Breakdown */}
        <div className="print:page-break-inside-avoid">
          <ScoreBreakdown
            scores={assessment.scores}
            weights={assessment.weights}
            weightedScore={assessment.weightedScore}
          />
        </div>
      </div>

      {/* Notes Section */}
      {Object.values(assessment.notes).some(note => note && note.trim()) && (
        <div className="mb-8 page-break-before print:page-break-before">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Assessment Notes</h3>
          <div className="space-y-4">
            {DIMENSIONS.map((dimension) => {
              const note = assessment.notes[dimension.key];
              if (!note || !note.trim()) return null;

              return (
                <div
                  key={dimension.key}
                  className="p-4 bg-gray-50 rounded-lg border-l-4"
                  style={{ borderColor: dimension.color }}
                >
                  <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: dimension.color }}
                    ></div>
                    {dimension.label}
                  </h4>
                  <p className="text-gray-700 text-sm leading-relaxed">{note}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Next Steps Section */}
      <div className="mb-8 page-break-before print:page-break-before">
        <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-6 h-6 text-green-600" />
          Recommended Next Steps
        </h3>
        <div className="bg-green-50 border-l-4 border-green-600 p-6 rounded-r-lg">
          <div className="prose max-w-none">
            <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
              {assessment.aiNextSteps}
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-8 mt-8 border-t-2 border-gray-200 text-center text-sm text-gray-500">
        <p>
          This report was generated on{' '}
          {new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </p>
        <p className="mt-1">Build vs. Buy Assessment Tool - Confidential</p>
      </div>
    </div>
  );
};
