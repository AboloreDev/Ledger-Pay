package com.abolore.ledger_pay.reconciliation.dto.payment;

import java.util.List;

public record PaymentComparisonResult(String reference, boolean matched, List<String> discrepancies) {

}
