import apiClient from './client';
import { ApiResponse, AuthTokens, User } from '../types';

export const authApi = {
  requestOtp: (phone: string) =>
    apiClient.post<ApiResponse<{ message: string }>>('/auth/request-otp', { phone }),

  verifyOtp: (phone: string, otp: string) =>
    apiClient.post<ApiResponse<AuthTokens & { user: User }>>('/auth/verify-otp', { phone, otp }),

  getProfile: () =>
    apiClient.get<ApiResponse<User>>('/auth/profile'),

  logout: () =>
    apiClient.post<ApiResponse<{ message: string }>>('/auth/logout'),
};
