import React, { useState } from 'react';
import type { DimensionConfig } from '../../types/index';

interface ScoreSliderProps {
  dimension: DimensionConfig;
  score: number;
  onChange: (score: number) => void;
  notes?: string;
  onNotesChange: (notes: string) => void;
}

const ScoreSlider: React.FC<ScoreSliderProps> = ({
  dimension,
  score,
  onChange,
  notes = '',
  onNotesChange,
}) => {
  const [showGuide, setShowGuide] = useState(false);
  const maxNotesLength = 500;

  return (
    <div className="space-y-4">
      {/* Slider Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-700">
            Score
          </label>
          <div className="flex items-center gap-2">
            <span
              className="text-2xl font-bold px-3 py-1 rounded"
              style={{
                backgroundColor: `${dimension.color}20`,
                color: dimension.color
              }}
            >
              {score}
            </span>
            <span className="text-sm text-gray-500">/ 5</span>
          </div>
        </div>

        {/* Slider */}
        <div className="relative">
          <input
            type="range"
            min="1"
            max="5"
            step="1"
            value={score}
            onChange={(e) => onChange(Number(e.target.value))}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, ${dimension.color} 0%, ${dimension.color} ${((score - 1) / 4) * 100}%, #e5e7eb ${((score - 1) / 4) * 100}%, #e5e7eb 100%)`
            }}
          />
          <div className="flex justify-between mt-2 px-1">
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                onClick={() => onChange(num)}
                className={`text-xs font-medium transition-colors ${
                  score === num
                    ? 'text-gray-900'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>

        {/* Score Label */}
        <div className="text-center">
          <span className="text-sm font-semibold" style={{ color: dimension.color }}>
            {dimension.scoreGuide.find(g => g.score === score)?.label}
          </span>
        </div>
      </div>

      {/* Score Guide Toggle */}
      <div>
        <button
          onClick={() => setShowGuide(!showGuide)}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
        >
          <svg
            className={`w-4 h-4 transition-transform ${showGuide ? 'rotate-90' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="font-medium">Score Guide</span>
        </button>

        {/* Expandable Score Guide */}
        {showGuide && (
          <div className="mt-3 space-y-2 pl-6">
            {dimension.scoreGuide.map((guide) => (
              <div
                key={guide.score}
                className={`p-3 rounded border transition-all ${
                  score === guide.score
                    ? 'border-2'
                    : 'border border-gray-200 bg-gray-50'
                }`}
                style={score === guide.score ? {
                  borderColor: dimension.color,
                  backgroundColor: `${dimension.color}08`
                } : {}}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={`font-bold ${
                      score === guide.score ? 'text-lg' : 'text-sm'
                    }`}
                    style={score === guide.score ? { color: dimension.color } : {}}
                  >
                    {guide.score}
                  </span>
                  <span
                    className={`font-semibold ${
                      score === guide.score ? 'text-base' : 'text-sm text-gray-700'
                    }`}
                    style={score === guide.score ? { color: dimension.color } : {}}
                  >
                    {guide.label}
                  </span>
                </div>
                <p className={`text-sm ${
                  score === guide.score ? 'text-gray-700' : 'text-gray-600'
                }`}>
                  {guide.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Notes Section */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor={`notes-${dimension.key}`} className="text-sm font-medium text-gray-700">
            Notes / Rationale
            <span className="text-gray-400 font-normal ml-1">(optional)</span>
          </label>
          <span className={`text-xs ${
            notes.length > maxNotesLength
              ? 'text-red-600 font-semibold'
              : 'text-gray-500'
          }`}>
            {notes.length} / {maxNotesLength}
          </span>
        </div>
        <textarea
          id={`notes-${dimension.key}`}
          value={notes}
          onChange={(e) => onNotesChange(e.target.value)}
          placeholder="Add any notes or rationale for your score..."
          maxLength={maxNotesLength}
          rows={4}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-offset-1 focus:outline-none resize-none ${
            notes.length > maxNotesLength
              ? 'border-red-300 focus:ring-red-500'
              : 'border-gray-300 focus:ring-blue-500'
          }`}
        />
      </div>

      <style>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: white;
          border: 2px solid ${dimension.color};
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          transition: all 0.2s;
        }

        .slider::-webkit-slider-thumb:hover {
          transform: scale(1.1);
          box-shadow: 0 3px 6px rgba(0,0,0,0.15);
        }

        .slider::-webkit-slider-thumb:active {
          transform: scale(1.2);
        }

        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: white;
          border: 2px solid ${dimension.color};
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          transition: all 0.2s;
        }

        .slider::-moz-range-thumb:hover {
          transform: scale(1.1);
          box-shadow: 0 3px 6px rgba(0,0,0,0.15);
        }

        .slider::-moz-range-thumb:active {
          transform: scale(1.2);
        }
      `}</style>
    </div>
  );
};

export default ScoreSlider;
