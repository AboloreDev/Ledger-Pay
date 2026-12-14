
export type JournalSide = "DEBIT" | "CREDIT";

export interface JournalLineResponse {
  id: string;
  ledgerAccountId: string;
  accountCode: string;
  side: JournalSide;
  amount: number;
  currency: string;
}

export interface JournalEntryResponse {
  id: string;
  reference: string;
  sourceType: string;
  sourceId: string;
  createdAt: string;
  lines: JournalLineResponse[];
}

export interface JournalPageResponse {
  content: JournalEntryResponse[];
  empty: boolean;
  first: boolean;
  last: boolean;
  number: number;
  numberOfElements: number;
  size: number;
  totalElements: number;
  totalPages: number;
}
