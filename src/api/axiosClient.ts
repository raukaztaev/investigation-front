import axios, { AxiosError } from 'axios';
import { clearAuth, getAuth } from './authStorage';

export interface ApiErrorPayload {
  timestamp?: string;
  status?: number;
  error?: string;
  message?: string;
  path?: string;
}

export function readApiError(error: unknown): string {
  const axiosError = error as AxiosError<ApiErrorPayload>;
  const fallback = 'Request failed. Please try again.';
  return axiosError.response?.data?.message || fallback;
}

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use((config) => {
  const { token } = getAuth();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorPayload>) => {
    const status = error.response?.status;

    if (status === 401) {
      clearAuth();
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    if (status === 403) {
      return Promise.reject(new Error('Access denied'));
    }

    return Promise.reject(error);
  }
);

export default axiosClient;
