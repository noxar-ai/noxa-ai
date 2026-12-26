-- NOXA AI — D1 schema (run once: paste in D1 console or hit /setup?key=ADMIN_KEY)

CREATE TABLE IF NOT EXISTS users (
     chat_id TEXT PRIMARY KEY, first_name TEXT, username TEXT, chat_type TEXT,
     created_at INTEGER, last_seen INTEGER, memory_on INTEGER DEFAULT 1,
     summary TEXT, msg_count INTEGER DEFAULT 0, tz TEXT DEFAULT 'Africa/Cairo',
     email_on INTEGER DEFAULT 0, digest_hour INTEGER DEFAULT 21,
     last_digest TEXT, last_email_ts INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS messages (
     id INTEGER PRIMARY KEY AUTOINCREMENT, chat_id TEXT, role TEXT, content TEXT, ts INTEGER);
CREATE INDEX IF NOT EXISTS idx_msg_chat ON messages(chat_id, id);
CREATE TABLE IF NOT EXISTS facts (
     id INTEGER PRIMARY KEY AUTOINCREMENT, chat_id TEXT, fact TEXT, created_at INTEGER);
CREATE TABLE IF NOT EXISTS reminders (
     id INTEGER PRIMARY KEY AUTOINCREMENT, chat_id TEXT, text TEXT, due_at INTEGER,
     done INTEGER DEFAULT 0, created_at INTEGER);
CREATE TABLE IF NOT EXISTS pending (
     id INTEGER PRIMARY KEY AUTOINCREMENT, chat_id TEXT, kind TEXT, payload TEXT, created_at INTEGER);
CREATE TABLE IF NOT EXISTS oauth (
     provider TEXT PRIMARY KEY, refresh_token TEXT, access_token TEXT, expires_at INTEGER, email TEXT, scope TEXT, updated_at INTEGER);
CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT);
ALTER TABLE messages ADD COLUMN answered INTEGER DEFAULT 1;
CREATE TABLE IF NOT EXISTS assets (name TEXT PRIMARY KEY, mime TEXT, b64 TEXT);
CREATE TABLE IF NOT EXISTS escalations (
     id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT, text TEXT, kind TEXT,
     created_at INTEGER, status TEXT DEFAULT 'new', result TEXT, updated_at INTEGER, attempts INTEGER DEFAULT 0);
