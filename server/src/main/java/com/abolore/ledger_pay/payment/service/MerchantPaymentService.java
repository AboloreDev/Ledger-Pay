package com.abolore.ledger_pay.payment.service;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.Locale;
import java.util.UUID;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.abolore.ledger_pay.common.exceptions.DomainException;
import com.abolore.ledger_pay.common.exceptions.ErrorCode;
import com.abolore.ledger_pay.payment.dto.HistoryPageResponse;
import com.abolore.ledger_pay.payment.dto.PaymentHistoryResponse;
import com.abolore.ledger_pay.payment.entity.PaymentStatus;
import com.abolore.ledger_pay.payment.repository.PaymentRepository;

@Service
@Transactional(readOnly = true)
public class MerchantPaymentService {

    private final PaymentRepository paymentRepository;

    public MerchantPaymentService(PaymentRepository paymentRepository) {
        this.paymentRepository = paymentRepository;
    }

    public HistoryPageResponse<PaymentHistoryResponse> getPaymentHistory(UUID merchantId, PaymentStatus status,
            String currency, LocalDate startDate, LocalDate endDate, int page, int size) {

        validateDateRange(startDate, endDate);
        validatePagination(page, size);

        String normalizedCurrency = currency == null
                ? null
                : currency.trim().toUpperCase(Locale.ROOT);

        Instant startInstant = startDate == null
                ? null
                : startDate.atStartOfDay(ZoneOffset.UTC).toInstant();

        Instant endInstantExclusive = endDate == null
                ? null
                : endDate.plusDays(1)
                        .atStartOfDay(ZoneOffset.UTC)
                        .toInstant();

        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));

        Page<PaymentHistoryResponse> payments = paymentRepository.findMerchantPayments(
                merchantId,
                status,
                normalizedCurrency,
                startInstant,
                endInstantExclusive,
                pageable).map(
                        payment -> new PaymentHistoryResponse(
                                payment.getId(),
                                payment.getReference(),
                                payment.getAmount(),
                                payment.getCurrency(),
                                payment.getStatus(),
                                payment.getCreatedAt(),
                                payment.getExpiresAt(),
                                payment.getPaidAt(),
                                payment.isLatePayment()));

        return HistoryPageResponse.from(payments);
    }

    private void validateDateRange(LocalDate startDate, LocalDate endDate) {
        if (startDate != null && endDate != null && startDate.isAfter(endDate)) {
            throw DomainException.of(ErrorCode.INVALID_DATE_RANGE, "Start date cannot be after end date");
        }
    }

    private void validatePagination(int page, int size) {
        if (page < 0) {
            throw DomainException.of(ErrorCode.INVALID_PAGE_RANGE, "Page must not be negative");
        }

        if (size < 1 || size > 100) {
            throw DomainException.of(ErrorCode.INVALID_PAGE_RANGE, "Page size must be between 1 and 100");
        }
    }
}