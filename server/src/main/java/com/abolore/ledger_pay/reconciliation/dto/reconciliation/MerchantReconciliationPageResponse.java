package com.abolore.ledger_pay.reconciliation.dto.reconciliation;

import java.util.List;

import org.springframework.data.domain.Page;

public record MerchantReconciliationPageResponse<T>(
        List<T> content,
        int page,
        int size,
        long totalElements,
        int totalPages,
        boolean first,
        boolean last) {

    public static <T> MerchantReconciliationPageResponse<T> from(Page<T> result) {
        return new MerchantReconciliationPageResponse<T>(
                result.getContent(),
                result.getNumber(),
                result.getSize(),
                result.getTotalElements(),
                result.getTotalPages(),
                result.isFirst(),
                result.isLast());
    }
}
