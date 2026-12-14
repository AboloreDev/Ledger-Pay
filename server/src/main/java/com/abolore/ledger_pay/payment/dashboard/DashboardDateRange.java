package com.abolore.ledger_pay.payment.dashboard;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;

public record DashboardDateRange(LocalDate startDate, LocalDate endDateExclusive) {

    public Instant startInstant() {
        return startDate.atStartOfDay(ZoneOffset.UTC).toInstant();
    }

    public Instant endInstant() {
        return endDateExclusive.atStartOfDay(ZoneOffset.UTC).toInstant();
    }
}