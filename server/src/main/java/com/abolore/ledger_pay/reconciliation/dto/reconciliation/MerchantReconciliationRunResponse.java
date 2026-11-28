package com.abolore.ledger_pay.reconciliation.dto.reconciliation;

import java.time.Instant;
import java.util.UUID;

import com.abolore.ledger_pay.merchants.entity.Merchant;
import com.abolore.ledger_pay.reconciliation.entity.ReconciliationRunStatus;
import com.abolore.ledger_pay.reconciliation.entity.ReconciliationTriggerType;

public record MerchantReconciliationRunResponse(
        Merchant merchant,
        UUID id,
        String provider,
        Instant periodStart,
        Instant periodEnd,
        ReconciliationRunStatus status,
        ReconciliationTriggerType triggerType,
        String initiatedBy,
        int totalProviderTransactions,
        int totalInternalPayments,
        int matchedCount,
        int discrepancyCount,
        int journalsChecked,
        int validJournals,
        int invalidJournals,
        Instant startedAt,
        Instant completedAt,
        Instant createdAt,
        String failureReason) {
}
