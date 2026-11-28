package com.abolore.ledger_pay.reconciliation.dto.payment;

import java.util.List;
import java.util.UUID;

import com.abolore.ledger_pay.reconciliation.entity.ReconciliationRecordType;

public record PaymentMatchingResult(ReconciliationRecordType reconciliationRecordType, String reference,
                UUID internalPaymentId, boolean matched, List<String> discrepancies) {
}
