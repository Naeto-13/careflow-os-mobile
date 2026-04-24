import apiClient from './client';
import { ApiResponse, HealthRecord } from '../types';

interface CreateRecordRequest {
  recordType: string;
  title: string;
  description: string;
  metadata?: Record<string, unknown>;
}

export const healthRecordsApi = {
  create: (patientId: string, data: CreateRecordRequest) =>
    apiClient.post<ApiResponse<HealthRecord>>(`/health-records/patients/${patientId}`, data),

  getForPatient: (patientId: string) =>
    apiClient.get<ApiResponse<{ records: HealthRecord[] }>>(`/health-records/patients/${patientId}`),

  getById: (id: string) =>
    apiClient.get<ApiResponse<HealthRecord>>(`/health-records/${id}`),
};
