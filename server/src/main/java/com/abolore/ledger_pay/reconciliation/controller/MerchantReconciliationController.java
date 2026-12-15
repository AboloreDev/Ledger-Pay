package com.abolore.ledger_pay.reconciliation.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.abolore.ledger_pay.merchants.dto.MerchantPrincipal;
import com.abolore.ledger_pay.reconciliation.dto.reconciliation.MerchantReconciliationPageResponse;
import com.abolore.ledger_pay.reconciliation.dto.reconciliation.MerchantReconciliationRunResponse;
import com.abolore.ledger_pay.reconciliation.dto.reconciliation.ReconciliationRequest;
import com.abolore.ledger_pay.reconciliation.dto.reconciliation.ReconciliationResultResponse;
import com.abolore.ledger_pay.reconciliation.dto.reconciliation.TransactionReconciliationResult;
import com.abolore.ledger_pay.reconciliation.service.merchant.MerchantReconciliationHistoryService;
import com.abolore.ledger_pay.reconciliation.service.merchant.MerchantReconciliationService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/merchant/reconciliations")
public class MerchantReconciliationController {

        private final MerchantReconciliationService merchantReconciliationService;
        private final MerchantReconciliationHistoryService merchantReconciliationHistoryService;

        public MerchantReconciliationController(
                        MerchantReconciliationService merchantReconciliationService,
                        MerchantReconciliationHistoryService merchantReconciliationHistoryService) {
                this.merchantReconciliationService = merchantReconciliationService;
                this.merchantReconciliationHistoryService = merchantReconciliationHistoryService;
        }

        @PostMapping
        public ResponseEntity<TransactionReconciliationResult> reconcile(
                        @Valid @RequestBody ReconciliationRequest request,
                        Authentication authentication) {

                MerchantPrincipal principal = (MerchantPrincipal) authentication.getPrincipal();

                TransactionReconciliationResult response = merchantReconciliationService.reconcile(
                                principal.merchantId(),
                                request.periodStart(),
                                request.periodEnd(),
                                principal.name());

                return ResponseEntity.ok(response);
        }

        @GetMapping
        public ResponseEntity<MerchantReconciliationPageResponse<MerchantReconciliationRunResponse>> getHistory(
                        @PageableDefault(size = 20, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable,
                        Authentication authentication) {

                MerchantPrincipal principal = (MerchantPrincipal) authentication.getPrincipal();

                return ResponseEntity.ok(
                                merchantReconciliationHistoryService.getMerchantRunHistory(
                                                principal.merchantId(), pageable));
        }

        @GetMapping("/{runId}")
        public ResponseEntity<MerchantReconciliationRunResponse> getDetails(
                        @PathVariable UUID runId, Authentication authentication) {

                MerchantPrincipal principal = (MerchantPrincipal) authentication.getPrincipal();

                return ResponseEntity.ok(
                                merchantReconciliationHistoryService.getSingleReconciliationDetails(
                                                runId, principal.merchantId()));
        }

        @GetMapping("/{runId}/results")
        public ResponseEntity<List<ReconciliationResultResponse>> getResults(@PathVariable UUID runId,
                        Authentication authentication) {

                MerchantPrincipal principal = (MerchantPrincipal) authentication.getPrincipal();

                return ResponseEntity.ok(
                                merchantReconciliationService.getReconciliationResults(runId, principal.merchantId()));
        }
}
