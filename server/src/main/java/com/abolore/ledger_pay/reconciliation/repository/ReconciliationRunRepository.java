package com.abolore.ledger_pay.reconciliation.repository;

import java.time.Instant;
import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.abolore.ledger_pay.reconciliation.entity.ReconciliationRun;
import com.abolore.ledger_pay.reconciliation.entity.ReconciliationRunStatus;

public interface ReconciliationRunRepository extends JpaRepository<ReconciliationRun, UUID> {

        // Platform Wide scoped
        List<ReconciliationRun> findByProviderAndPeriodStartLessThanEqualAndPeriodEndGreaterThanEqual(String provider,
                        Instant periodStart, Instant periodEnd);

        Page<ReconciliationRun> findAllByOrderByCreatedAtDesc(Pageable pageable);

        @Query("""
                        SELECT COUNT(r)
                        FROM ReconciliationRun r
                        WHERE r.provider = :provider
                        AND r.status IN :statuses
                        AND r.periodStart < :periodEnd
                        AND r.periodEnd > :periodStart
                        """)
        long countByProviderAndStatusInAndPeriodOverlap(String provider, Collection<ReconciliationRunStatus> statuses,
                        Instant periodStart, Instant periodEnd);

        // Merchant scoped
        @Query("""
                        SELECT r FROM ReconciliationRun r
                        JOIN FETCH r.merchant
                        WHERE r.merchant.id = :merchantId
                        ORDER BY r.createdAt DESC
                        """)
        Page<ReconciliationRun> findAllByMerchant_IdOrderByCreatedAtDesc(@Param("merchantId") UUID merchantId,
                        Pageable pageable);

        @Query("""
                        SELECT r
                        FROM ReconciliationRun r
                        JOIN FETCH r.merchant
                        WHERE r.id = :runId
                        AND r.merchant.id = :merchantId
                        """)
        Optional<ReconciliationRun> findByIdAndMerchant_Id(UUID runId, UUID merchantId);

        @Query("""
                        SELECT COUNT(r)
                        FROM ReconciliationRun r
                        WHERE r.provider = :provider
                        AND r.merchant.id = :merchantId
                        AND r.status IN :statuses
                        AND r.periodStart < :periodEnd
                        AND r.periodEnd > :periodStart
                        """)
        long countByProviderAndMerchant_IdAndStatusInAndPeriodOverlap(
                        String provider,
                        UUID merchantId,
                        Collection<ReconciliationRunStatus> statuses,
                        Instant periodStart,
                        Instant periodEnd);
}