export type UserRole = 'PLANNER' | 'MASTER' | 'OPERATOR';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  tokenType: string;
  expiresInSeconds: number;
  username: string;
  role: UserRole;
}

export interface StoredAuth {
  token: string;
  role: UserRole | null;
  username: string | null;
}
