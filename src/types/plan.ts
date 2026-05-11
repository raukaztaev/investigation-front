export interface PlanRequest {
  productCode: string;
  productName: string;
  plannedQuantity: number;
  plannedDate: string;
}

export interface PlanResponse {
  id: number;
  productCode: string;
  productName: string;
  plannedQuantity: number;
  plannedDate: string;
  status: string;
  createdBy: string;
  updatedBy: string;
  createdAt: string;
  updatedAt: string;
}
