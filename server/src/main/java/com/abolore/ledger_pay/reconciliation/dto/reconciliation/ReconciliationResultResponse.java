package com.abolore.ledger_pay.reconciliation.dto.reconciliation;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

import com.abolore.ledger_pay.reconciliation.entity.ReconciliationRecordType;
import com.abolore.ledger_pay.reconciliation.entity.ReconciliationResult;

public record ReconciliationResultResponse(
        UUID id,
        ReconciliationRecordType recordType,
        String reference,
        UUID internalPaymentId,
        boolean matched,
        List<String> discrepancies,
        Instant created_at) {

    public static ReconciliationResultResponse from(ReconciliationResult result) {
        return new ReconciliationResultResponse(
                result.getId(),
                result.getRecordType(),
                result.getReference(),
                result.getInternalPaymentId(),
                result.isMatched(),
                result.getDiscrepancies(),
                result.getCreatedAt());
    }
}