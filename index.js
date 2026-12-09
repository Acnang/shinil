import { SUBJECTS, SUBJECT_MAP } from "./subjects.js";
import { computeStats, gradeOf, rankOf } from "./stats.js";
import PAGE from "./html.js";

const enc = new TextEncoder();
const now = () => Math.floor(Date.now() / 1000);
const SESSION_SEC = 14 * 24 * 3600;
const GRADES_OPEN = [2]; // 3학년은 오픈 예정

/* ---------- helpers ---------- */
const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });
const err = (msg, status = 400, headers = {}) => json({ error: msg }, status, headers);

const bytesToHex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
const hexToBytes = (h) => new Uint8Array(h.match(/../g).map((x) => parseInt(x, 16)));
const randHex = (n) => bytesToHex(crypto.getRandomValues(new Uint8Array(n)));
async function sha256(s) {
  return bytesToHex(await crypto.subtle.digest("SHA-256", enc.encode(s)));
}
async function hashPw(pw, saltHex) {
  const key = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: hexToBytes(saltHex), iterations: 100000 },
    key,
    256
  );
  return bytesToHex(bits);
}
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
const nick = (role, uid) => (role === "admin" ? "관리자" : "학생" + (1000 + uid));

async function readBody(req) {
  try {
    const t = await req.text();
    if (t.length > 20000) return {};
    return JSON.parse(t || "{}");
  } catch {
    return {};
  }
}

async function log(env, userId, action, detail, ip) {
  await env.DB.prepare("INSERT INTO logs(user_id,action,detail,ip_hash,created_at) VALUES(?,?,?,?,?)")
    .bind(userId ?? null, action, detail ?? null, ip ?? null, now())
    .run();
}

// 최근 windowSec 안에 같은 행동이 max번 이상이면 true
async function limited(env, action, { ip, userId }, windowSec, max) {
  const since = now() - windowSec;
  let row;
  if (userId != null) {
    row = await env.DB.prepare("SELECT COUNT(*) c FROM logs WHERE action=? AND user_id=? AND created_at>?")
      .bind(action, userId, since)
      .first();
  } else {
    row = await env.DB.prepare("SELECT COUNT(*) c FROM logs WHERE action=? AND ip_hash=? AND created_at>?")
      .bind(action, ip, since)
      .first();
  }
  return row.c >= max;
}

/* ---------- auth ---------- */
let adminChecked = false;
async function ensureAdmin(env) {
  if (adminChecked) return;
  const a = await env.DB.prepare("SELECT id FROM users WHERE role='admin' LIMIT 1").first();
  if (!a && env.ADMIN_PASSWORD) {
    const salt = randHex(16);
    const pw = await hashPw(String(env.ADMIN_PASSWORD), salt);
    await env.DB.prepare(
      "INSERT OR IGNORE INTO users(username,pw_hash,salt,student_no,real_name,role,created_at) VALUES('admin',?,?,'ADMIN','관리자','admin',?)"
    )
      .bind(pw, salt, now())
      .run();
  }
  // 비밀번호(비밀값)가 아직 없으면 다음 요청 때 다시 시도하도록 표시하지 않음
  if (a || env.ADMIN_PASSWORD) adminChecked = true;
}

async function getUser(req, env) {
  const m = /(?:^|;\s*)sid=([a-f0-9]{64})/.exec(req.headers.get("cookie") || "");
  if (!m) return null;
  return await env.DB.prepare(
    "SELECT u.id,u.username,u.role,u.suspended FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>?"
  )
    .bind(await sha256(m[1]), now())
    .first();
}

async function startSession(env, userId) {
  const token = randHex(32);
  await env.DB.prepare("INSERT INTO sessions(token_hash,user_id,expires_at) VALUES(?,?,?)")
    .bind(await sha256(token), userId, now() + SESSION_SEC)
    .run();
  // 오래된 세션 정리
  await env.DB.prepare("DELETE FROM sessions WHERE expires_at<?").bind(now()).run();
  return `sid=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_SEC}`;
}

