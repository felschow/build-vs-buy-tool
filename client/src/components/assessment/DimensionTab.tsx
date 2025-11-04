import React from 'react';
import type { DimensionConfig } from '../../types/index';
import ScoreSlider from './ScoreSlider';

interface DimensionTabProps {
  dimension: DimensionConfig;
  score: number;
  notes?: string;
  weight: number;
  onScoreChange: (score: number) => void;
  onNotesChange: (notes: string) => void;
}

const DimensionTab: React.FC<DimensionTabProps> = ({
  dimension,
  score,
  notes = '',
  weight,
  onScoreChange,
  onNotesChange,
}) => {
  return (
    <div className="space-y-6">
      {/* Dimension Header */}
      <div className="pb-6 border-b border-gray-200">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div
                className="w-1 h-8 rounded-full"
                style={{ backgroundColor: dimension.color }}
              />
              <h2
                className="text-2xl font-bold"
                style={{ color: dimension.color }}
              >
                {dimension.label}
              </h2>
            </div>
            <p className="text-gray-600 leading-relaxed ml-6">
              {dimension.description}
            </p>
          </div>

          {/* Weight Badge */}
          <div className="flex-shrink-0 ml-4">
            <div className="text-right">
              <div className="text-xs font-medium text-gray-500 mb-1">
                Weight
              </div>
              <div
                className="px-3 py-1.5 rounded-lg font-bold text-lg"
                style={{
                  backgroundColor: `${dimension.color}15`,
                  color: dimension.color
                }}
              >
                {(weight * 100).toFixed(0)}%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Score Slider Component */}
      <div className="bg-gray-50 rounded-lg p-6">
        <ScoreSlider
          dimension={dimension}
          score={score}
          onChange={onScoreChange}
          notes={notes}
          onNotesChange={onNotesChange}
        />
      </div>

      {/* Additional Context */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex gap-3">
          <svg
            className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <div className="flex-1">
            <h4 className="text-sm font-semibold text-blue-900 mb-1">
              Scoring Tip
            </h4>
            <p className="text-sm text-blue-800">
              Consider your organization's specific context when scoring. Higher scores
              generally favor building, while lower scores favor buying. Use the score
              guide above for detailed criteria.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DimensionTab;
