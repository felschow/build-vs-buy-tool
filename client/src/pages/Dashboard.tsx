import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { AssessmentList, SearchFilter } from '../components/dashboard';
import type { FilterOptions } from '../components/dashboard';
import type { AssessmentListItem } from '../types/index';
import { fetchAssessments } from '../services/api';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [assessments, setAssessments] = useState<AssessmentListItem[]>([]);
  const [filteredAssessments, setFilteredAssessments] = useState<AssessmentListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterOptions>({
    searchQuery: '',
    recommendation: 'All',
    consultant: '',
    sortBy: 'date',
    sortOrder: 'desc',
  });

  // Load assessments from API
  useEffect(() => {
    const loadAssessments = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchAssessments();
        setAssessments(data);
        setFilteredAssessments(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load assessments');
        console.error('Error loading assessments:', err);
      } finally {
        setLoading(false);
      }
    };

    loadAssessments();
  }, []);

  // Apply filters and search
  useEffect(() => {
    let result = [...assessments];

    // Apply search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(
        (assessment) =>
          assessment.clientName.toLowerCase().includes(query) ||
          assessment.consultantName.toLowerCase().includes(query)
      );
    }

    // Apply recommendation filter
    if (filters.recommendation !== 'All') {
      result = result.filter((assessment) => assessment.recommendation === filters.recommendation);
    }

    // Apply consultant filter
    if (filters.consultant) {
      result = result.filter((assessment) => assessment.consultantName === filters.consultant);
    }

    // Apply sorting
    result.sort((a, b) => {
      let comparison = 0;

      switch (filters.sortBy) {
        case 'date':
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          break;
        case 'score':
          comparison = a.weightedScore - b.weightedScore;
          break;
        case 'name':
          comparison = a.clientName.localeCompare(b.clientName);
          break;
      }

      return filters.sortOrder === 'asc' ? comparison : -comparison;
    });

    setFilteredAssessments(result);
  }, [assessments, filters]);

  // Get unique consultants for filter dropdown
  const uniqueConsultants = Array.from(
    new Set(assessments.map((a) => a.consultantName))
  ).sort();

  // Handlers
  const handleSearch = useCallback((query: string) => {
    setFilters((prev) => ({ ...prev, searchQuery: query }));
  }, []);

  const handleFilterChange = useCallback((newFilters: FilterOptions) => {
    setFilters(newFilters);
  }, []);

  const handleView = useCallback(
    (id: number) => {
      navigate(`/assessment/${id}`);
    },
    [navigate]
  );

  const handleEdit = useCallback(
    (id: number) => {
      navigate(`/assessment/${id}/edit`);
    },
    [navigate]
  );

  const handleDelete = useCallback(
    async (id: number) => {
      if (!window.confirm('Are you sure you want to delete this assessment?')) {
        return;
      }

      try {
        const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'}/assessments/${id}`, {
          method: 'DELETE',
        });

        if (!response.ok) {
          throw new Error('Failed to delete assessment');
        }

        // Reload assessments
        const data = await fetchAssessments();
        setAssessments(data);
      } catch (err) {
        console.error('Error deleting assessment:', err);
        alert('Failed to delete assessment. Please try again.');
      }
    },
    []
  );

  const handleNewAssessment = () => {
    navigate('/assessment/new');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Assessments Dashboard</h1>
          <p className="text-gray-600">
            Manage and review your build vs. buy assessments
          </p>
        </div>
        <button
          onClick={handleNewAssessment}
          className="mt-4 sm:mt-0 inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          New Assessment
        </button>
      </div>

      {/* Error State */}
      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <svg
              className="w-6 h-6 text-red-600 flex-shrink-0"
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
            <div>
              <h3 className="text-sm font-medium text-red-900">Error Loading Assessments</h3>
              <p className="text-sm text-red-800 mt-1">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Stats Summary */}
      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Total Assessments</p>
            <p className="text-2xl font-bold text-gray-900">{assessments.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Build Recommendations</p>
            <p className="text-2xl font-bold text-green-600">
              {assessments.filter((a) => a.recommendation === 'Build').length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Buy Recommendations</p>
            <p className="text-2xl font-bold text-blue-600">
              {assessments.filter((a) => a.recommendation === 'Buy').length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Hybrid Recommendations</p>
            <p className="text-2xl font-bold text-purple-600">
              {assessments.filter((a) => a.recommendation === 'Hybrid').length}
            </p>
          </div>
        </div>
      )}

      {/* Search and Filters */}
      <div className="mb-6">
        <SearchFilter
          onSearch={handleSearch}
          onFilterChange={handleFilterChange}
          filters={filters}
          consultants={uniqueConsultants}
        />
      </div>

      {/* Assessment List */}
      <AssessmentList
        assessments={filteredAssessments}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
        loading={loading}
      />
    </div>
  );
};

export default Dashboard;
