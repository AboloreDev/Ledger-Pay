package com.abolore.ledger_pay.payment.rest;

import java.time.LocalDate;
import java.util.UUID;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.abolore.ledger_pay.merchants.dto.MerchantPrincipal;
import com.abolore.ledger_pay.payment.dto.CreatePaymentRequest;
import com.abolore.ledger_pay.payment.dto.HistoryPageResponse;
import com.abolore.ledger_pay.payment.dto.PaymentCreationResult;
import com.abolore.ledger_pay.payment.dto.PaymentHistoryResponse;
import com.abolore.ledger_pay.payment.dto.PaymentResponse;
import com.abolore.ledger_pay.payment.entity.Payment;
import com.abolore.ledger_pay.payment.entity.PaymentStatus;
import com.abolore.ledger_pay.payment.service.MerchantPaymentService;
import com.abolore.ledger_pay.payment.service.PaymentService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/v1/merchant/payments")
public class MerchantPaymentController {

    private final PaymentService paymentService;
    private final MerchantPaymentService merchantPaymentService;

    public MerchantPaymentController(PaymentService paymentService, MerchantPaymentService merchantPaymentService) {
        this.paymentService = paymentService;
        this.merchantPaymentService = merchantPaymentService;
    }

    @PostMapping
    public ResponseEntity<PaymentResponse> createPayment(
            @Valid @RequestBody CreatePaymentRequest request, Authentication authentication) {

        MerchantPrincipal principal = (MerchantPrincipal) authentication.getPrincipal();

        PaymentCreationResult payment = paymentService.createPayment(
                principal.merchantId(),
                request.reference(),
                request.amount(),
                request.currency(),
                request.customerEmail());

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(PaymentResponse.from(
                        payment.payment(),
                        payment.checkoutUrl()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<PaymentResponse> getPaymentById(@PathVariable UUID id, Authentication authentication) {

        MerchantPrincipal principal = (MerchantPrincipal) authentication.getPrincipal();

        Payment payment = paymentService.getPaymentById(id, principal.merchantId());

        return ResponseEntity.ok(PaymentResponse.from(payment));
    }

    @GetMapping("/reference/{reference}")
    public ResponseEntity<PaymentResponse> getPaymentByReference(@PathVariable String reference,
            Authentication authentication) {

        MerchantPrincipal principal = (MerchantPrincipal) authentication.getPrincipal();

        Payment payment = paymentService.getPaymentByReference(reference, principal.merchantId());

        return ResponseEntity.ok(PaymentResponse.from(payment, payment.getCheckoutUrl()));
    }

    // @GetMapping
    // public ResponseEntity<Page<PaymentResponse>> getPaymentHistory(
    // @PageableDefault(size = 20, sort = "createdAt", direction =
    // Sort.Direction.DESC) Pageable pageable,
    // Authentication authentication) {

    // MerchantPrincipal principal = (MerchantPrincipal)
    // authentication.getPrincipal();

    // Page<PaymentResponse> history =
    // paymentService.getAllPaymentForMerchant(principal.merchantId(), pageable);

    // return ResponseEntity.ok(history);
    // }

    @GetMapping
    public ResponseEntity<HistoryPageResponse<PaymentHistoryResponse>> getPaymentHistory(
            Authentication authentication,
            @RequestParam(required = false) PaymentStatus status,

            @RequestParam(required = false) String currency,

            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,

            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,

            @RequestParam(defaultValue = "0") int page,

            @RequestParam(defaultValue = "20") int size) {

        MerchantPrincipal principal = (MerchantPrincipal) authentication.getPrincipal();

        return ResponseEntity.ok(
                merchantPaymentService.getPaymentHistory(
                        principal.merchantId(),
                        status,
                        currency,
                        startDate,
                        endDate,
                        page,
                        size));
    }
}
