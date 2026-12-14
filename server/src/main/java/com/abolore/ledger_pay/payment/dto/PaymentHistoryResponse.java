
package com.abolore.ledger_pay.payment.dto;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

import com.abolore.ledger_pay.payment.entity.PaymentStatus;

public record PaymentHistoryResponse(
        UUID id,
        String reference,
        BigDecimal amount,
        String currency,
        PaymentStatus status,
        Instant createdAt,
        Instant expiresAt,
        Instant paidAt,
        boolean latePayment) {
}