import type { Assessment, AssessmentListItem, AnalyticsData } from '../types/index';
import { API_BASE_URL } from '../utils/constants';

interface FetchAssessmentsParams {
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
  clientName?: string;
  consultantName?: string;
  recommendation?: string;
}

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorText = await response.text();
    let errorMessage: string;

    try {
      const errorJson = JSON.parse(errorText);
      errorMessage = errorJson.error || errorJson.message || `HTTP ${response.status}: ${response.statusText}`;
    } catch {
      errorMessage = errorText || `HTTP ${response.status}: ${response.statusText}`;
    }

    throw new ApiError(response.status, errorMessage);
  }

  const text = await response.text();
  if (!text) {
    return {} as T;
  }

  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error('Failed to parse response as JSON');
  }
}

export async function fetchAssessments(params?: FetchAssessmentsParams): Promise<AssessmentListItem[]> {
  const queryParams = new URLSearchParams();

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        queryParams.append(key, String(value));
      }
    });
  }

  const url = `${API_BASE_URL}/assessments${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const result = await handleResponse<{ success: boolean; data: { assessments: AssessmentListItem[] } }>(response);
    return result.data.assessments;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new Error(`Failed to fetch assessments: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function fetchAssessmentById(id: number): Promise<Assessment> {
  const url = `${API_BASE_URL}/assessments/${id}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    return handleResponse<Assessment>(response);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new Error(`Failed to fetch assessment: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function createAssessment(data: Omit<Assessment, 'id' | 'createdAt' | 'updatedAt'>): Promise<Assessment> {
  const url = `${API_BASE_URL}/assessments`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    return handleResponse<Assessment>(response);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new Error(`Failed to create assessment: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function updateAssessment(id: number, data: Partial<Assessment>): Promise<Assessment> {
  const url = `${API_BASE_URL}/assessments/${id}`;

  try {
    const response = await fetch(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    return handleResponse<Assessment>(response);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new Error(`Failed to update assessment: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function deleteAssessment(id: number): Promise<void> {
  const url = `${API_BASE_URL}/assessments/${id}`;

  try {
    const response = await fetch(url, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    await handleResponse<void>(response);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new Error(`Failed to delete assessment: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function fetchAnalytics(): Promise<AnalyticsData> {
  const url = `${API_BASE_URL}/analytics`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    return handleResponse<AnalyticsData>(response);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new Error(`Failed to fetch analytics: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function fetchSamples(): Promise<Assessment[]> {
  const url = `${API_BASE_URL}/samples`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const result = await handleResponse<{ success: boolean; data: { samples: Assessment[]; count: number } }>(response);
    return result.data.samples;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new Error(`Failed to fetch samples: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
