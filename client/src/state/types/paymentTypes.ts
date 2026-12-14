
export type PaymentStatus = "PENDING" | "SUCCEEDED" | "FAILED";

export interface CreatePaymentRequest {
  reference: string;
  amount: number;
  currency: "NGN";
  customerEmail: string;
}

export interface PaymentResponse {
  id: string;
  reference: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  createdAt: string;
  updatedAt: string;
  checkoutUrl: string | null;
}

export interface PaymentFilters {
  page: number;
  size: number;
  status?: PaymentStatus;
  reference?: string;
}

export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}
