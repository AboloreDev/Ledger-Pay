package com.abolore.ledger_pay.payment.entity;

import java.math.BigDecimal;

public interface PaymentVolumeProjection {

    String getCurrency();

    BigDecimal getTotalVolume();
}