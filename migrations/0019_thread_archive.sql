/* Owner-controlled archive flag. Archived threads stay out of the daily chat list unless archived conversations are shown. Messages and memberships are untouched, so archiving is fully reversible. */
ALTER TABLE threads ADD COLUMN archived_at TEXT;
