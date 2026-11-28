package com.abolore.ledger_pay.reconciliation.entity;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import org.springframework.boot.autoconfigure.info.ProjectInfoProperties.Build;

import com.abolore.ledger_pay.merchants.entity.Merchant;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "reconciliation_results")
public class ReconciliationResult {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "reconciliation_run_id", nullable = false)
    private ReconciliationRun reconciliationRun;

    @Enumerated(EnumType.STRING)
    @Column(name = "record_type", nullable = false, length = 30)
    private ReconciliationRecordType recordType;

    @Column(length = 100)
    private String reference;

    @Column(name = "internal_payment_id")
    private UUID internalPaymentId;

    @Column(nullable = false)
    private boolean matched;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private List<String> discrepancies;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "merchant_id")
    private Merchant merchant;

    protected ReconciliationResult() {
    }

    public static class Builder {
        private ReconciliationRun reconciliationRun;
        private ReconciliationRecordType recordType;
        private String reference;
        private UUID internalPaymentId;
        private boolean matched;
        private List<String> discrepancies;
        private Merchant merchant;

        public Builder withReconciliationRun(ReconciliationRun reconciliationRun) {
            this.reconciliationRun = reconciliationRun;
            return this;
        }

        public Builder withRecordType(ReconciliationRecordType recordType) {
            this.recordType = recordType;
            return this;
        }

        public Builder withReference(String reference) {
            this.reference = reference;
            return this;
        }

        public Builder withInternalPaymentId(UUID internalPaymentId) {
            this.internalPaymentId = internalPaymentId;
            return this;
        }

        public Builder withMatched(boolean matched) {
            this.matched = matched;
            return this;
        }

        public Builder withDiscrepancies(List<String> discrepancies) {
            this.discrepancies = discrepancies;
            return this;
        }

        public Builder withMerchant(Merchant merchant) {
            this.merchant = merchant;
            return this;
        }

        public ReconciliationResult build() {
            return new ReconciliationResult(this);
        }
    }

    protected ReconciliationResult(Builder builder) {
        this.reconciliationRun = builder.reconciliationRun;
        this.recordType = builder.recordType;
        this.reference = builder.reference;
        this.internalPaymentId = builder.internalPaymentId;
        this.matched = builder.matched;
        this.discrepancies = builder.discrepancies;
        this.merchant = builder.merchant;
        this.createdAt = Instant.now();
    }

    public static ReconciliationResult create(ReconciliationRun reconciliationRun, ReconciliationRecordType recordType,
            String reference, UUID internalPaymentId, boolean matched, List<String> discrepancies) {

        return new ReconciliationResult.Builder()
                .withReconciliationRun(reconciliationRun)
                .withRecordType(recordType)
                .withReference(reference)
                .withInternalPaymentId(internalPaymentId)
                .withMatched(matched)
                .withDiscrepancies(discrepancies)
                .withMerchant(reconciliationRun.getMerchant())
                .build();
    }

    public UUID getId() {
        return id;
    }

    public ReconciliationRun getReconciliationRun() {
        return reconciliationRun;
    }

    public ReconciliationRecordType getRecordType() {
        return recordType;
    }

    public String getReference() {
        return reference;
    }

    public UUID getInternalPaymentId() {
        return internalPaymentId;
    }

    public boolean isMatched() {
        return matched;
    }

    public List<String> getDiscrepancies() {
        return discrepancies;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public Merchant getMerchant() {
        return merchant;
    }

}
