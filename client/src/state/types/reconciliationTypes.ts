
export type ReconciliationRunStatus =
  | "PENDING"
  | "RUNNING"
  | "COMPLETED"
  | "FAILED";

export type ReconciliationTriggerType =
  | "MANUAL"
  | "SCHEDULED";

export interface MerchantReconciliationRunResponse {
  merchantId: string;
  merchantName: string;
  id: string;
  provider: string;
  periodStart: string;
  periodEnd: string;
  status: ReconciliationRunStatus;
  triggerType: ReconciliationTriggerType;
  initiatedBy: string;
  totalProviderTransactions: number;
  totalInternalPayments: number;
  matchedCount: number;
  discrepancyCount: number;
  journalsChecked: number;
  validJournals: number;
  invalidJournals: number;
  startedAt: string | null;
  completedAt: string | null;
  createdAt: string;
  failureReason: string | null;
}

export interface ReconciliationRequest {
  periodStart: string;
  periodEnd: string;
}

export type ReconciliationRecordType = "PAYSTACK_TRANSACTION" |"INTERNAL_PAYMENT" | "JOURNAL";


export interface PaymentMatchingResult {
  reconciliationRecordType: ReconciliationRecordType;
  reference: string;
  internalPaymentId: string | null;
  matched: boolean;
  discrepancies: string[];
}

export interface PaymentMatchingSummary {
  totalPaystackTransactions: number;
  totalInternalPayments: number;
  matchedCount: number;
  discrepantCount: number;
  unmatchedPaystackCount: number;
  unmatchedInternalCount: number;
  results: PaymentMatchingResult[];
}

export interface JournalReconciliationResult {
  paymentId: string;
  valid: boolean;
  journalEntryCount: number;
  discrepancies: string[];
}

export interface TransactionReconciliationResult {
  paymentMatchingSummary: PaymentMatchingSummary;
  journalCheckedCount: number;
  validJournalCount: number;
  invalidJournalCount: number;
  journalResults: JournalReconciliationResult[];
}

export interface ReconciliationResultResponse {
  id: string;
  recordType: "PAYSTACK_TRANSACTION" | "INTERNAL_PAYMENT";
  reference: string;
  internalPaymentId: string | null;
  matched: boolean;
  discrepancies: string[];
  createdAt: string;
}