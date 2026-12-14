package com.abolore.ledger_pay.payment.dashboard;

import java.time.LocalDate;

import org.springframework.stereotype.Component;

@Component
public class DashboardDateRangeFactory {

    public DashboardDateRange create(DashboardPeriod period, LocalDate today) {
        return switch (period) {
            case LAST_7_DAYS ->
                new DashboardDateRange(
                        today.minusDays(6),
                        today.plusDays(1));

            case LAST_30_DAYS ->
                new DashboardDateRange(
                        today.minusDays(29),
                        today.plusDays(1));

            case THIS_MONTH ->
                new DashboardDateRange(
                        today.withDayOfMonth(1),
                        today.plusDays(1));
        };
    }
}