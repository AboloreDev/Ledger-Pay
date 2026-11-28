ALTER TABLE reconciliation_runs
    ADD COLUMN merchant_id UUID;

ALTER TABLE reconciliation_runs
    ADD CONSTRAINT fk_reconciliation_runs_merchant
    FOREIGN KEY (merchant_id)
    REFERENCES merchants(id);

CREATE INDEX idx_reconciliation_runs_merchant_id
    ON reconciliation_runs(merchant_id);