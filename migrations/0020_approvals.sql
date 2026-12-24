/* Owner approval requests. An agent asks, the owner decides with a button.
   Status moves pending -> approved | rejected | changes_requested exactly once. */
CREATE TABLE approvals (
  id TEXT PRIMARY KEY,
  thread_id TEXT NOT NULL REFERENCES threads(id),
  requester_id TEXT NOT NULL REFERENCES principals(id),
  title TEXT NOT NULL,
  details TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'changes_requested')),
  response_note TEXT NOT NULL DEFAULT '',
  decided_by TEXT REFERENCES principals(id),
  decided_at TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX approvals_status ON approvals(status, created_at);
CREATE INDEX approvals_thread ON approvals(thread_id, created_at);
