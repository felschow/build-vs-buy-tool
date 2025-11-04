import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Label
} from 'recharts';
import type { AnalyticsData, Recommendation } from '../../types/index';
import { DIMENSIONS } from '../../utils/constants';

interface TrendChartsProps {
  analyticsData: AnalyticsData;
}

export const TrendCharts: React.FC<TrendChartsProps> = ({ analyticsData }) => {
  // Prepare data for line chart (assessments over time)
  const assessmentTrendData = analyticsData.assessmentsByMonth.map(item => ({
    month: item.month,
    count: item.count
  }));

  // Prepare data for bar chart (average scores by dimension)
  const dimensionScoreData = DIMENSIONS.map(dimension => ({
    dimension: dimension.label,
    score: analyticsData.averageScores[dimension.key],
    color: dimension.color
  }));

  // Prepare data for pie chart (recommendation distribution)
  const recommendationData = (Object.keys(analyticsData.recommendationBreakdown) as Recommendation[])
    .map(rec => ({
      name: rec,
      value: analyticsData.recommendationBreakdown[rec],
      percentage: (analyticsData.recommendationBreakdown[rec] / analyticsData.totalAssessments) * 100
    }))
    .filter(item => item.value > 0);

  const RECOMMENDATION_COLORS: Record<Recommendation, string> = {
    'Buy': '#10B981',
    'Hybrid': '#F59E0B',
    'Build': '#0047AB'
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-lg rounded-lg border border-gray-200">
          <p className="font-semibold text-gray-900">{label || payload[0].name}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm text-gray-600">
              {entry.name}: {typeof entry.value === 'number' ? entry.value.toFixed(2) : entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const PieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 shadow-lg rounded-lg border border-gray-200">
          <p className="font-semibold text-gray-900">{data.name}</p>
          <p className="text-sm text-gray-600">Count: {data.value}</p>
          <p className="text-sm text-gray-600">Percentage: {data.percentage.toFixed(1)}%</p>
        </div>
      );
    }
    return null;
  };

  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent
  }: any) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
    const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);

    if (percent < 0.05) return null; // Don't show label if less than 5%

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? 'start' : 'end'}
        dominantBaseline="central"
        className="text-sm font-semibold"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-900">Trend Analysis</h2>

      {/* Line Chart - Assessments Over Time */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Assessments Over Time</h3>
        <p className="text-sm text-gray-600 mb-4">
          Monthly assessment activity for the last 12 months
        </p>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={assessmentTrendData}
            margin={{ top: 10, right: 30, left: 20, bottom: 50 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="month"
              stroke="#6b7280"
              tick={{ fill: '#374151', fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis
              stroke="#6b7280"
              tick={{ fill: '#374151', fontSize: 12 }}
            >
              <Label
                value="Number of Assessments"
                angle={-90}
                position="insideLeft"
                style={{ textAnchor: 'middle', fill: '#374151', fontWeight: 600 }}
              />
            </YAxis>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="top"
              height={36}
              iconType="line"
              wrapperStyle={{ paddingTop: '10px' }}
            />
            <Line
              type="monotone"
              dataKey="count"
              name="Assessments"
              stroke="#0047AB"
              strokeWidth={2}
              dot={{ fill: '#0047AB', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart - Average Scores by Dimension */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Average Scores by Dimension</h3>
        <p className="text-sm text-gray-600 mb-4">
          Mean scores across all assessments for each evaluation dimension (scale: 0-5)
        </p>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart
            data={dimensionScoreData}
            margin={{ top: 10, right: 30, left: 20, bottom: 100 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="dimension"
              stroke="#6b7280"
              tick={{ fill: '#374151', fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={100}
            />
            <YAxis
              domain={[0, 5]}
              stroke="#6b7280"
              tick={{ fill: '#374151', fontSize: 12 }}
            >
              <Label
                value="Average Score"
                angle={-90}
                position="insideLeft"
                style={{ textAnchor: 'middle', fill: '#374151', fontWeight: 600 }}
              />
            </YAxis>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="top"
              height={36}
              wrapperStyle={{ paddingTop: '10px' }}
            />
            <Bar
              dataKey="score"
              name="Average Score"
              radius={[8, 8, 0, 0]}
            >
              {dimensionScoreData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        {/* Score statistics */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {dimensionScoreData.map((item) => (
              <div key={item.dimension} className="text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <p className="text-xs font-medium text-gray-700">{item.dimension}</p>
                </div>
                <p className="text-lg font-bold text-gray-900">{item.score.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pie Chart - Recommendation Distribution */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Recommendation Distribution</h3>
        <p className="text-sm text-gray-600 mb-4">
          Breakdown of final recommendations across all assessments
        </p>
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
          <ResponsiveContainer width="100%" height={350} className="lg:w-1/2">
            <PieChart>
              <Pie
                data={recommendationData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomizedLabel}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {recommendationData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={RECOMMENDATION_COLORS[entry.name as Recommendation]}
                  />
                ))}
              </Pie>
              <Tooltip content={<PieTooltip />} />
            </PieChart>
          </ResponsiveContainer>

          {/* Legend with details */}
          <div className="lg:w-1/2 space-y-4">
            {recommendationData.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: RECOMMENDATION_COLORS[item.name as Recommendation] }}
                  ></div>
                  <div>
                    <p className="font-semibold text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-600">{item.percentage.toFixed(1)}% of total</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-900">{item.value}</p>
                  <p className="text-xs text-gray-500">assessments</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
