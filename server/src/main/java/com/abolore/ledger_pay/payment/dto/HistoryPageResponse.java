package com.abolore.ledger_pay.payment.dto;

import java.util.List;

import org.springframework.data.domain.Page;

public record HistoryPageResponse<T>(
        List<T> content,
        int page,
        int size,
        long totalElements,
        int totalPages,
        boolean first,
        boolean last) {
    public static <T> HistoryPageResponse<T> from(Page<T> result) {
        return new HistoryPageResponse<>(
                result.getContent(),
                result.getNumber(),
                result.getSize(),
                result.getTotalElements(),
                result.getTotalPages(),
                result.isFirst(),
                result.isLast());
    }
}