const meView = (u) => (u ? { id: u.id, username: u.username, role: u.role, nick: nick(u.role, u.id), suspended: !!u.suspended } : null);

/* ---------- stats ---------- */
async function loadScores(env, subjectId, verifiedOnly) {
  const rows = await env.DB.prepare(
    `SELECT s.score, s.user_id FROM scores s LEFT JOIN users u ON u.id=s.user_id
     WHERE s.subject_id=? AND (s.user_id IS NULL OR u.suspended=0)${verifiedOnly ? " AND s.user_id IS NOT NULL" : ""}`
  )
    .bind(subjectId)
    .all();
  return rows.results;
}

/* ---------- main ---------- */
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith("/api/")) {
      return new Response(PAGE, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache" } });
    }
    try {
      return await handle(req, env, url);
    } catch (e) {
      console.error(e);
      return err("서버 오류가 발생했어요. 잠시 후 다시 시도해 주세요.", 500);
    }
  },
};

async function handle(req, env, url) {
  const method = req.method;
  const path = url.pathname;
  if (method !== "GET" && req.headers.get("x-requested-with") !== "fetch") return err("잘못된 요청이에요.", 400);

  await ensureAdmin(env);
  const ip = (await sha256((req.headers.get("cf-connecting-ip") || "local") + (env.IP_SALT || ""))).slice(0, 16);
  const user = await getUser(req, env);
  const isAdmin = user?.role === "admin";
  const needUser = () => (user ? null : err("로그인이 필요해요.", 401));
  const needActive = () => needUser() || (user.suspended ? err("정지된 계정이에요. 관리자에게 문의하세요.", 403) : null);
  const needAdmin = () => (isAdmin ? null : err("권한이 없어요.", 403));
  let m;

  /* --- public info --- */
  if (method === "GET" && path === "/api/subjects") {
    return json({ open: GRADES_OPEN, subjects: SUBJECTS });
  }
  if (method === "GET" && path === "/api/me") return json({ me: meView(user) });

  /* --- signup / login --- */
  if (method === "POST" && path === "/api/signup") {
    const b = await readBody(req);
    const username = String(b.username || "").trim().toLowerCase();
    const password = String(b.password || "");
    const studentNo = String(b.studentNo || "").trim();
    const realName = String(b.realName || "").trim();
    if (!/^[a-z0-9_]{4,20}$/.test(username)) return err("아이디는 영문 소문자·숫자·_ 4~20자예요.");
    if (username === "admin") return err("사용할 수 없는 아이디예요.");
    if (password.length < 6 || password.length > 64) return err("비밀번호는 6~64자예요.");
    if (!/^\d{4,6}$/.test(studentNo)) return err("학번은 숫자 4~6자리로 입력해 주세요.");
    if (!/^[가-힣a-zA-Z ]{2,20}$/.test(realName)) return err("이름을 정확히 입력해 주세요.");
    if (b.agree !== true) return err("개인정보 수집·이용에 동의해 주세요.");
    if (await limited(env, "signup", { ip }, 600, 60)) return err("가입 요청이 너무 많아요. 잠시 후 다시 시도해 주세요.", 429);
    const salt = randHex(16);
    const pw = await hashPw(password, salt);
    let id;
    try {
      const r = await env.DB.prepare(
        "INSERT INTO users(username,pw_hash,salt,student_no,real_name,created_at) VALUES(?,?,?,?,?,?)"
      )
        .bind(username, pw, salt, studentNo, realName, now())
        .run();
      id = r.meta.last_row_id;
    } catch (e) {
      if (String(e.message || e).includes("UNIQUE")) return err("이미 사용 중인 아이디이거나, 이미 가입된 학번이에요. 학번 도용이 의심되면 관리자에게 알려 주세요.", 409);
      throw e;
    }
    await log(env, id, "signup", username, ip);
    const cookie = await startSession(env, id);
    return json({ me: meView({ id, username, role: "user", suspended: 0 }) }, 200, { "set-cookie": cookie });
  }

  if (method === "POST" && path === "/api/login") {
    const b = await readBody(req);
    const username = String(b.username || "").trim().toLowerCase();
    const password = String(b.password || "");
    if (await limited(env, "login_fail", { ip }, 600, 300)) return err("시도가 너무 많아요. 잠시 후 다시 시도해 주세요.", 429);
    const failedForName = await env.DB.prepare("SELECT COUNT(*) c FROM logs WHERE action='login_fail' AND detail=? AND created_at>?")
      .bind(username, now() - 600)
      .first();
    if (failedForName.c >= 10) return err("로그인 실패가 많아 10분간 잠겼어요.", 429);
    const u = await env.DB.prepare("SELECT * FROM users WHERE username=?").bind(username).first();
    const ok = u && safeEqual(await hashPw(password, u.salt), u.pw_hash);
    if (!ok) {
      await log(env, u?.id, "login_fail", username, ip);
      return err("아이디 또는 비밀번호가 맞지 않아요.", 401);
    }
    if (u.suspended) return err("정지된 계정이에요. 관리자에게 문의하세요.", 403);
    await log(env, u.id, "login", null, ip);
    const cookie = await startSession(env, u.id);
    return json({ me: meView(u) }, 200, { "set-cookie": cookie });
  }

  if (method === "POST" && path === "/api/logout") {
    const mm = /(?:^|;\s*)sid=([a-f0-9]{64})/.exec(req.headers.get("cookie") || "");
    if (mm) await env.DB.prepare("DELETE FROM sessions WHERE token_hash=?").bind(await sha256(mm[1])).run();
    return json({ ok: true }, 200, { "set-cookie": "sid=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0" });
  }

  if (method === "POST" && path === "/api/me/password") {
    const e = needActive();
    if (e) return e;
    const b = await readBody(req);
    const np = String(b.newPassword || "");
    if (np.length < 6 || np.length > 64) return err("새 비밀번호는 6~64자예요.");
    const u = await env.DB.prepare("SELECT * FROM users WHERE id=?").bind(user.id).first();
    if (!safeEqual(await hashPw(String(b.oldPassword || ""), u.salt), u.pw_hash)) return err("현재 비밀번호가 맞지 않아요.", 401);
    const salt = randHex(16);
    await env.DB.prepare("UPDATE users SET pw_hash=?, salt=? WHERE id=?").bind(await hashPw(np, salt), salt, user.id).run();
    await log(env, user.id, "password_change", null, ip);
    return json({ ok: true });
  }

  /* --- scores --- */
  if (method === "POST" && path === "/api/scores") {
    const b = await readBody(req);
    const sub = SUBJECT_MAP[b.subjectId];
    if (!sub) return err("과목을 찾을 수 없어요.");
    if (!sub.graded) return err("석차등급이 없는 과목이에요.");
    const score = Number(b.score);
    if (!Number.isFinite(score) || score < 0 || score > 100) return err("점수는 0~100 사이로 입력해 주세요.");
    const rounded = Math.round(score * 100) / 100;
    const deviceHash = typeof b.deviceId === "string" && b.deviceId.length >= 8 && b.deviceId.length <= 64 ? await sha256("dev:" + b.deviceId) : null;
    if (user) {
      const e = needActive();
      if (e) return e;
      await env.DB.prepare(
        "INSERT INTO scores(subject_id,score,user_id,created_at) VALUES(?,?,?,?) ON CONFLICT(subject_id,user_id) DO UPDATE SET score=excluded.score, created_at=excluded.created_at"
      )
        .bind(sub.id, rounded, user.id, now())
        .run();
      // 같은 기기에서 익명으로 넣은 같은 과목 점수는 중복 방지를 위해 제거
      if (deviceHash) await env.DB.prepare("DELETE FROM scores WHERE subject_id=? AND device_hash=? AND user_id IS NULL").bind(sub.id, deviceHash).run();
      await log(env, user.id, "score", `${sub.id}`, ip);
    } else {
      if (!deviceHash) return err("기기 정보를 확인할 수 없어요. 새로고침 후 다시 시도해 주세요.");
      if (await limited(env, "anon_score", { ip }, 600, 150)) return err("입력이 너무 많아요. 잠시 후 다시 시도해 주세요.", 429);
      await env.DB.prepare(
        "INSERT INTO scores(subject_id,score,device_hash,created_at) VALUES(?,?,?,?) ON CONFLICT(subject_id,device_hash) DO UPDATE SET score=excluded.score, created_at=excluded.created_at"
      )
        .bind(sub.id, rounded, deviceHash, now())
        .run();
      await log(env, null, "anon_score", `${sub.id}`, ip);
    }
    return json({ ok: true });
  }

  if (method === "GET" && path === "/api/stats") {
    const sub = SUBJECT_MAP[url.searchParams.get("subject")];
    if (!sub || !sub.graded) return err("과목을 찾을 수 없어요.", 404);
    const verifiedOnly = url.searchParams.get("mode") === "verified";
    const rows = await loadScores(env, sub.id, verifiedOnly);
    const scores = rows.map((r) => r.score);
    const st = computeStats(scores);
    const counts = {
      verified: rows.filter((r) => r.user_id != null).length,
      anon: rows.filter((r) => r.user_id == null).length,
    };
    // 내 점수
    let mine = null;
    if (user) {
      const r = await env.DB.prepare("SELECT score FROM scores WHERE subject_id=? AND user_id=?").bind(sub.id, user.id).first();
      mine = r?.score ?? null;
    } else {
      const d = url.searchParams.get("deviceId") || "";
      if (d.length >= 8 && d.length <= 64) {
        const r = await env.DB.prepare("SELECT score FROM scores WHERE subject_id=? AND device_hash=? AND user_id IS NULL")
          .bind(sub.id, await sha256("dev:" + d))
          .first();
        mine = r?.score ?? null;
      }
    }
    const myInfo = mine != null && st.n > 0 ? { score: mine, grade: gradeOf(mine, st.cuts), rank: rankOf(mine, scores) } : null;
    return json({ subject: sub, stats: st, counts, mine, myInfo });
  }

  if (method === "GET" && path === "/api/summary") {
    const rows = await env.DB.prepare(
      `SELECT s.subject_id, COUNT(*) n, AVG(s.score) avg FROM scores s LEFT JOIN users u ON u.id=s.user_id
       WHERE s.user_id IS NULL OR u.suspended=0 GROUP BY s.subject_id`
    ).all();
    return json({ summary: Object.fromEntries(rows.results.map((r) => [r.subject_id, { n: r.n, avg: Math.round(r.avg * 100) / 100 }])) });
  }

  /* --- community --- */
  const validCategory = (c) => c === "free" || (SUBJECT_MAP[c] && true);

  if (method === "GET" && path === "/api/posts") {
    const cat = url.searchParams.get("category") || "free";
    if (!validCategory(cat)) return err("게시판을 찾을 수 없어요.", 404);
    const page = Math.max(0, parseInt(url.searchParams.get("page") || "0", 10) || 0);
    const rows = await env.DB.prepare(
      `SELECT p.id,p.title,p.created_at,p.hidden,u.id uid,u.role,
        (SELECT COUNT(*) FROM comments c WHERE c.post_id=p.id AND c.hidden=0) cc,
        (SELECT COUNT(*) FROM reports r WHERE r.target_type='post' AND r.target_id=p.id) rc
       FROM posts p JOIN users u ON u.id=p.user_id
       WHERE p.category=? ${isAdmin ? "" : "AND p.hidden=0 AND u.suspended=0"}
       ORDER BY p.id DESC LIMIT 31 OFFSET ?`
    )
      .bind(cat, page * 30)
      .all();
    const list = rows.results.slice(0, 30).map((r) => ({
      id: r.id, title: r.title, createdAt: r.created_at, hidden: !!r.hidden, author: nick(r.role, r.uid), comments: r.cc, reports: isAdmin ? r.rc : undefined,
    }));
    return json({ posts: list, more: rows.results.length > 30 });
  }

  if (method === "POST" && path === "/api/posts") {
    const e = needActive();
    if (e) return e;
    const b = await readBody(req);
    const title = String(b.title || "").trim();
    const text = String(b.body || "").trim();
    if (!validCategory(b.category)) return err("게시판을 선택해 주세요.");
    if (title.length < 1 || title.length > 60) return err("제목은 1~60자예요.");
    if (text.length < 1 || text.length > 2000) return err("내용은 1~2000자예요.");
    if (await limited(env, "post", { userId: user.id }, 30, 1)) return err("글은 30초에 한 번만 쓸 수 있어요.", 429);
    if (await limited(env, "post", { userId: user.id }, 86400, 20)) return err("오늘 쓸 수 있는 글 수를 넘었어요.", 429);
    const r = await env.DB.prepare("INSERT INTO posts(user_id,category,title,body,created_at) VALUES(?,?,?,?,?)")
      .bind(user.id, b.category, title, text, now())
      .run();
    await log(env, user.id, "post", String(r.meta.last_row_id), ip);
    return json({ id: r.meta.last_row_id });
  }

  if (method === "GET" && (m = path.match(/^\/api\/posts\/(\d+)$/))) {
    const id = Number(m[1]);
    const p = await env.DB.prepare(
      `SELECT p.*,u.role,u.suspended,
        (SELECT COUNT(*) FROM reports r WHERE r.target_type='post' AND r.target_id=p.id) rc
       FROM posts p JOIN users u ON u.id=p.user_id WHERE p.id=?`
    )
      .bind(id)
      .first();
    if (!p || (!isAdmin && (p.hidden || p.suspended))) return err("글을 찾을 수 없어요.", 404);
    const cs = await env.DB.prepare(
      `SELECT c.id,c.body,c.created_at,c.hidden,c.user_id,u.role,
        (SELECT COUNT(*) FROM reports r WHERE r.target_type='comment' AND r.target_id=c.id) rc
       FROM comments c JOIN users u ON u.id=c.user_id
       WHERE c.post_id=? ${isAdmin ? "" : "AND c.hidden=0 AND u.suspended=0"} ORDER BY c.id ASC LIMIT 300`
    )
      .bind(id)
      .all();
    return json({
      post: { id: p.id, category: p.category, title: p.title, body: p.body, createdAt: p.created_at, hidden: !!p.hidden, author: nick(p.role, p.user_id), mine: user?.id === p.user_id, reports: isAdmin ? p.rc : undefined },
      comments: cs.results.map((c) => ({ id: c.id, body: c.body, createdAt: c.created_at, hidden: !!c.hidden, author: nick(c.role, c.user_id), mine: user?.id === c.user_id, reports: isAdmin ? c.rc : undefined })),
    });
  }

  if (method === "POST" && path === "/api/comments") {
    const e = needActive();
    if (e) return e;
    const b = await readBody(req);
    const text = String(b.body || "").trim();
    if (text.length < 1 || text.length > 500) return err("댓글은 1~500자예요.");
    const p = await env.DB.prepare("SELECT id,hidden FROM posts WHERE id=?").bind(Number(b.postId)).first();
    if (!p || p.hidden) return err("글을 찾을 수 없어요.", 404);
    if (await limited(env, "comment", { userId: user.id }, 10, 1)) return err("댓글은 10초에 한 번만 쓸 수 있어요.", 429);
    if (await limited(env, "comment", { userId: user.id }, 86400, 100)) return err("오늘 쓸 수 있는 댓글 수를 넘었어요.", 429);
    const r = await env.DB.prepare("INSERT INTO comments(post_id,user_id,body,created_at) VALUES(?,?,?,?)").bind(p.id, user.id, text, now()).run();
    await log(env, user.id, "comment", String(r.meta.last_row_id), ip);
    return json({ id: r.meta.last_row_id });
  }

  if (method === "POST" && path === "/api/report") {
    const e = needActive();
    if (e) return e;
    const b = await readBody(req);
    const type = b.type === "comment" ? "comment" : b.type === "post" ? "post" : null;
    if (!type) return err("잘못된 요청이에요.");
    const table = type === "post" ? "posts" : "comments";
    const target = await env.DB.prepare(`SELECT id,user_id FROM ${table} WHERE id=?`).bind(Number(b.id)).first();
    if (!target) return err("대상을 찾을 수 없어요.", 404);
    if (target.user_id === user.id) return err("내 글은 신고할 수 없어요.");
    await env.DB.prepare("INSERT OR IGNORE INTO reports(target_type,target_id,user_id,created_at) VALUES(?,?,?,?)").bind(type, target.id, user.id, now()).run();
    const c = await env.DB.prepare("SELECT COUNT(*) c FROM reports WHERE target_type=? AND target_id=?").bind(type, target.id).first();
    if (c.c >= 3) {
      await env.DB.prepare(`UPDATE ${table} SET hidden=1 WHERE id=?`).bind(target.id).run();
      await log(env, null, "auto_hide", `${type}:${target.id}`, null);
    }
    await log(env, user.id, "report", `${type}:${target.id}`, ip);
    return json({ ok: true });
  }

  if (method === "DELETE" && (m = path.match(/^\/api\/(posts|comments)\/(\d+)$/))) {
    const e = needActive();
    if (e) return e;
    const table = m[1];
    const id = Number(m[2]);
    const row = await env.DB.prepare(`SELECT user_id FROM ${table} WHERE id=?`).bind(id).first();
    if (!row) return err("대상을 찾을 수 없어요.", 404);
    if (row.user_id !== user.id && !isAdmin) return err("권한이 없어요.", 403);
    if (table === "posts") {
      await env.DB.batch([
        env.DB.prepare("DELETE FROM comments WHERE post_id=?").bind(id),
        env.DB.prepare("DELETE FROM reports WHERE target_type='post' AND target_id=?").bind(id),
        env.DB.prepare("DELETE FROM posts WHERE id=?").bind(id),
      ]);
    } else {
      await env.DB.batch([
        env.DB.prepare("DELETE FROM reports WHERE target_type='comment' AND target_id=?").bind(id),
        env.DB.prepare("DELETE FROM comments WHERE id=?").bind(id),
      ]);
    }
    await log(env, user.id, "delete_" + table, String(id), ip);
    return json({ ok: true });
  }

  /* --- admin --- */
  if (path.startsWith("/api/admin/")) {
    const e = needAdmin();
    if (e) return e;

    if (method === "GET" && path === "/api/admin/users") {
      const rows = await env.DB.prepare(
        `SELECT u.id,u.username,u.student_no,u.real_name,u.role,u.suspended,u.created_at,
          (SELECT COUNT(*) FROM posts p WHERE p.user_id=u.id) posts,
          (SELECT COUNT(*) FROM comments c WHERE c.user_id=u.id) comments,
          (SELECT COUNT(*) FROM scores s WHERE s.user_id=u.id) scores
         FROM users u ORDER BY u.id DESC LIMIT 1000`
      ).all();
      return json({ users: rows.results });
    }

    if (method === "POST" && path === "/api/admin/suspend") {
      const b = await readBody(req);
      const t = await env.DB.prepare("SELECT id,role FROM users WHERE id=?").bind(Number(b.userId)).first();
      if (!t) return err("회원을 찾을 수 없어요.", 404);
      if (t.role === "admin") return err("관리자 계정은 정지할 수 없어요.");
      const flag = b.suspended ? 1 : 0;
      await env.DB.prepare("UPDATE users SET suspended=? WHERE id=?").bind(flag, t.id).run();
      if (flag) await env.DB.prepare("DELETE FROM sessions WHERE user_id=?").bind(t.id).run();
      await log(env, user.id, flag ? "admin_suspend" : "admin_unsuspend", String(t.id), ip);
      return json({ ok: true });
    }

    if (method === "POST" && path === "/api/admin/resetpw") {
      const b = await readBody(req);
      const np = String(b.newPassword || "");
      if (np.length < 6 || np.length > 64) return err("새 비밀번호는 6~64자예요.");
      const t = await env.DB.prepare("SELECT id,role FROM users WHERE id=?").bind(Number(b.userId)).first();
      if (!t || t.role === "admin") return err("대상을 찾을 수 없어요.", 404);
      const salt = randHex(16);
      await env.DB.batch([
        env.DB.prepare("UPDATE users SET pw_hash=?, salt=? WHERE id=?").bind(await hashPw(np, salt), salt, t.id),
        env.DB.prepare("DELETE FROM sessions WHERE user_id=?").bind(t.id),
      ]);
      await log(env, user.id, "admin_resetpw", String(t.id), ip);
      return json({ ok: true });
    }

    if (method === "GET" && path === "/api/admin/logs") {
      const uid = url.searchParams.get("user");
      const action = url.searchParams.get("action");
      let sql = "SELECT l.id,l.user_id,u.username,l.action,l.detail,l.ip_hash,l.created_at FROM logs l LEFT JOIN users u ON u.id=l.user_id WHERE 1=1";
      const args = [];
      if (uid) { sql += " AND l.user_id=?"; args.push(Number(uid)); }
      if (action) { sql += " AND l.action=?"; args.push(action); }
      sql += " ORDER BY l.id DESC LIMIT 200";
      const rows = await env.DB.prepare(sql).bind(...args).all();
      return json({ logs: rows.results });
    }

    if (method === "GET" && path === "/api/admin/scores") {
      const sub = SUBJECT_MAP[url.searchParams.get("subject")];
      if (!sub) return err("과목을 찾을 수 없어요.", 404);
      const rows = await env.DB.prepare(
        "SELECT s.id,s.score,s.user_id,u.username,s.created_at FROM scores s LEFT JOIN users u ON u.id=s.user_id WHERE s.subject_id=? ORDER BY s.score DESC LIMIT 1000"
      ).bind(sub.id).all();
      return json({ scores: rows.results });
    }

    if (method === "POST" && path === "/api/admin/delscore") {
      const b = await readBody(req);
      await env.DB.prepare("DELETE FROM scores WHERE id=?").bind(Number(b.id)).run();
      await log(env, user.id, "admin_delscore", String(b.id), ip);
      return json({ ok: true });
    }

    if (method === "POST" && path === "/api/admin/hide") {
      const b = await readBody(req);
      const table = b.type === "comment" ? "comments" : b.type === "post" ? "posts" : null;
      if (!table) return err("잘못된 요청이에요.");
      await env.DB.prepare(`UPDATE ${table} SET hidden=? WHERE id=?`).bind(b.hidden ? 1 : 0, Number(b.id)).run();
      if (!b.hidden) await env.DB.prepare("DELETE FROM reports WHERE target_type=? AND target_id=?").bind(b.type, Number(b.id)).run();
      await log(env, user.id, b.hidden ? "admin_hide" : "admin_unhide", `${b.type}:${b.id}`, ip);
      return json({ ok: true });
    }
  }

  return err("찾을 수 없어요.", 404);
}
