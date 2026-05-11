import type { StoredAuth, UserRole } from '../types/auth';

const TOKEN_KEY = 'auth_token';
const ROLE_KEY = 'auth_role';
const USERNAME_KEY = 'auth_username';

export function saveAuth(token: string, role: UserRole, username: string): void {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(ROLE_KEY, role);
  localStorage.setItem(USERNAME_KEY, username);
}

export function clearAuth(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(ROLE_KEY);
  localStorage.removeItem(USERNAME_KEY);
}

export function getAuth(): StoredAuth {
  return {
    token: localStorage.getItem(TOKEN_KEY) ?? '',
    role: (localStorage.getItem(ROLE_KEY) as UserRole | null) ?? null,
    username: localStorage.getItem(USERNAME_KEY),
  };
}
