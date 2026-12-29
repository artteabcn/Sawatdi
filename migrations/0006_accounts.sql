-- Google sign-in, progress saved to accounts, and a limit on wrong passwords.
ALTER TABLE users ADD COLUMN google_sub TEXT;
CREATE UNIQUE INDEX users_google_sub ON users (google_sub);

CREATE TABLE user_progress (
  user_id TEXT PRIMARY KEY NOT NULL,
  data TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE login_attempts (
  id TEXT PRIMARY KEY NOT NULL,
  email TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX login_attempts_email ON login_attempts (email, created_at);

-- The old demo accounts had passwords published in the code: disable them.
DELETE FROM sessions WHERE user_id IN ('demo-user', 'demo-admin');
UPDATE users SET password_hash = '', role = 'user' WHERE id IN ('demo-user', 'demo-admin');
