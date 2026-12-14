package com.abolore.ledger_pay.payment.dto;

import java.math.BigDecimal;

public record PaymentVolumeResponse(String currency, BigDecimal totalVolume) {
}