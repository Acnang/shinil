CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  pw_hash TEXT NOT NULL,
  salt TEXT NOT NULL,
  student_no TEXT NOT NULL UNIQUE,
  real_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user',
  suspended INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);

CREATE TABLE IF NOT EXISTS scores (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subject_id TEXT NOT NULL,
  score REAL NOT NULL,
  user_id INTEGER,
  device_hash TEXT,
  source TEXT NOT NULL DEFAULT 'manual',
  created_at INTEGER NOT NULL,
  UNIQUE (subject_id, user_id),
  UNIQUE (subject_id, device_hash)
);
CREATE INDEX IF NOT EXISTS idx_scores_subject ON scores(subject_id);

-- 과목별 난이도 투표 (1:매우쉬움, 2:쉬움, 3:보통, 4:어려움, 5:겁나어려움)
CREATE TABLE IF NOT EXISTS difficulty_votes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subject_id TEXT NOT NULL,
  level INTEGER NOT NULL,
  user_id INTEGER,
  device_hash TEXT,
  created_at INTEGER NOT NULL,
  UNIQUE (subject_id, user_id),
  UNIQUE (subject_id, device_hash)
);
CREATE INDEX IF NOT EXISTS idx_diff_subject ON difficulty_votes(subject_id);

-- 관리자가 설정하는 오늘의 시험 목록
CREATE TABLE IF NOT EXISTS today_exams (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subject_id TEXT NOT NULL,
  period TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT '진행중',
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- 관리자 등록 정답지 (자동 채점용)
CREATE TABLE IF NOT EXISTS answer_keys (
  subject_id TEXT PRIMARY KEY,
  answers_json TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);

-- 학생 제출 답안 (자동 채점 및 알림 상태 포함)
CREATE TABLE IF NOT EXISTS student_answers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subject_id TEXT NOT NULL,
  user_id INTEGER NOT NULL,
  answers_json TEXT NOT NULL,
  graded_score REAL,
  notified INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  UNIQUE (subject_id, user_id)
);

-- 실시간 접속자(활성 하트비트) 추적
CREATE TABLE IF NOT EXISTS active_visitors (
  visitor_id TEXT PRIMARY KEY,
  last_seen INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  hidden INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_posts_cat ON posts(category, id DESC);

-- 게시물 반응 (좋아요, 공감, 응원 등)
CREATE TABLE IF NOT EXISTS post_reactions (
  post_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  reaction TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (post_id, user_id, reaction)
);

CREATE TABLE IF NOT EXISTS comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  post_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  body TEXT NOT NULL,
  hidden INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_comments_post ON comments(post_id);

CREATE TABLE IF NOT EXISTS reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  target_type TEXT NOT NULL,
  target_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  UNIQUE (target_type, target_id, user_id)
);

CREATE TABLE IF NOT EXISTS logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  action TEXT NOT NULL,
  detail TEXT,
  ip_hash TEXT,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_logs_action ON logs(action, created_at);
CREATE INDEX IF NOT EXISTS idx_logs_user ON logs(user_id, created_at);
