package com.abolore.ledger_pay.payment.dashboard;

import java.time.LocalDate;

public record PaymentTrendResponse(
                LocalDate date,
                long totalPayments,
                long successfulPayments,
                long pendingPayments,
                long failedPayments) {

}
