import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Label } from 'recharts';
import type { Scores } from '../../types/index';
import { calculate2x2Position } from '../../utils/calculations';

interface TwoByTwoMatrixProps {
  scores: Scores;
  clientName?: string;
}

export const TwoByTwoMatrix: React.FC<TwoByTwoMatrixProps> = ({ scores, clientName = 'Client' }) => {
  const position = calculate2x2Position(scores);

  // Create data point for scatter chart
  const data = [{ x: position.x, y: position.y, name: clientName }];

  // Define quadrant backgrounds
  const QuadrantBackgrounds = () => (
    <g>
      {/* Buy - Low Control, Low Value (Bottom Left) */}
      <rect x={0} y={200} width={200} height={200} fill="#10B981" opacity={0.1} />
      <text x={100} y={280} textAnchor="middle" fill="#059669" fontSize={14} fontWeight="600">
        BUY
      </text>
      <text x={100} y={300} textAnchor="middle" fill="#059669" fontSize={10}>
        Low Control
      </text>
      <text x={100} y={315} textAnchor="middle" fill="#059669" fontSize={10}>
        Low Value
      </text>

      {/* Hybrid - Middle zones (Top Left & Bottom Right) */}
      <rect x={0} y={0} width={200} height={200} fill="#F59E0B" opacity={0.1} />
      <text x={100} y={80} textAnchor="middle" fill="#D97706" fontSize={14} fontWeight="600">
        HYBRID
      </text>
      <text x={100} y={100} textAnchor="middle" fill="#D97706" fontSize={10}>
        Low Control
      </text>
      <text x={100} y={115} textAnchor="middle" fill="#D97706" fontSize={10}>
        High Value
      </text>

      <rect x={200} y={200} width={200} height={200} fill="#F59E0B" opacity={0.1} />
      <text x={300} y={280} textAnchor="middle" fill="#D97706" fontSize={14} fontWeight="600">
        HYBRID
      </text>
      <text x={300} y={300} textAnchor="middle" fill="#D97706" fontSize={10}>
        High Control
      </text>
      <text x={300} y={315} textAnchor="middle" fill="#D97706" fontSize={10}>
        Low Value
      </text>

      {/* Build - High Control, High Value (Top Right) */}
      <rect x={200} y={0} width={200} height={200} fill="#0047AB" opacity={0.1} />
      <text x={300} y={80} textAnchor="middle" fill="#0047AB" fontSize={14} fontWeight="600">
        BUILD
      </text>
      <text x={300} y={100} textAnchor="middle" fill="#0047AB" fontSize={10}>
        High Control
      </text>
      <text x={300} y={115} textAnchor="middle" fill="#0047AB" fontSize={10}>
        High Value
      </text>
    </g>
  );

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-lg rounded-lg border border-gray-200">
          <p className="font-semibold text-gray-900">{payload[0].payload.name}</p>
          <p className="text-sm text-gray-600">Control Need: {payload[0].payload.x.toFixed(2)}</p>
          <p className="text-sm text-gray-600">Strategic Value: {payload[0].payload.y.toFixed(2)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Strategic Positioning Matrix</h3>
      <p className="text-sm text-gray-600 mb-4">
        Position based on Control Need (Governance + Integration) vs Strategic Value (Strategic Fit + Time-to-Market)
      </p>
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <ResponsiveContainer width="100%" height={400}>
          <ScatterChart
            margin={{ top: 20, right: 20, bottom: 50, left: 50 }}
          >
            <defs>
              <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
                <feOffset dx="2" dy="2" result="offsetblur" />
                <feComponentTransfer>
                  <feFuncA type="linear" slope="0.3" />
                </feComponentTransfer>
                <feMerge>
                  <feMergeNode />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

            <XAxis
              type="number"
              dataKey="x"
              domain={[0, 5]}
              ticks={[0, 1, 2, 3, 4, 5]}
              stroke="#6b7280"
            >
              <Label
                value="Control Need (Governance + Integration)"
                offset={-35}
                position="insideBottom"
                style={{ fill: '#374151', fontWeight: 600 }}
              />
            </XAxis>

            <YAxis
              type="number"
              dataKey="y"
              domain={[0, 5]}
              ticks={[0, 1, 2, 3, 4, 5]}
              stroke="#6b7280"
            >
              <Label
                value="Strategic Value (Strategic Fit + Time-to-Market)"
                angle={-90}
                offset={-35}
                position="insideLeft"
                style={{ fill: '#374151', fontWeight: 600, textAnchor: 'middle' }}
              />
            </YAxis>

            <Tooltip content={<CustomTooltip />} />

            {/* Render quadrant backgrounds */}
            <g>
              <QuadrantBackgrounds />
            </g>

            {/* Plot the data point */}
            <Scatter
              data={data}
              fill="#EF4444"
              filter="url(#shadow)"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill="#EF4444" />
              ))}
              {data.map((entry, index) => (
                <circle
                  key={`point-${index}`}
                  cx={entry.x * 80} // Scale to 400px canvas (80 = 400/5)
                  cy={400 - (entry.y * 80)} // Invert Y and scale
                  r={8}
                  fill="#EF4444"
                  stroke="#fff"
                  strokeWidth={2}
                />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>

        <div className="mt-4 flex justify-center items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-[#10B981]"></div>
            <span className="text-gray-700">Buy Zone</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-[#F59E0B]"></div>
            <span className="text-gray-700">Hybrid Zone</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-[#0047AB]"></div>
            <span className="text-gray-700">Build Zone</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-[#EF4444] border-2 border-white"></div>
            <span className="text-gray-700 font-semibold">Your Position</span>
          </div>
        </div>
      </div>
    </div>
  );
};
