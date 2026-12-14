package com.abolore.ledger_pay.payment.dto;

import java.util.List;

public record PaymentDashboardSummaryResponse(
                long totalPayments,
                long successfulPayments,
                long pendingPayments,
                long failedPayments,
                double successRate,
                List<PaymentVolumeResponse> paymentVolumes) {
}