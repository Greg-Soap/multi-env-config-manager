import api from "./http.service";

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  user: {
    id: number;
    username: string;
    role: string;
  };
}

export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>("/api/auth/login", credentials);
  return response.data;
}

export async function register(credentials: LoginCredentials & { role?: string }): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>("/api/auth/register", credentials);
  return response.data;
}

