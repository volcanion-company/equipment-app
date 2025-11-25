// TypeScript definitions
export interface User {
  id: string;
  email: string;
  fullName: string;
  role: 'Admin' | 'Manager' | 'Staff';
  avatar?: string;
}

export interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  userInfo: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  fullName: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}
