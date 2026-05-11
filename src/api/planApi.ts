import axiosClient from './axiosClient';
import type { PlanRequest, PlanResponse } from '../types/plan';

export async function getPlans(page: number, size: number): Promise<PlanResponse[]> {
  const response = await axiosClient.get<PlanResponse[]>('/api/plans', { params: { page, size } });
  return response.data;
}

export async function getPlanById(id: string): Promise<PlanResponse> {
  const response = await axiosClient.get<PlanResponse>(`/api/plans/${id}`);
  return response.data;
}

export async function createPlan(payload: PlanRequest): Promise<PlanResponse> {
  const response = await axiosClient.post<PlanResponse>('/api/plans', payload);
  return response.data;
}

export async function updatePlan(id: string, payload: PlanRequest): Promise<PlanResponse> {
  const response = await axiosClient.put<PlanResponse>(`/api/plans/${id}`, payload);
  return response.data;
}
