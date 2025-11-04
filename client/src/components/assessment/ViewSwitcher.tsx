import React from 'react';
import type { ViewMode } from '../../types/index';

interface ViewSwitcherProps {
  viewMode: ViewMode;
  onViewModeChange: (view: ViewMode) => void;
}

const ViewSwitcher: React.FC<ViewSwitcherProps> = ({ viewMode, onViewModeChange }) => {
  const views: Array<{
    mode: ViewMode;
    label: string;
    icon: JSX.Element;
    description: string;
  }> = [
    {
      mode: 'tabbed',
      label: 'Tabbed',
      description: 'Switch between dimensions using tabs',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
          />
        </svg>
      )
    },
    {
      mode: 'single',
      label: 'Single Form',
      description: 'View all dimensions on one page',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      )
    },
    {
      mode: 'wizard',
      label: 'Wizard',
      description: 'Step-by-step guided assessment',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 5l7 7-7 7M5 5l7 7-7 7"
          />
        </svg>
      )
    }
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-2">
      <div className="flex items-center gap-1">
        {/* Label */}
        <span className="text-sm font-medium text-gray-700 px-2 mr-1">
          View:
        </span>

        {/* View Buttons */}
        {views.map((view) => (
          <button
            key={view.mode}
            onClick={() => onViewModeChange(view.mode)}
            title={view.description}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm
              transition-all duration-200 ease-in-out
              ${viewMode === view.mode
                ? 'bg-blue-600 text-white shadow-md transform scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }
            `}
          >
            <span className={viewMode === view.mode ? 'transform scale-110' : ''}>
              {view.icon}
            </span>
            <span>{view.label}</span>

            {/* Active Indicator */}
            {viewMode === view.mode && (
              <span className="ml-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Current View Description */}
      <div className="mt-2 px-2">
        <p className="text-xs text-gray-500">
          {views.find(v => v.mode === viewMode)?.description}
        </p>
      </div>
    </div>
  );
};

export default ViewSwitcher;
