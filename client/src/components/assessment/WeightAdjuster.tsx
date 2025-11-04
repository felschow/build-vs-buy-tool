import React, { useState } from 'react';
import type { Weights } from '../../types/index';
import { DEFAULT_WEIGHTS, DIMENSIONS } from '../../utils/constants';

interface WeightAdjusterProps {
  weights: Weights;
  onChange: (weights: Weights) => void;
}

const WeightAdjuster: React.FC<WeightAdjusterProps> = ({ weights, onChange }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const calculateSum = (): number => {
    return Object.values(weights).reduce((sum, weight) => sum + weight, 0);
  };

  const isDefault = (): boolean => {
    return Object.keys(weights).every(
      key => Math.abs(weights[key as keyof Weights] - DEFAULT_WEIGHTS[key as keyof Weights]) < 0.001
    );
  };

  const handleWeightChange = (key: keyof Weights, value: number) => {
    onChange({
      ...weights,
      [key]: value / 100
    });
  };

  const handleReset = () => {
    onChange(DEFAULT_WEIGHTS);
  };

  const sum = calculateSum();
  const isValid = Math.abs(sum - 1.0) < 0.001;
  const sumPercentage = (sum * 100).toFixed(0);

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <svg
            className={`w-5 h-5 transition-transform text-gray-600 ${isExpanded ? 'rotate-90' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-900">Adjust Dimension Weights</span>
            {!isDefault() && (
              <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-medium rounded">
                Custom
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {!isValid && (
            <span className="text-xs text-amber-600 font-medium">
              Must sum to 100%
            </span>
          )}
          <span className={`text-sm font-semibold ${
            isValid ? 'text-green-600' : 'text-amber-600'
          }`}>
            {sumPercentage}%
          </span>
        </div>
      </button>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="px-4 pb-4 pt-2 border-t border-gray-100">
          {/* Description */}
          <p className="text-sm text-gray-600 mb-4">
            Adjust how much each dimension contributes to the final recommendation.
            The total must equal 100%.
          </p>

          {/* Weight Sliders */}
          <div className="space-y-4 mb-4">
            {DIMENSIONS.map((dimension) => {
              const weightPercent = weights[dimension.key] * 100;
              return (
                <div key={dimension.key} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700">
                      {dimension.label}
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min="0"
                        max="100"
                        step="1"
                        value={weightPercent.toFixed(0)}
                        onChange={(e) => handleWeightChange(dimension.key, Number(e.target.value))}
                        className="w-16 px-2 py-1 text-sm text-right border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      />
                      <span className="text-sm text-gray-500 w-4">%</span>
                    </div>
                  </div>

                  <div className="relative">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="1"
                      value={weightPercent}
                      onChange={(e) => handleWeightChange(dimension.key, Number(e.target.value))}
                      className="w-full h-2 rounded-lg appearance-none cursor-pointer weight-slider"
                      style={{
                        background: `linear-gradient(to right, ${dimension.color} 0%, ${dimension.color} ${weightPercent}%, #e5e7eb ${weightPercent}%, #e5e7eb 100%)`
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Validation Message */}
          {!isValid && (
            <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg mb-4">
              <svg
                className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
              <div className="flex-1">
                <p className="text-sm font-medium text-amber-800">
                  Weights don't sum to 100%
                </p>
                <p className="text-xs text-amber-700 mt-1">
                  Current total: {sumPercentage}%. Adjust the sliders so they add up to exactly 100%.
                </p>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <button
              onClick={handleReset}
              disabled={isDefault()}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Reset to Default
            </button>

            {isValid ? (
              <div className="flex items-center gap-2 text-green-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm font-medium">Valid weights</span>
              </div>
            ) : (
              <span className="text-sm text-gray-500">
                Adjust to continue
              </span>
            )}
          </div>
        </div>
      )}

      <style>{`
        .weight-slider::-webkit-slider-thumb {
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: white;
          border: 2px solid #3b82f6;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          transition: all 0.2s;
        }

        .weight-slider::-webkit-slider-thumb:hover {
          transform: scale(1.1);
          box-shadow: 0 3px 6px rgba(0,0,0,0.15);
        }

        .weight-slider::-webkit-slider-thumb:active {
          transform: scale(1.15);
        }

        .weight-slider::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: white;
          border: 2px solid #3b82f6;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          transition: all 0.2s;
        }

        .weight-slider::-moz-range-thumb:hover {
          transform: scale(1.1);
          box-shadow: 0 3px 6px rgba(0,0,0,0.15);
        }

        .weight-slider::-moz-range-thumb:active {
          transform: scale(1.15);
        }
      `}</style>
    </div>
  );
};

export default WeightAdjuster;
