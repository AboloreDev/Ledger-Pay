export type DashboardPeriod =
  | "LAST_7_DAYS"
  | "LAST_30_DAYS"
  | "THIS_MONTH";

export type PaymentStatus = "PENDING" | "SUCCEEDED" | "FAILED";

export interface PaymentVolume {
  currency: string;
  totalVolume: number;
}

export interface DashboardSummary {
  totalPayments: number;
  successfulPayments: number;
  pendingPayments: number;
  failedPayments: number;
  successRate: number;
  paymentVolumes: PaymentVolume[];
}

export interface PaymentTrend {
  date: string;
  totalPayments: number;
  successfulPayments: number;
  pendingPayments: number;
  failedPayments: number;
}

export interface RecentPayment {
  id: string;
  reference: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  createdAt: string;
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

export interface ReconciliationRun {
  merchantId: string;
  merchantName: string;
  id: string;
  provider: string;
  periodStart: string;
  periodEnd: string;
  status: string;
  triggerType: string;
  initiatedBy: string;
  totalProviderTransactions: number;
  totalInternalPayments: number;
  matchedCount: number;
  discrepancyCount: number;
  journalsChecked: number;
  validJournals: number;
  invalidJournals: number;
  startedAt: string;
  completedAt: string | null;
  createdAt: string;
  failureReason: string | null;
}

export interface ReconciliationSummary {
  content: ReconciliationRun[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}