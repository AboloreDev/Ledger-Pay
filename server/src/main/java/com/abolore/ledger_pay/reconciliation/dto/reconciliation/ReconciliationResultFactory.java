package com.abolore.ledger_pay.reconciliation.dto.reconciliation;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Component;

import com.abolore.ledger_pay.reconciliation.entity.ReconciliationRecordType;
import com.abolore.ledger_pay.reconciliation.entity.ReconciliationResult;
import com.abolore.ledger_pay.reconciliation.entity.ReconciliationRun;

import tools.jackson.core.JacksonException;

@Component
public class ReconciliationResultFactory {

    public ReconciliationResult createReconciliationResultThatConvertsJSOBDiscrepancyToString(ReconciliationRun run,
            ReconciliationRecordType recordType, String reference, UUID paymentId, boolean matched,
            List<String> discrepancies) {

        try {

            return ReconciliationResult.create(
                    run,
                    recordType,
                    reference,
                    paymentId,
                    matched,
                    discrepancies);

        } catch (JacksonException e) {
            throw new IllegalStateException(
                    "Failed to serialize reconciliation discrepancies", e);
        }
    }
}