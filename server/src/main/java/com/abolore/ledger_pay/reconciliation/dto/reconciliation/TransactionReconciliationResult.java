package com.abolore.ledger_pay.reconciliation.dto.reconciliation;

import java.util.List;

import com.abolore.ledger_pay.reconciliation.dto.journal.JournalReconcliationResult;
import com.abolore.ledger_pay.reconciliation.dto.payment.PaymentMatchingSummary;

public record TransactionReconciliationResult(
                PaymentMatchingSummary paymentMatchingSummary,
                int journalCheckedCount,
                int validJournalCount,
                int invalidJournalCount,
                List<JournalReconcliationResult> journalResults,
                boolean journalValidationPerformed,
                String journalValidationMessage) {
}