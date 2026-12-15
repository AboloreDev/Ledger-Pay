package com.abolore.ledger_pay.reconciliation.service.merchant;

import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.abolore.ledger_pay.common.exceptions.DomainException;
import com.abolore.ledger_pay.common.exceptions.ErrorCode;
import com.abolore.ledger_pay.payment.entity.Payment;
import com.abolore.ledger_pay.payment.entity.PaymentStatus;
import com.abolore.ledger_pay.reconciliation.dto.journal.JournalReconcliationResult;
import com.abolore.ledger_pay.reconciliation.dto.payment.PaymentMatchingResult;
import com.abolore.ledger_pay.reconciliation.dto.payment.PaymentMatchingSummary;
import com.abolore.ledger_pay.reconciliation.dto.reconciliation.ReconciliationResultResponse;
import com.abolore.ledger_pay.reconciliation.dto.reconciliation.TransactionReconciliationResult;
import com.abolore.ledger_pay.reconciliation.entity.ReconciliationRecordType;
import com.abolore.ledger_pay.reconciliation.entity.ReconciliationRun;
import com.abolore.ledger_pay.reconciliation.entity.ReconciliationTriggerType;
import com.abolore.ledger_pay.reconciliation.repository.ReconciliationResultRepository;
import com.abolore.ledger_pay.reconciliation.repository.ReconciliationRunRepository;
import com.abolore.ledger_pay.reconciliation.scheduler.MerchantReconciliationRunStarter;
import com.abolore.ledger_pay.reconciliation.service.ReconciliationResultPersistenceService;
import com.abolore.ledger_pay.reconciliation.service.journal.JournalReconciliationService;
import com.abolore.ledger_pay.reconciliation.service.payment.InternalPaymentFetchService;
import com.abolore.ledger_pay.reconciliation.service.payment.PaymentMatchingService;

@Service
public class MerchantReconciliationService {

        private static final Duration MAX_MERCHANT_RECONCILIATION_PERIOD = Duration.ofDays(7);

        private static final String PROVIDER = "PAYSTACK";

        private final PaymentMatchingService paymentMatchingService;
        private final InternalPaymentFetchService internalPaymentFetchService;
        private final JournalReconciliationService journalReconciliationService;
        private final MerchantReconciliationRunStarter merchantReconciliationRunStarter;
        private final ReconciliationResultPersistenceService persistenceService;
        private final ReconciliationRunRepository runRepository;
        private final ReconciliationResultRepository reconciliationResultRepository;

        public MerchantReconciliationService(
                        PaymentMatchingService paymentMatchingService,
                        InternalPaymentFetchService internalPaymentFetchService,
                        JournalReconciliationService journalReconciliationService,
                        MerchantReconciliationRunStarter merchantReconciliationRunStarter,
                        ReconciliationResultPersistenceService persistenceService,
                        ReconciliationRunRepository runRepository,
                        ReconciliationResultRepository reconciliationResultRepository) {
                this.paymentMatchingService = paymentMatchingService;
                this.internalPaymentFetchService = internalPaymentFetchService;
                this.journalReconciliationService = journalReconciliationService;
                this.merchantReconciliationRunStarter = merchantReconciliationRunStarter;
                this.persistenceService = persistenceService;
                this.runRepository = runRepository;
                this.reconciliationResultRepository = reconciliationResultRepository;
        }

        public TransactionReconciliationResult reconcile(UUID merchantId, Instant periodStart, Instant periodEnd,
                        String initiatedBy) {

                validateMerchantPeriod(periodStart, periodEnd);

                ReconciliationRun run = merchantReconciliationRunStarter.startMerchantRun(merchantId, PROVIDER,
                                periodStart,
                                periodEnd, ReconciliationTriggerType.MANUAL, initiatedBy);

                try {
                        PaymentMatchingSummary matchingSummary = paymentMatchingService.matchForMerchant(merchantId,
                                        periodStart,
                                        periodEnd);

                        List<UUID> paymentIds = matchingSummary.results().stream()
                                        .filter(result -> result
                                                        .reconciliationRecordType() == ReconciliationRecordType.PAYSTACK_TRANSACTION)
                                        .map(PaymentMatchingResult::internalPaymentId)
                                        .filter(Objects::nonNull)
                                        .distinct()
                                        .toList();

                        List<Payment> payments = internalPaymentFetchService.fetchPaymentsByIdsForMerchant(
                                        merchantId, paymentIds);

                        List<Payment> successfulPayments = payments.stream()
                                        .filter(payment -> payment.getStatus() == PaymentStatus.SUCCEEDED)
                                        .toList();

                        Map<UUID, JournalReconcliationResult> journalMap = journalReconciliationService
                                        .reconcileResults(successfulPayments);

                        List<JournalReconcliationResult> journalResults = new ArrayList<>(journalMap.values());

                        int checked = journalResults.size();

                        int valid = (int) journalResults.stream()
                                        .filter(JournalReconcliationResult::valid)
                                        .count();

                        int invalid = checked - valid;

                        boolean validationPerformed = !successfulPayments.isEmpty();

                        String validationMessage = validationPerformed
                                        ? null
                                        : "No successfully completed payments were identified "
                                                        + "for this reconciliation period. Journal validation "
                                                        + "was not required. Please verify pending or failed "
                                                        + "transactions with your payment provider.";

                        TransactionReconciliationResult result = new TransactionReconciliationResult(matchingSummary,
                                        checked, valid, invalid, journalResults, validationPerformed,
                                        validationMessage);

                        persistenceService.persistResultToDB(run, result);

                        return result;

                } catch (Exception exception) {
                        run.fail(exception.getMessage());
                        runRepository.save(run);
                        throw exception;
                }
        }

        @Transactional(readOnly = true)
        public List<ReconciliationResultResponse> getReconciliationResults(UUID runId, UUID merchantId) {

                return reconciliationResultRepository
                                .findByReconciliationRun_IdAndReconciliationRun_Merchant_Id(runId, merchantId)
                                .stream()
                                .map(ReconciliationResultResponse::from)
                                .toList();
        }

        private void validateMerchantPeriod(Instant periodStart, Instant periodEnd) {
                if (periodStart == null || periodEnd == null) {
                        throw DomainException.of(
                                        ErrorCode.INVALID_RECONCILIATION_PERIOD,
                                        "periodStart and periodEnd are required.");
                }

                if (!periodStart.isBefore(periodEnd)) {
                        throw DomainException.of(
                                        ErrorCode.INVALID_RECONCILIATION_PERIOD,
                                        "periodStart must be strictly before periodEnd.");
                }

                Duration requestedWindow = Duration.between(periodStart, periodEnd);
                if (requestedWindow.compareTo(MAX_MERCHANT_RECONCILIATION_PERIOD) > 0) {
                        throw DomainException.of(
                                        ErrorCode.INVALID_RECONCILIATION_PERIOD,
                                        "Merchant reconciliation period cannot exceed "
                                                        + MAX_MERCHANT_RECONCILIATION_PERIOD.toDays()
                                                        + " days.");
                }
        }

}
