package com.abolore.ledger_pay.reconciliation.service.merchant;

import java.util.UUID;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.abolore.ledger_pay.common.exceptions.DomainException;
import com.abolore.ledger_pay.common.exceptions.ErrorCode;
import com.abolore.ledger_pay.reconciliation.dto.reconciliation.MerchantReconciliationRunResponse;
import com.abolore.ledger_pay.reconciliation.mapper.ReconciliationRunMapper;
import com.abolore.ledger_pay.reconciliation.repository.ReconciliationRunRepository;

@Service
public class MerchantReconciliationHistoryService {

    private final ReconciliationRunRepository reconciliationRunRepository;
    private final ReconciliationRunMapper reconciliationRunMapper;

    public MerchantReconciliationHistoryService(ReconciliationRunRepository reconciliationRunRepository,
            ReconciliationRunMapper reconciliationRunMapper) {
        this.reconciliationRunRepository = reconciliationRunRepository;
        this.reconciliationRunMapper = reconciliationRunMapper;
    }

    public Page<MerchantReconciliationRunResponse> getMerchantRunHistory(UUID merchantId, Pageable pageable) {
        return reconciliationRunRepository.findAllByMerchant_IdOrderByCreatedAtDesc(merchantId, pageable)
                .map(reconciliationRunMapper::toMerchantResponse);
    }

    public MerchantReconciliationRunResponse getSingleReconciliationDetails(UUID runId, UUID merchantId) {
        return reconciliationRunRepository.findByIdAndMerchant_Id(runId, merchantId)
                .map(reconciliationRunMapper::toMerchantResponse)
                .orElseThrow(() -> DomainException.of(ErrorCode.RUN_AND_MERCHANT_NOT_FOUND,
                        "Reconciliation run not found for the given merchant."));
    }
}
