package com.abolore.ledger_pay.payment.rest;

import java.util.UUID;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;

import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.abolore.ledger_pay.payment.dto.PaymentResponse;
import com.abolore.ledger_pay.payment.entity.Payment;
import com.abolore.ledger_pay.payment.service.PaymentService;

@RestController
@RequestMapping("/api/v1/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<PaymentResponse> getPaymentById(@PathVariable UUID id) {

        Payment payment = paymentService.getPaymentById(id);

        return ResponseEntity.ok(PaymentResponse.from(payment));
    }

    @GetMapping("/reference/{reference}")
    public ResponseEntity<PaymentResponse> getPaymentByReference(
            @PathVariable String reference) {

        Payment payment = paymentService.getPaymentByReference(reference);

        return ResponseEntity.ok(PaymentResponse.from(payment));
    }

    @GetMapping
    public ResponseEntity<Page<PaymentResponse>> getPaymentHistory(
            @PageableDefault(size = 20, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {

        Page<PaymentResponse> history = paymentService.getAllPaymentForMerchant(pageable);

        return ResponseEntity.ok(history);
    }

    @PostMapping("/{id}/succeed")
    public ResponseEntity<PaymentResponse> markPaymentSucceeded(@PathVariable UUID id) {

        Payment payment = paymentService.markPaymentSucceeded(id);

        return ResponseEntity.ok(PaymentResponse.from(payment));
    }

}
