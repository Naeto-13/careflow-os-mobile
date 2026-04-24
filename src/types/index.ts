export interface User {
  id: string;
  phone: string;
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  role: 'patient' | 'doctor' | 'admin';
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface TriageResult {
  urgencyLevel: 'emergency' | 'high' | 'moderate' | 'low' | 'self_care';
  urgencyScore: number;
  possibleConditions: string[];
  recommendation: string;
  suggestedSpecialty: string;
  disclaimer: string;
  analyzedAt: string;
}

export interface Clinic {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  latitude: string;
  longitude: string;
  phone: string;
  email: string | null;
  specialties: string[];
  operatingHours: Record<string, { open: string; close: string }>;
  rating: string;
  isActive: boolean;
}

export interface HealthRecord {
  id: string;
  patientId: string;
  recordType: string;
  title: string;
  description: string;
  metadata: Record<string, unknown> | null;
  doctorId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
