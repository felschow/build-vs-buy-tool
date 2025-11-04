import React from 'react';
import type { Scores, Weights } from '../../types/index';
import { DIMENSIONS } from '../../utils/constants';

interface ScoreBreakdownProps {
  scores: Scores;
  weights: Weights;
  weightedScore: number;
}

export const ScoreBreakdown: React.FC<ScoreBreakdownProps> = ({ scores, weights, weightedScore }) => {
  // Calculate individual weighted scores and find min/max
  const breakdownData = DIMENSIONS.map(dimension => {
    const score = scores[dimension.key];
    const weight = weights[dimension.key];
    const weighted = score * weight;

    return {
      key: dimension.key,
      label: dimension.label,
      color: dimension.color,
      score,
      weight,
      weighted
    };
  });

  const weightedScores = breakdownData.map(d => d.weighted);
  const maxWeighted = Math.max(...weightedScores);
  const minWeighted = Math.min(...weightedScores);

  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Score Breakdown</h3>
      <p className="text-sm text-gray-600 mb-4">
        Detailed breakdown showing raw scores, weights, and weighted contributions
      </p>
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Dimension
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Score (1-5)
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Weight (%)
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Weighted Score
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Contribution
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {breakdownData.map((item) => {
                const isHighest = item.weighted === maxWeighted;
                const isLowest = item.weighted === minWeighted;
                const barWidth = (item.weighted / 5) * 100; // Max possible weighted score is 5

                return (
                  <tr
                    key={item.key}
                    className={`
                      ${isHighest ? 'bg-green-50' : ''}
                      ${isLowest ? 'bg-red-50' : ''}
                      hover:bg-gray-50 transition-colors
                    `}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full flex-shrink-0"
                          style={{ backgroundColor: item.color }}
                        ></div>
                        <span className="text-sm font-medium text-gray-900">
                          {item.label}
                        </span>
                        {isHighest && (
                          <span className="ml-2 px-2 py-0.5 text-xs font-semibold bg-green-100 text-green-800 rounded">
                            Highest
                          </span>
                        )}
                        {isLowest && (
                          <span className="ml-2 px-2 py-0.5 text-xs font-semibold bg-red-100 text-red-800 rounded">
                            Lowest
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-sm font-semibold text-gray-900">
                        {item.score.toFixed(1)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-sm text-gray-700">
                        {(item.weight * 100).toFixed(0)}%
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-sm font-semibold text-gray-900">
                        {item.weighted.toFixed(2)}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="w-full max-w-[200px]">
                        <div className="h-6 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${barWidth}%`,
                              backgroundColor: item.color,
                              opacity: 0.8
                            }}
                          ></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="bg-gray-50 border-t-2 border-gray-300">
              <tr>
                <td colSpan={3} className="px-4 py-3 text-left">
                  <span className="text-sm font-bold text-gray-900 uppercase">
                    Total Weighted Score
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className="text-lg font-bold text-gray-900">
                    {weightedScore.toFixed(2)}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-full max-w-[200px]">
                      <div className="h-6 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`
                            h-full rounded-full transition-all duration-300
                            ${weightedScore < 2.5 ? 'bg-green-500' : ''}
                            ${weightedScore >= 2.5 && weightedScore <= 3.5 ? 'bg-yellow-500' : ''}
                            ${weightedScore > 3.5 ? 'bg-blue-500' : ''}
                          `}
                          style={{ width: `${(weightedScore / 5) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Score Range:</span>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Min:</span>
                <span className="font-semibold text-gray-900">
                  {minWeighted.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Max:</span>
                <span className="font-semibold text-gray-900">
                  {maxWeighted.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Average:</span>
                <span className="font-semibold text-gray-900">
                  {(weightedScores.reduce((sum, val) => sum + val, 0) / weightedScores.length).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
