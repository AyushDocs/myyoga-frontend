export interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'teacher' | 'admin';
  createdAt: string;
}

export interface Teacher {
  id: string;
  name: string;
  avatarUrl?: string;
  specialties: string[];
  languages: string[];
  timezone: string;
  rating: number;
  bio: string;
}

export interface SessionSlot {
  id: string;
  teacherId: string;
  startTime: string;
  endTime: string;
  timezone: string;
  available: boolean;
}

export interface Booking {
  id: string;
  teacherId: string;
  slotId: string;
  userId: string;
  status: 'confirmed' | 'cancelled' | 'rescheduled';
  createdAt: string;
}

export interface BookingRequest {
  teacherId: string;
  slotId: string;
  userId: string;
}

export interface BookingResponse {
  bookingId: string;
  status: string;
}

export interface ApiError {
  code: string;
  message: string;
  traceId: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface HealthResponse {
  status: 'ok' | 'error' | 'healthy';
  version?: string;
  timestamp?: string;
}

export interface AuthHeaders {
  authorization: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface TeacherSuggestion {
  id: string;
  teacherId: string;
  reason: string;
  score: number;
}

export interface AssistantSuggestion {
  type: string;
  message: string;
  bookingId?: string;
  suggestedSlotId?: string;
  reason: string;
}

export interface MatchPreference {
  specialty?: string;
  language?: string;
  timezone?: string;
}

export interface MatchingResult {
  teacherId: string;
  score: number;
  reasons: string[];
}

export interface MetricData {
  totalTeachers: number;
  totalAvailableSlots: number;
  totalBookings: number;
  bookingsByStatus: {
    confirmed: number;
    cancelled: number;
    pending: number;
  };
  averageRating: number;
  database: {
    openConnections: number;
    idleConnections: number;
  };
}