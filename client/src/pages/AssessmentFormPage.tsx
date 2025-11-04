import React, { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import AssessmentForm from '../components/assessment/AssessmentForm';
import { fetchAssessmentById } from '../services/api';
import type { Assessment } from '../types/index';

interface LocationState {
  template?: {
    scores: Assessment['scores'];
    notes: Assessment['notes'];
    weights: Assessment['weights'];
  };
}

const AssessmentFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isEditMode = id && id !== 'new';
  const locationState = location.state as LocationState;

  useEffect(() => {
    const loadAssessment = async () => {
      if (!isEditMode) {
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const data = await fetchAssessmentById(parseInt(id));
        setAssessment(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load assessment');
        console.error('Error loading assessment:', err);
      } finally {
        setLoading(false);
      }
    };

    loadAssessment();
  }, [id, isEditMode]);

  // Loading state for edit mode
  if (loading && isEditMode) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="space-y-4">
              <div className="h-6 bg-gray-200 rounded"></div>
              <div className="h-6 bg-gray-200 rounded"></div>
              <div className="h-6 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error state for edit mode
  if (error && isEditMode) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
            <h3 className="text-lg font-semibold text-red-900">Error Loading Assessment</h3>
          </div>
          <p className="text-red-800">{error}</p>
        </div>
      </div>
    );
  }

  // Determine initial data based on mode
  let initialData;
  if (isEditMode && assessment) {
    // Edit mode: use existing assessment data
    initialData = {
      id: assessment.id,
      clientName: assessment.clientName,
      consultantName: assessment.consultantName,
      scores: assessment.scores,
      notes: assessment.notes,
      weights: assessment.weights,
    };
  } else if (locationState?.template) {
    // Template mode: use template data from location state
    initialData = {
      scores: locationState.template.scores,
      notes: locationState.template.notes,
      weights: locationState.template.weights,
    };
  } else {
    // New mode: no initial data
    initialData = undefined;
  }

  return (
    <div>
      <AssessmentForm initialData={initialData} />
    </div>
  );
};

export default AssessmentFormPage;
