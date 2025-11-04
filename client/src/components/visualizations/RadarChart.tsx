import React from 'react';
import { Radar, RadarChart as RechartsRadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import type { Scores } from '../../types/index';
import { CHART_COLORS, DIMENSIONS } from '../../utils/constants';

interface RadarChartProps {
  scores: Scores;
}

export const RadarChart: React.FC<RadarChartProps> = ({ scores }) => {
  // Transform scores into radar chart data format
  const data = DIMENSIONS.map(dimension => ({
    dimension: dimension.label,
    score: scores[dimension.key],
    fullMark: 5
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const dimension = payload[0].payload.dimension;
      const score = payload[0].value;
      const dimensionConfig = DIMENSIONS.find(d => d.label === dimension);

      return (
        <div className="bg-white p-3 shadow-lg rounded-lg border border-gray-200">
          <p className="font-semibold text-gray-900">{dimension}</p>
          <p className="text-sm text-gray-600">Score: {score.toFixed(2)} / 5</p>
          {dimensionConfig && (
            <p className="text-xs text-gray-500 mt-1 max-w-xs">
              {dimensionConfig.description}
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  const CustomLegend = () => (
    <div className="flex flex-col gap-2 mt-6">
      <p className="text-sm font-semibold text-gray-900 mb-2">Dimensions</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {DIMENSIONS.map(dimension => (
          <div key={dimension.key} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: dimension.color }}
            ></div>
            <span className="text-sm text-gray-700">{dimension.label}</span>
            <span className="text-sm font-semibold text-gray-900 ml-auto">
              {scores[dimension.key].toFixed(1)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Dimension Radar Chart</h3>
      <p className="text-sm text-gray-600 mb-4">
        Visual representation of scores across all five dimensions (scale: 0-5)
      </p>
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <ResponsiveContainer width="100%" height={400}>
          <RechartsRadarChart data={data}>
            <PolarGrid stroke="#e5e7eb" />

            <PolarAngleAxis
              dataKey="dimension"
              tick={{ fill: '#374151', fontSize: 12 }}
              tickLine={{ stroke: '#9ca3af' }}
            />

            <PolarRadiusAxis
              angle={90}
              domain={[0, 5]}
              tick={{ fill: '#6b7280', fontSize: 11 }}
              tickCount={6}
            />

            <Radar
              name="Scores"
              dataKey="score"
              stroke="#0047AB"
              fill="#0047AB"
              fillOpacity={0.6}
              strokeWidth={2}
            />

            <Tooltip content={<CustomTooltip />} />
          </RechartsRadarChart>
        </ResponsiveContainer>

        <CustomLegend />

        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Average Score:</span>
            <span className="font-semibold text-gray-900">
              {(Object.values(scores).reduce((sum, val) => sum + val, 0) / Object.values(scores).length).toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
