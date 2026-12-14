package com.abolore.ledger_pay.payment.dashboard;

import java.time.LocalDate;

public interface PaymentTrendProjection {

    LocalDate getDate();

    Long getTotalPayments();

    Long getSuccessfulPayments();

    Long getPendingPayments();

    Long getFailedPayments();
}