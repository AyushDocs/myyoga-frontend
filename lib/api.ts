import {
  Teacher,
  SessionSlot,
  Booking,
  BookingRequest,
  BookingResponse,
  ApiError,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  HealthResponse,
  AssistantSuggestion,
  TeacherSuggestion,
  MatchPreference,
  MatchingResult,
  MetricData,
} from './contracts';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

class ApiClient {
  private getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('auth_token');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = this.getToken();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
      cache: options.cache || 'no-store',
    });

    if (!response.ok) {
      const error: ApiError = await response.json().catch(() => ({
        code: 'UNKNOWN',
        message: response.statusText,
        traceId: '',
      }));
      throw error;
    }

    return response.json();
  }

  async health(): Promise<HealthResponse> {
    return this.request<HealthResponse>('/health');
  }

  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const result = await this.request<LoginResponse>('/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
      cache: 'no-store',
    });
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_token', result.token);
      localStorage.setItem('user_id', result.user.id);
    }
    return result;
  }

  async register(data: RegisterRequest): Promise<LoginResponse> {
    const result = await this.request<LoginResponse>('/register', {
      method: 'POST',
      body: JSON.stringify(data),
      cache: 'no-store',
    });
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_token', result.token);
      localStorage.setItem('user_id', result.user.id);
    }
    return result;
  }

  async getTeachers(): Promise<{ data: Teacher[] }> {
    return this.request<{ data: Teacher[] }>('/teachers');
  }

  async getTeacher(id: string): Promise<Teacher> {
    return this.request<Teacher>(`/teachers/${id}`);
  }

  async getTeacherSlots(teacherId: string): Promise<SessionSlot[]> {
    return this.request<SessionSlot[]>(`/teachers/${teacherId}/slots`);
  }

  async createBooking(request: BookingRequest): Promise<BookingResponse> {
    return this.request<BookingResponse>('/bookings', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async getBooking(id: string): Promise<Booking> {
    return this.request<Booking>(`/bookings/${id}`);
  }

  async getBookings(): Promise<{ data: Booking[] }> {
    return this.request<{ data: Booking[] }>('/bookings');
  }

  async cancelBooking(id: string): Promise<{ success: boolean }> {
    return this.request<{ success: boolean }>(`/bookings/${id}`, {
      method: 'DELETE',
    });
  }

  async rescheduleBooking(
    id: string,
    newSlotId: string
  ): Promise<BookingResponse> {
    return this.request<BookingResponse>(`/bookings/${id}/reschedule`, {
      method: 'POST',
      body: JSON.stringify({ newSlotId }),
    });
  }

async getSuggestions(): Promise<{ data: AssistantSuggestion[] }> {
    return this.request<{ data: AssistantSuggestion[] }>('/agent/suggestions');
  }

  async getMatching(preferences: MatchPreference): Promise<MatchingResult[]> {
    return this.request<MatchingResult[]>('/matching/recommendations', {
      method: 'POST',
      body: JSON.stringify(preferences),
    });
  }

  async getMetrics(): Promise<MetricData> {
    return this.request<MetricData>('/metrics');
  }

  logout(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_id');
    }
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}

export const api = new ApiClient();
export default api;