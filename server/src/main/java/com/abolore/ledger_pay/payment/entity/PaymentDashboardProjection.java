package com.abolore.ledger_pay.payment.entity;

public interface PaymentDashboardProjection {

    Long getTotalPayments();

    Long getSuccessfulPayments();

    Long getPendingPayments();

    Long getFailedPayments();
}
