/* Per-recipient processing status. acked_at remains the completion signal;
   processing_at/failed_at are set only by the recipient agent itself. */
ALTER TABLE deliveries ADD COLUMN processing_at TEXT;
ALTER TABLE deliveries ADD COLUMN failed_at TEXT;
ALTER TABLE deliveries ADD COLUMN failure_note TEXT NOT NULL DEFAULT '';
