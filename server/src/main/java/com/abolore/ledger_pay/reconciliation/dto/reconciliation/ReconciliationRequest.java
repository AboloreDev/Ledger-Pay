package com.abolore.ledger_pay.reconciliation.dto.reconciliation;

import java.time.Instant;

public record ReconciliationRequest(Instant periodStart, Instant periodEnd) {
}