import axiosClient from './axiosClient';
import type { LoginRequest, LoginResponse } from '../types/auth';

export async function login(payload: LoginRequest): Promise<LoginResponse> {
  const response = await axiosClient.post<LoginResponse>('/api/auth/login', payload);
  return response.data;
}
