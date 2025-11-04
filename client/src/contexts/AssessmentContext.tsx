import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import type { Assessment, AssessmentListItem } from '../types/index';

interface AssessmentContextState {
  currentAssessment: Assessment | null;
  assessments: AssessmentListItem[];
  loading: boolean;
  error: string | null;
}

interface AssessmentContextActions {
  setCurrentAssessment: (assessment: Assessment | null) => void;
  loadAssessments: () => Promise<void>;
  createAssessment: (assessment: Omit<Assessment, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Assessment>;
  updateAssessment: (id: number, assessment: Partial<Assessment>) => Promise<Assessment>;
  deleteAssessment: (id: number) => Promise<void>;
}

type AssessmentContextType = AssessmentContextState & AssessmentContextActions;

const AssessmentContext = createContext<AssessmentContextType | undefined>(undefined);

interface AssessmentProviderProps {
  children: ReactNode;
}

export const AssessmentProvider: React.FC<AssessmentProviderProps> = ({ children }) => {
  const [currentAssessment, setCurrentAssessment] = useState<Assessment | null>(null);
  const [assessments, setAssessments] = useState<AssessmentListItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

  const loadAssessments = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/assessments`);

      if (!response.ok) {
        throw new Error(`Failed to load assessments: ${response.statusText}`);
      }

      const data = await response.json();
      setAssessments(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      console.error('Error loading assessments:', err);
    } finally {
      setLoading(false);
    }
  }, [API_BASE_URL]);

  const createAssessment = useCallback(async (
    assessment: Omit<Assessment, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<Assessment> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/assessments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(assessment),
      });

      if (!response.ok) {
        throw new Error(`Failed to create assessment: ${response.statusText}`);
      }

      const newAssessment = await response.json();
      setCurrentAssessment(newAssessment);

      // Reload assessments list
      await loadAssessments();

      return newAssessment;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      console.error('Error creating assessment:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [API_BASE_URL, loadAssessments]);

  const updateAssessment = useCallback(async (
    id: number,
    assessment: Partial<Assessment>
  ): Promise<Assessment> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/assessments/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(assessment),
      });

      if (!response.ok) {
        throw new Error(`Failed to update assessment: ${response.statusText}`);
      }

      const updatedAssessment = await response.json();

      // Update current assessment if it's the one being edited
      if (currentAssessment?.id === id) {
        setCurrentAssessment(updatedAssessment);
      }

      // Reload assessments list
      await loadAssessments();

      return updatedAssessment;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      console.error('Error updating assessment:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [API_BASE_URL, currentAssessment, loadAssessments]);

  const deleteAssessment = useCallback(async (id: number): Promise<void> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/assessments/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`Failed to delete assessment: ${response.statusText}`);
      }

      // Clear current assessment if it's the one being deleted
      if (currentAssessment?.id === id) {
        setCurrentAssessment(null);
      }

      // Reload assessments list
      await loadAssessments();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      console.error('Error deleting assessment:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [API_BASE_URL, currentAssessment, loadAssessments]);

  const value: AssessmentContextType = {
    currentAssessment,
    assessments,
    loading,
    error,
    setCurrentAssessment,
    loadAssessments,
    createAssessment,
    updateAssessment,
    deleteAssessment,
  };

  return (
    <AssessmentContext.Provider value={value}>
      {children}
    </AssessmentContext.Provider>
  );
};

export const useAssessment = (): AssessmentContextType => {
  const context = useContext(AssessmentContext);

  if (context === undefined) {
    throw new Error('useAssessment must be used within an AssessmentProvider');
  }

  return context;
};
