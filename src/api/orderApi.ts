import axiosClient from './axiosClient';
import type { OperationCreateRequest, OperationResponse, OrderResponse } from '../types/order';

export async function getOrders(): Promise<OrderResponse[]> {
  const response = await axiosClient.get<OrderResponse[]>('/api/orders');
  return response.data;
}

export async function getOrderById(orderId: string): Promise<OrderResponse> {
  const response = await axiosClient.get<OrderResponse>(`/api/orders/${orderId}`);
  return response.data;
}

export async function startOrder(planId: number): Promise<OrderResponse> {
  const response = await axiosClient.post<OrderResponse>(`/api/orders/${planId}/start`);
  return response.data;
}

export async function releaseOrder(orderId: number): Promise<OrderResponse> {
  const response = await axiosClient.post<OrderResponse>(`/api/orders/${orderId}/release`);
  return response.data;
}

export async function addOperation(orderId: number, payload: OperationCreateRequest): Promise<OperationResponse> {
  const response = await axiosClient.post<OperationResponse>(`/api/orders/${orderId}/operations`, payload);
  return response.data;
}
