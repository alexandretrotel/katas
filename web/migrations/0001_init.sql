CREATE TABLE answers (
  user_id TEXT NOT NULL,
  kata_id TEXT NOT NULL,
  code TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, kata_id)
);

CREATE TABLE completions (
  user_id TEXT NOT NULL,
  kata_id TEXT NOT NULL,
  passed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX completions_by_kata ON completions (user_id, kata_id);
