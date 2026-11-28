ALTER TABLE reconciliation_results
    ADD COLUMN merchant_id UUID;

ALTER TABLE reconciliation_results
    ADD CONSTRAINT fk_reconciliation_results_merchant
    FOREIGN KEY (merchant_id)
    REFERENCES merchants(id);

CREATE INDEX idx_reconciliation_results_merchant_id
    ON reconciliation_results(merchant_id);