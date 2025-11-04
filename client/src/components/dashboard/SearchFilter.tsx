import React, { useState, useEffect, useCallback } from 'react';
import { Search, X, Filter, ArrowUpDown } from 'lucide-react';
import type { Recommendation } from '../../types/index';

export interface FilterOptions {
  searchQuery: string;
  recommendation: Recommendation | 'All';
  consultant: string;
  sortBy: 'date' | 'score' | 'name';
  sortOrder: 'asc' | 'desc';
}

interface SearchFilterProps {
  onSearch: (query: string) => void;
  onFilterChange: (filters: FilterOptions) => void;
  filters: FilterOptions;
  consultants?: string[];
}

const SearchFilter: React.FC<SearchFilterProps> = ({
  onSearch,
  onFilterChange,
  filters,
  consultants = [],
}) => {
  const [localSearchQuery, setLocalSearchQuery] = useState(filters.searchQuery);
  const [showFilters, setShowFilters] = useState(false);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearchQuery !== filters.searchQuery) {
        onSearch(localSearchQuery);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [localSearchQuery, filters.searchQuery, onSearch]);

  const handleFilterChange = useCallback(
    (key: keyof FilterOptions, value: string) => {
      onFilterChange({
        ...filters,
        [key]: value,
      });
    },
    [filters, onFilterChange]
  );

  const handleClearFilters = () => {
    setLocalSearchQuery('');
    onFilterChange({
      searchQuery: '',
      recommendation: 'All',
      consultant: '',
      sortBy: 'date',
      sortOrder: 'desc',
    });
  };

  const hasActiveFilters =
    filters.searchQuery ||
    filters.recommendation !== 'All' ||
    filters.consultant ||
    filters.sortBy !== 'date' ||
    filters.sortOrder !== 'desc';

  const toggleSortOrder = () => {
    handleFilterChange('sortOrder', filters.sortOrder === 'asc' ? 'desc' : 'asc');
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 space-y-4">
      {/* Search Bar */}
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={localSearchQuery}
            onChange={(e) => setLocalSearchQuery(e.target.value)}
            placeholder="Search by client or consultant name..."
            className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          />
          {localSearchQuery && (
            <button
              onClick={() => setLocalSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
            >
              <X className="h-5 w-5 text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-2 px-4 py-2 border rounded-lg transition-colors ${
            showFilters || hasActiveFilters
              ? 'bg-blue-50 border-blue-300 text-blue-700'
              : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
          }`}
        >
          <Filter className="h-5 w-5" />
          <span className="hidden sm:inline">Filters</span>
          {hasActiveFilters && (
            <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-semibold text-white bg-blue-600 rounded-full">
              !
            </span>
          )}
        </button>
      </div>

      {/* Filter Controls */}
      {showFilters && (
        <div className="pt-4 border-t border-gray-200 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Recommendation Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Recommendation
              </label>
              <select
                value={filters.recommendation}
                onChange={(e) =>
                  handleFilterChange('recommendation', e.target.value as Recommendation | 'All')
                }
                className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                <option value="All">All</option>
                <option value="Build">Build</option>
                <option value="Buy">Buy</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>

            {/* Consultant Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Consultant
              </label>
              <select
                value={filters.consultant}
                onChange={(e) => handleFilterChange('consultant', e.target.value)}
                className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                <option value="">All Consultants</option>
                {consultants.map((consultant) => (
                  <option key={consultant} value={consultant}>
                    {consultant}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Sort By
              </label>
              <select
                value={filters.sortBy}
                onChange={(e) =>
                  handleFilterChange('sortBy', e.target.value as 'date' | 'score' | 'name')
                }
                className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                <option value="date">Date</option>
                <option value="score">Score</option>
                <option value="name">Client Name</option>
              </select>
            </div>

            {/* Sort Order */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Sort Order
              </label>
              <button
                onClick={toggleSortOrder}
                className="flex items-center justify-between w-full px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                <span className="text-gray-900">
                  {filters.sortOrder === 'asc' ? 'Ascending' : 'Descending'}
                </span>
                <ArrowUpDown className="h-5 w-5 text-gray-400" />
              </button>
            </div>
          </div>

          {/* Clear Filters Button */}
          {hasActiveFilters && (
            <div className="flex justify-end">
              <button
                onClick={handleClearFilters}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <X className="h-4 w-4" />
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      )}

      {/* Active Filters Summary */}
      {hasActiveFilters && !showFilters && (
        <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-200">
          {filters.searchQuery && (
            <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-gray-700 bg-gray-100 rounded">
              Search: "{filters.searchQuery}"
              <button
                onClick={() => {
                  setLocalSearchQuery('');
                  handleFilterChange('searchQuery', '');
                }}
                className="hover:text-gray-900"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          {filters.recommendation !== 'All' && (
            <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-gray-700 bg-gray-100 rounded">
              {filters.recommendation}
              <button
                onClick={() => handleFilterChange('recommendation', 'All')}
                className="hover:text-gray-900"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          {filters.consultant && (
            <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-gray-700 bg-gray-100 rounded">
              {filters.consultant}
              <button
                onClick={() => handleFilterChange('consultant', '')}
                className="hover:text-gray-900"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchFilter;
