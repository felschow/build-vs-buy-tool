import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Edit2, Trash2, ArrowLeft, Download, FileText } from 'lucide-react';
import type { Assessment } from '../types/index';
import { fetchAssessmentById, deleteAssessment } from '../services/api';
import { exportToPDF, exportToJSON } from '../services/exportService';

const AssessmentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const loadAssessment = async () => {
      if (!id) {
        setError('No assessment ID provided');
        setLoading(false);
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
  }, [id]);

  const handleEdit = () => {
    if (assessment?.id) {
      navigate(`/assessment/${assessment.id}/edit`);
    }
  };

  const handleDelete = async () => {
    if (!assessment?.id) return;

    if (!window.confirm('Are you sure you want to delete this assessment? This action cannot be undone.')) {
      return;
    }

    try {
      setDeleting(true);
      await deleteAssessment(assessment.id);
      navigate('/assessments');
    } catch (err) {
      console.error('Error deleting assessment:', err);
      alert('Failed to delete assessment. Please try again.');
    } finally {
      setDeleting(false);
    }
  };

  const handleExportPDF = async () => {
    if (!assessment) return;
    try {
      await exportToPDF(assessment, {
        includeCharts: true,
        includeNotes: true,
        includeNextSteps: true,
      });
    } catch (err) {
      console.error('Error exporting to PDF:', err);
      alert('Failed to export PDF. Please try again.');
    }
  };

  const handleExportJSON = () => {
    if (!assessment) return;
    try {
      exportToJSON(assessment);
    } catch (err) {
      console.error('Error exporting to JSON:', err);
      alert('Failed to export JSON. Please try again.');
    }
  };

  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation) {
      case 'Build':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Buy':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Hybrid':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Loading state
  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <div className="h-10 bg-gray-200 rounded w-1/2 mb-4"></div>
            <div className="h-6 bg-gray-200 rounded w-3/4"></div>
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

  // Error state
  if (error || !assessment) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate('/assessments')}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Assessments
        </button>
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
          <p className="text-red-800">{error || 'Assessment not found'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <button
        onClick={() => navigate('/assessments')}
        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Assessments
      </button>

      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{assessment.clientName}</h1>
            <p className="text-gray-600">
              Assessment by <span className="font-medium">{assessment.consultantName}</span>
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Created: {formatDate(assessment.createdAt)}
            </p>
            {assessment.updatedAt && assessment.updatedAt !== assessment.createdAt && (
              <p className="text-sm text-gray-500">
                Last updated: {formatDate(assessment.updatedAt)}
              </p>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleEdit}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <Edit2 className="w-4 h-4" />
              Edit
            </button>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Trash2 className="w-4 h-4" />
              {deleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>

        {/* Recommendation Badge */}
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex items-center px-4 py-2 rounded-full text-lg font-semibold border ${getRecommendationColor(
              assessment.recommendation
            )}`}
          >
            Recommendation: {assessment.recommendation}
          </span>
          <span className="text-xl font-bold text-gray-900">
            Score: {assessment.weightedScore.toFixed(2)} / 5.0
          </span>
        </div>
      </div>

      {/* Export Buttons */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">Export:</span>
          <button
            onClick={handleExportPDF}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
          >
            <Download className="w-4 h-4" />
            PDF
          </button>
          <button
            onClick={handleExportJSON}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-sm bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
          >
            <FileText className="w-4 h-4" />
            JSON
          </button>
        </div>
      </div>

      {/* Executive Summary */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Executive Summary</h2>

        {/* Scores */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Dimension Scores</h3>
          <div className="space-y-3">
            {Object.entries(assessment.scores).map(([key, value]) => (
              <div key={key}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                  <span className="text-sm font-semibold text-gray-900">{value} / 5</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{ width: `${(value / 5) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Rationale */}
        {assessment.aiRationale && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">AI Analysis</h3>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-gray-800 whitespace-pre-line">{assessment.aiRationale}</p>
            </div>
          </div>
        )}

        {/* Next Steps */}
        {assessment.aiNextSteps && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Recommended Next Steps</h3>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-gray-800 whitespace-pre-line">{assessment.aiNextSteps}</p>
            </div>
          </div>
        )}
      </div>

      {/* Notes */}
      {Object.values(assessment.notes).some((note) => note) && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Assessment Notes</h2>
          <div className="space-y-4">
            {Object.entries(assessment.notes).map(
              ([key, value]) =>
                value && (
                  <div key={key} className="border-l-4 border-blue-500 pl-4">
                    <h3 className="font-semibold text-gray-900 mb-1 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </h3>
                    <p className="text-gray-700">{value}</p>
                  </div>
                )
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AssessmentDetail;
