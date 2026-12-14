package com.abolore.ledger_pay.payment.rest;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.abolore.ledger_pay.merchants.dto.MerchantPrincipal;
import com.abolore.ledger_pay.payment.dashboard.DashboardPeriod;
import com.abolore.ledger_pay.payment.dashboard.PaymentTrendResponse;
import com.abolore.ledger_pay.payment.dto.PaymentDashboardSummaryResponse;
import com.abolore.ledger_pay.payment.dto.RecentPaymentResponse;
import com.abolore.ledger_pay.payment.service.MerchantPaymentDashboardService;

@RestController
@RequestMapping("/api/v1/merchants/me")

public class MerchantDashboardController {

    private final MerchantPaymentDashboardService dashboardService;

    public MerchantDashboardController(MerchantPaymentDashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<PaymentDashboardSummaryResponse> getDashboard(Authentication authentication) {

        MerchantPrincipal principal = (MerchantPrincipal) authentication.getPrincipal();

        return ResponseEntity.ok(
                dashboardService.getDashboardSummary(principal.merchantId()));
    }

    @GetMapping("/payments/recent")
    public ResponseEntity<List<RecentPaymentResponse>> getRecentPayments(Authentication authentication) {

        MerchantPrincipal principal = (MerchantPrincipal) authentication.getPrincipal();

        return ResponseEntity.ok(
                dashboardService.getRecentPayments(principal.merchantId()));
    }

    @GetMapping("/payment-trends")
    public ResponseEntity<List<PaymentTrendResponse>> getPaymentTrends(
            @RequestParam(defaultValue = "LAST_7_DAYS") DashboardPeriod period, Authentication authentication) {

        MerchantPrincipal principal = (MerchantPrincipal) authentication.getPrincipal();

        return ResponseEntity.ok(
                dashboardService.getPaymentTrends(principal.merchantId(), period));
    }
}