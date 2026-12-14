package com.abolore.ledger_pay.payment.repository;

import java.time.Instant;
import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.abolore.ledger_pay.merchants.entity.Merchant;
import com.abolore.ledger_pay.payment.dashboard.PaymentTrendProjection;
import com.abolore.ledger_pay.payment.entity.Payment;
import com.abolore.ledger_pay.payment.entity.PaymentDashboardProjection;
import com.abolore.ledger_pay.payment.entity.PaymentStatus;
import com.abolore.ledger_pay.payment.entity.PaymentVolumeProjection;

import jakarta.persistence.LockModeType;

public interface PaymentRepository extends JpaRepository<Payment, UUID> {

    Optional<Payment> findByReference(String reference);

    Optional<Payment> findById(UUID paymentId);

    boolean existsByReference(String reference);

    Page<Payment> findAllBy(Pageable pageable);

    // This works for the internal reconciliation with the payment provider
    List<Payment> findByCreatedAtGreaterThanEqualAndCreatedAtLessThan(Instant periodStart, Instant periodEnd);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT p FROM Payment p WHERE p.id = :id")
    Optional<Payment> findByIdForUpdate(@Param("id") UUID id);

    // Payments whose deadline has passed and are awaiting reconciliation.
    @Query("""
                SELECT p FROM Payment p
                WHERE p.status = :status
                AND p.expiresAt <= :now
                AND p.expiresAt > :graceCutoff
            """)
    List<Payment> findPaymentsForReconciliation(@Param("status") PaymentStatus status, @Param("now") Instant now,
            @Param("graceCutoff") Instant graceCutoff);

    // Payments whose deadline and grace period have both passed.
    @Query("""
                SELECT p FROM Payment p
                WHERE p.status = :status
                AND p.expiresAt <= :graceCutoff
            """)
    List<Payment> findPaymentsReadyForExpiry(@Param("status") PaymentStatus status,
            @Param("graceCutoff") Instant graceCutoff);

    // For reconciling
    List<Payment> findAllByIdIn(Collection<UUID> paymentIds);

    // Scoping to payment and merchant id
    @Query("""
            SELECT p FROM Payment p
            WHERE p.id = :paymentId
            AND p.merchant.id = :merchantId
            """)
    Optional<Payment> findByIdAndMerchantId(@Param("paymentId") UUID paymentId,
            @Param("merchantId") UUID merchantId);

    // Retrieving merchant
    Optional<Merchant> findMerchantById(UUID merchantId);

    @Query("""
            SELECT p FROM Payment p
            WHERE p.reference = :reference
            AND p.merchant.id = :merchantId
            """)
    Optional<Payment> findByReferenceAndMerchant_Id(@Param("reference") String reference,
            @Param("merchantId") UUID merchantId);

    Page<Payment> findAllByMerchant_Id(UUID merchantId, Pageable pageable);

    // MERCHANT RECONCILIATION
    List<Payment> findByMerchant_IdAndCreatedAtGreaterThanEqualAndCreatedAtLessThan(UUID merchantId,
            Instant periodStart, Instant periodEnd);

    List<Payment> findAllByMerchant_IdAndIdIn(UUID merchantId, Collection<UUID> paymentIds);

    // Dashboard data aggregation
    @Query("""
            SELECT
                COUNT(p) AS totalPayments,
                COUNT(CASE WHEN p.status = :successStatus THEN 1 END) AS successfulPayments,
                COUNT(CASE WHEN p.status = :pendingStatus THEN 1 END) AS pendingPayments,
                COUNT(CASE WHEN p.status = :failedStatus THEN 1 END) AS failedPayments
            FROM Payment p
            WHERE p.merchant.id = :merchantId
            """)
    PaymentDashboardProjection getDashboardSummary(
            @Param("merchantId") UUID merchantId,
            @Param("successStatus") PaymentStatus successStatus,
            @Param("pendingStatus") PaymentStatus pendingStatus,
            @Param("failedStatus") PaymentStatus failedStatus);

    @Query("""
            SELECT
                p.currency AS currency,
                SUM(p.amount) AS totalVolume
            FROM Payment p
            WHERE p.merchant.id = :merchantId
            AND p.status = :successStatus
            GROUP BY p.currency
            """)
    List<PaymentVolumeProjection> getSuccessfulPaymentVolumes(
            @Param("merchantId") UUID merchantId,
            @Param("successStatus") PaymentStatus successStatus);

    // Dashboard trend
    @Query(value = """
            SELECT
                CAST(p.created_at AT TIME ZONE 'UTC' AS DATE) AS date,

                COUNT(*) AS "totalPayments",

                COUNT(*) FILTER (
                    WHERE p.status = :successStatus
                ) AS "successfulPayments",

                COUNT(*) FILTER (
                    WHERE p.status = :pendingStatus
                ) AS "pendingPayments",

                COUNT(*) FILTER (
                    WHERE p.status = :failedStatus
                ) AS "failedPayments"

            FROM payments p

            WHERE p.merchant_id = :merchantId
              AND p.created_at >= :startDate
              AND p.created_at < :endDate

            GROUP BY CAST(p.created_at AT TIME ZONE 'UTC' AS DATE)
            ORDER BY date ASC
            """, nativeQuery = true)
    List<PaymentTrendProjection> getPaymentTrends(
            @Param("merchantId") UUID merchantId,
            @Param("startDate") Instant startDate,
            @Param("endDate") Instant endDate,
            @Param("successStatus") String successStatus,
            @Param("pendingStatus") String pendingStatus,
            @Param("failedStatus") String failedStatus);

    // Paginated Payment History
    @Query(value = """
            SELECT p FROM Payment p
            WHERE p.merchant.id = :merchantId
            AND (CAST(:status AS string) IS NULL OR p.status = :status)
            AND (CAST(:currency AS string) IS NULL OR p.currency = :currency)
            AND (CAST(:startDate AS timestamp) IS NULL OR p.createdAt >= :startDate)
            AND (CAST(:endDateExclusive AS timestamp) IS NULL OR p.createdAt < :endDateExclusive)
            """, countQuery = """
            SELECT COUNT(p) FROM Payment p
            WHERE p.merchant.id = :merchantId
            AND (CAST(:status AS string) IS NULL OR p.status = :status)
            AND (CAST(:currency AS string) IS NULL OR p.currency = :currency)
            AND (CAST(:startDate AS timestamp) IS NULL OR p.createdAt >= :startDate)
            AND (CAST(:endDateExclusive AS timestamp) IS NULL OR p.createdAt < :endDateExclusive)
            """)
    Page<Payment> findMerchantPayments(
            @Param("merchantId") UUID merchantId,
            @Param("status") PaymentStatus status,
            @Param("currency") String currency,
            @Param("startDate") Instant startDate,
            @Param("endDateExclusive") Instant endDateExclusive,
            Pageable pageable);
}
