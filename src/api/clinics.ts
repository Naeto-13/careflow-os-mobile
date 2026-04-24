import apiClient from './client';
import { ApiResponse, Clinic } from '../types';

interface ClinicFilters {
  city?: string;
  state?: string;
  specialty?: string;
  latitude?: number;
  longitude?: number;
  radiusKm?: number;
  page?: number;
  limit?: number;
}

export const clinicsApi = {
  getAll: (filters?: ClinicFilters) =>
    apiClient.get<ApiResponse<{ clinics: Clinic[] }>>('/clinics', { params: filters }),

  getById: (id: string) =>
    apiClient.get<ApiResponse<Clinic>>(`/clinics/${id}`),
};
