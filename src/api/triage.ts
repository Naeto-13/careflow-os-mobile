import apiClient from './client';
import { ApiResponse, TriageResult } from '../types';

interface AnalyzeSymptomsRequest {
  symptoms: string;
  age?: number;
  gender?: string;
}

export const triageApi = {
  analyze: (data: AnalyzeSymptomsRequest) =>
    apiClient.post<ApiResponse<TriageResult>>('/triage/analyze', data),
};
