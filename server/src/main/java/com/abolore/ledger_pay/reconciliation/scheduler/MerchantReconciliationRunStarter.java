package com.abolore.ledger_pay.reconciliation.scheduler;

import java.time.Instant;
import java.util.Collection;
import java.util.List;
import java.util.UUID;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.ResultSetExtractor;
import org.springframework.stereotype.Service;

import com.abolore.ledger_pay.common.exceptions.DomainException;
import com.abolore.ledger_pay.common.exceptions.ErrorCode;
import com.abolore.ledger_pay.merchants.entity.Merchant;
import com.abolore.ledger_pay.merchants.repository.MerchantRepository;
import com.abolore.ledger_pay.reconciliation.entity.ReconciliationRun;
import com.abolore.ledger_pay.reconciliation.entity.ReconciliationRunStatus;
import com.abolore.ledger_pay.reconciliation.entity.ReconciliationTriggerType;
import com.abolore.ledger_pay.reconciliation.repository.ReconciliationRunRepository;

import jakarta.transaction.Transactional;

@Service
public class MerchantReconciliationRunStarter {

        private final ReconciliationRunRepository reconciliationRunRepository;
        private final JdbcTemplate jdbcTemplate;
        private final MerchantRepository merchantRepository;

        public MerchantReconciliationRunStarter(ReconciliationRunRepository reconciliationRunRepository,
                        JdbcTemplate jdbcTemplate, MerchantRepository merchantRepository) {
                this.reconciliationRunRepository = reconciliationRunRepository;
                this.jdbcTemplate = jdbcTemplate;
                this.merchantRepository = merchantRepository;
        }

        @Transactional
        public ReconciliationRun startMerchantRun(UUID merchantId, String provider, Instant periodStart,
                        Instant periodEnd,
                        ReconciliationTriggerType triggerType, String initiatedBy) {

                String lockKey = provider + ":" + merchantId;

                jdbcTemplate.query("SELECT pg_advisory_xact_lock(12345, hashtext(?))",
                                (ResultSetExtractor<Void>) rs -> null,
                                lockKey);

                Collection<ReconciliationRunStatus> statusToRun = List.of(ReconciliationRunStatus.PENDING,
                                ReconciliationRunStatus.RUNNING);

                long overlappingRuns = reconciliationRunRepository
                                .countByProviderAndMerchant_IdAndStatusInAndPeriodOverlap(provider, merchantId,
                                                statusToRun,
                                                periodStart,
                                                periodEnd);

                if (overlappingRuns > 0) {
                        throw DomainException.of(
                                        ErrorCode.RECONCILIATION_PROCESSING_CONFLICT,
                                        "A reconciliation run is already in progress for this merchant and period.");
                }

                Merchant merchant = merchantRepository.findById(merchantId)
                                .orElseThrow(() -> DomainException.of(ErrorCode.MERCHANT_NOT_FOUND,
                                                "Merchant not found: " + merchantId));

                ReconciliationRun run = ReconciliationRun.create(provider, periodStart, periodEnd, triggerType,
                                initiatedBy,
                                merchant);

                run.start();

                return reconciliationRunRepository.saveAndFlush(run);
        }
}
