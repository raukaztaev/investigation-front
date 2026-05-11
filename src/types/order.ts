export interface OrderResponse {
  id: number;
  planId: number;
  status: string;
  startedBy: string;
  startedAt: string;
  releasedBy: string | null;
  releasedAt: string | null;
}

export interface OperationCreateRequest {
  operationName: string;
  completedQuantity: number;
}

export interface OperationResponse {
  id: number;
  orderId: number;
  operationName: string;
  completedQuantity: number;
  performedBy: string;
  performedAt: string;
}
