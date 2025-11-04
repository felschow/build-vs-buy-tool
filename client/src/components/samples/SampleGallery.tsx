import React, { useEffect, useState } from 'react';
import type { Assessment } from '../../types/index';
import { fetchSamples } from '../../services/api';
import TemplateCard from './TemplateCard';

const SampleGallery: React.FC = () => {
  const [samples, setSamples] = useState<Assessment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadSamples = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchSamples();
        setSamples(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load sample assessments');
        console.error('Error loading samples:', err);
      } finally {
        setLoading(false);
      }
    };

    loadSamples();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Sample Assessments</h1>
          <p className="text-gray-600">
            Explore pre-built assessment templates to get started quickly
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 animate-pulse"
            >
              <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
              <div className="h-8 bg-gray-200 rounded w-1/2 mb-4"></div>
              <div className="space-y-2 mb-4">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              </div>
              <div className="h-10 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Sample Assessments</h1>
          <p className="text-gray-600">
            Explore pre-built assessment templates to get started quickly
          </p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-2">
            <svg
              className="w-6 h-6 text-red-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="text-lg font-semibold text-red-900">Error Loading Samples</h3>
          </div>
          <p className="text-red-800">{error}</p>
        </div>
      </div>
    );
  }

  // Empty state
  if (samples.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Sample Assessments</h1>
          <p className="text-gray-600">
            Explore pre-built assessment templates to get started quickly
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12">
          <div className="flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <svg
                className="w-8 h-8 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-1">No Samples Available</h3>
            <p className="text-gray-500 text-center max-w-sm">
              Sample assessment templates will appear here once they are available.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Success state with samples
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Sample Assessments</h1>
        <p className="text-gray-600">
          Explore pre-built assessment templates to get started quickly. Use these as starting
          points for your own assessments.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {samples.map((sample) => (
          <TemplateCard key={sample.id} sample={sample} />
        ))}
      </div>

      {/* Info Banner */}
      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <svg
            className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <div>
            <h4 className="text-sm font-medium text-blue-900 mb-1">About Sample Templates</h4>
            <p className="text-sm text-blue-800">
              These templates represent common build vs. buy scenarios across different industries.
              When you use a template, all scores, notes, and weights will be pre-filled, but you
              can customize them to match your specific situation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SampleGallery;
