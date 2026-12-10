// 신일고 등급컷(신일컷) 프론트엔드 전체 UI
export default `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>신일고등학교 신일컷 · 2026-2학기 예상 등급컷</title>
<style>
:root{
  --bg:#f4f7f5;
  --card:#ffffff;
  --ink:#18241d;
  --sub:#5c6e63;
  --line:#dce6df;
  --pri:#136f3a;       /* 신일고 시그니처 딥그린 */
  --pri-dark:#0d522a;
  --pri-soft:#e6f4ec;  /* 은은한 연두빛 배경 */
  --lime:#65a30d;      /* 포인트 연두 */
  --lime-soft:#f0fdf4;
  --bad:#d9480f;
  --ok:#15803d;
}
@media (prefers-color-scheme:dark){
  :root{
    --bg:#101713;
    --card:#17211b;
    --ink:#e6efe9;
    --sub:#94a89c;
    --line:#26352c;
    --pri:#2ea05b;
    --pri-dark:#218247;
    --pri-soft:#1b2e23;
    --lime:#84cc16;
    --lime-soft:#1a2b1e;
    --bad:#ff8a5c;
    --ok:#4ade80;
  }
}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif}
header{position:sticky;top:0;z-index:10;background:var(--card);border-bottom:1px solid var(--line);padding:10px 16px}
.head-inner{max-width:860px;margin:0 auto;display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.brand{display:flex;align-items:center;gap:8px;cursor:pointer;text-decoration:none;color:inherit;user-select:none}
.brand:hover{opacity:.88}
.brand-title{font-weight:800;font-size:17px;letter-spacing:-0.4px;display:flex;align-items:center;gap:6px}
.brand-sub{font-size:12px;font-weight:700;color:var(--pri);background:var(--pri-soft);padding:2px 8px;border-radius:999px}
.live-pill{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;color:var(--pri);background:var(--pri-soft);border:1px solid var(--line);padding:3px 9px;border-radius:999px}
.live-dot{width:7px;height:7px;border-radius:50%;background:#22c55e;box-shadow:0 0 0 3px rgba(34,197,94,.22);animation:pulse 1.8s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.45}}
main{max-width:860px;margin:0 auto;padding:14px 16px 90px}
.banner{background:linear-gradient(120deg,#0f5c30 0%,#188044 65%,#54a832 100%);color:#fff;border-radius:16px;padding:18px 20px;margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:12px;box-shadow:0 6px 18px rgba(19,111,58,.14)}
.banner h2{margin:4px 0;font-size:20px;letter-spacing:-0.4px}
.banner p{margin:0;font-size:13px;opacity:.92}
.banner-tag{display:inline-block;font-size:11px;font-weight:700;background:rgba(255,255,255,.18);padding:2px 9px;border-radius:999px}
.tabs{display:flex;gap:6px;margin:8px 0 12px;overflow-x:auto;padding-bottom:2px}
.tabs button,.btn{border:1px solid var(--line);background:var(--card);color:var(--ink);padding:8px 14px;border-radius:999px;font:inherit;font-weight:600;cursor:pointer;white-space:nowrap;transition:.15s}
.tabs button.on,.btn.pri{background:var(--pri);border-color:var(--pri);color:#fff}
.btn.pri:hover{background:var(--pri-dark)}
.btn.lime{background:var(--pri-soft);border-color:var(--pri);color:var(--pri)}
.btn.sm{padding:5px 11px;font-size:13px}
.btn.danger{color:var(--bad);border-color:var(--bad)}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:15px;margin-bottom:11px}
.card.highlight{border:1.5px solid var(--pri);background:linear-gradient(180deg,var(--lime-soft) 0%,var(--card) 100%)}
.row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.grow{flex:1;min-width:0}
.muted{color:var(--sub);font-size:13px}
.item{cursor:pointer;transition:transform .1s,border-color .15s}
.item:hover{border-color:var(--pri)}
.item:active{background:var(--pri-soft)}
input,select,textarea{width:100%;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);font:inherit;margin:4px 0}
textarea{min-height:110px;resize:vertical}
label{font-size:13px;color:var(--sub);font-weight:600}
.cuts{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:10px 0}
.cut{border:1px solid var(--line);background:var(--lime-soft);border-radius:10px;padding:8px 2px;text-align:center}
.cut b{display:block;font-size:12px;color:var(--sub);font-weight:600}
.cut span{font-size:18px;font-weight:800;color:var(--pri)}
.badge{display:inline-block;padding:2px 8px;border-radius:999px;font-size:12px;font-weight:600;background:var(--pri-soft);color:var(--pri)}
.badge.bad{background:transparent;color:var(--bad);border:1px solid var(--bad)}
.badge.lime{background:#ecfccb;color:#3f6212}
.diff-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:8px}
.diff-btn{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:10px;padding:8px 4px;text-align:center;cursor:pointer;font-size:12px;transition:.15s}
.diff-btn.on{border-color:var(--pri);background:var(--pri-soft);color:var(--pri);font-weight:700}
.diff-btn b{display:block;font-size:13px;margin-bottom:2px}
.diff-bar-wrap{margin-top:8px;display:flex;flex-direction:column;gap:5px}
.diff-row{display:flex;align-items:center;gap:8px;font-size:12px}
.diff-track{flex:1;height:8px;background:var(--line);border-radius:999px;overflow:hidden}
.diff-fill{height:100%;background:linear-gradient(90deg,var(--pri),var(--lime));border-radius:999px}
.rx-bar{display:flex;gap:6px;margin-top:10px;flex-wrap:wrap}
.rx-btn{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:999px;padding:5px 11px;font-size:13px;cursor:pointer;display:inline-flex;align-items:center;gap:4px}
.rx-btn.on{border-color:var(--pri);background:var(--pri-soft);color:var(--pri);font-weight:700}
.ans-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:10px 0}
@media (max-width:520px){.ans-grid{grid-template-columns:repeat(3,1fr)}.cuts{grid-template-columns:repeat(3,1fr)}}
.ans-cell{border:1px solid var(--line);border-radius:10px;padding:6px 8px;background:var(--bg)}
.ans-cell span{font-size:11px;color:var(--sub);font-weight:700;display:block}
.ans-cell input{margin:2px 0 0;padding:6px;text-align:center;font-weight:700}
.modal{position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px;z-index:30}
.modal>div{background:var(--card);width:100%;max-width:480px;border-radius:18px;padding:20px;max-height:90vh;overflow:auto;box-shadow:0 16px 40px rgba(0,0,0,.22)}
.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#133320;color:#fff;padding:10px 18px;border-radius:10px;z-index:40;font-size:14px;font-weight:600;box-shadow:0 6px 20px rgba(0,0,0,.2)}
table{width:100%;border-collapse:collapse;font-size:13px}
td,th{border-bottom:1px solid var(--line);padding:7px 4px;text-align:left;vertical-align:top}
pre{white-space:pre-wrap;word-break:break-word;font:inherit;margin:8px 0}
.stat-mini{display:flex;gap:10px;flex-wrap:wrap;font-size:12px;color:var(--sub);margin-top:4px}
.stat-mini b{color:var(--ink)}
</style>
</head>
<body>
<header>
  <div class="head-inner">
    <div class="brand" id="homeLogo" title="홈으로 이동">
      <img src="data:image/png;base64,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" alt="학교법인 신일학원 자율형사립고 신일고등학교" style="height:34px;width:auto;object-fit:contain;border-radius:6px;background:#fff;padding:2px 6px">
      <span class="brand-sub">신일컷</span>
    </div>
    <span class="live-pill"><i class="live-dot"></i><span id="onlineCnt">실시간 접속자 확인중</span></span>
    <div class="grow"></div>
    <button class="btn sm lime" id="quickAnswerBtn">📝 내 답안 올리기</button>
    <button class="btn sm" id="authBtn">로그인 / 가입</button>
  </div>
</header>

<main>
  <div class="banner">
    <div>
      <span class="banner-tag">● 2026학년도 2학기 기말고사</span>
      <h2>신일고 예상 등급컷 · 신일컷</h2>
      <p>가채점 점수 및 내 답안 자동 채점으로 실시간 예상 등급컷을 확인하세요.</p>
    </div>
    <button class="btn sm" style="background:#fff;color:#0f5c30;border:none;font-weight:800" id="bannerAnswerBtn">내 답안 올리기 →</button>
  </div>

  <div class="tabs" id="gradeTabs"></div>
  <div class="tabs" id="mainTabs"></div>
  <div id="view"></div>
</main>

<script>
"use strict";
const $ = (s) => document.querySelector(s);
function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (k === "class") e.className = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) e.setAttribute(k, v === true ? "" : v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c)));
  return e;
}
function toast(msg) {
  const t = h("div", { class: "toast" }, msg);
  document.body.append(t);
  setTimeout(() => t.remove(), 2800);
}
async function api(path, method = "GET", body) {
  const r = await fetch(path, {
    method,
    headers: { "x-requested-with": "fetch", ...(body ? { "content-type": "application/json" } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || "요청에 실패했어요.");
  return data;
}
const fmtTime = (s) => new Date(s * 1000).toLocaleString("ko-KR", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" });
const fmtNum = (x) => (x == null ? "-" : Number.isInteger(x) ? String(x) : x.toFixed(2).replace(/0+$/, "").replace(/\.$/, ""));
let deviceId = localStorage.getItem("did");
if (!deviceId) { deviceId = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now()); localStorage.setItem("did", deviceId); }

const DIFF_LABELS = {
  1: { emoji: "😄", text: "매우 쉬움" },
  2: { emoji: "🙂", text: "쉬움" },
  3: { emoji: "😐", text: "보통" },
  4: { emoji: "😓", text: "어려움" },
  5: { emoji: "😱", text: "겁나 어려움" },
};

/* ---------- state ---------- */
const S = {
  me: null,
  subjects: {},
  open: [2],
  grade: 2,
  tab: "score",
  subject: null,
  mode: "all",
  cat: "free",
  post: null,
  adminTab: "today",
  adminSubject: null,
};

function goHome() {
  S.grade = 2;
  S.tab = "score";
  S.subject = null;
  S.post = null;
  render();
}
$("#homeLogo").onclick = goHome;

/* ---------- 실시간 접속자 하트비트 ---------- */
async function pingOnline() {
  try {
    const d = await api("/api/ping", "POST", { visitorId: deviceId });
    $("#onlineCnt").textContent = `실시간 접속 ${d.online}명`;
  } catch {
    $("#onlineCnt").textContent = "실시간 접속 중";
  }
}
pingOnline();
setInterval(pingOnline, 30000);

/* ---------- 알림 모달 (첫 방문 홍보 & 자동 채점 완료 알림) ---------- */
function modal(title, ...kids) {
  const wrap = h("div", { class: "modal", onclick: (e) => { if (e.target === wrap) wrap.remove(); } },
    h("div", {}, h("h3", { style: "margin-top:0;color:var(--pri)" }, title), ...kids));
  document.body.append(wrap);
  return { close: () => wrap.remove() };
}

function showPromoModalIfFirstVisit() {
  if (sessionStorage.getItem("shinilcut_promo_seen")) return;
  sessionStorage.setItem("shinilcut_promo_seen", "1");
  const m = modal("📢 신일컷 '내 답안 올리기' 기능을 이용해 보세요!",
    h("p", {}, "시험 직후 내가 고른 객관식 답안만 입력해 두면, 관리자가 정답을 등록하는 순간 자동으로 채점되어 내 점수와 예상 등급컷에 즉시 반영됩니다!"),
    h("div", { class: "card", style: "background:var(--lime-soft)" },
      h("b", { style: "color:var(--pri)" }, "✨ 내 답안 올리기 장점"),
      h("ul", { style: "margin:6px 0 0;padding-left:18px;font-size:13px" },
        h("li", {}, "번거롭게 직접 채점하고 합산할 필요 없이 자동 채점"),
        h("li", {}, "정답이 공개되면 내 점수가 등급컷 시스템에 자동 기입 & 알림 발송"),
        h("li", {}, "로그인 인증 점수로 반영되어 등급컷 신뢰도 상승"))),
    h("div", { class: "row", style: "margin-top:12px" },
      h("button", { class: "btn pri grow", onclick: () => { m.close(); handleAnswerUploadEntry(); } }, "지금 내 답안 올리기"),
      h("button", { class: "btn", onclick: () => m.close() }, "닫기")));
}

function showAutoGradedNotifications(notifs) {
  if (!notifs || !notifs.length) return;
  const m = modal("🎉 제출한 답안이 자동 채점되었습니다!",
    h("p", {}, "관리자가 정답지를 등록하여 회원님의 답안이 자동 채점되고 예상 등급컷 시스템에도 자동 반영되었어요."),
    ...notifs.map((n) => h("div", { class: "card highlight" },
      h("b", {}, `${n.subjectName} : ${fmtNum(n.score)}점`),
      h("div", { class: "muted" }, "예상 등급컷 통계에 자동 기입 완료"))),
    h("button", { class: "btn pri", style: "width:100%;margin-top:8px", onclick: async () => {
      await api("/api/notifications/ack", "POST", {});
      m.close();
      render();
    } }, "확인 및 등급컷 보러가기"));
}

/* ---------- 내 답안 올리기 진입 & 모달 ---------- */
function handleAnswerUploadEntry(defaultSubjectId) {
  if (!S.me) {
    const m = modal("🔒 로그인이 필요한 시스템입니다",
      h("p", {}, "'내 답안 올리기(자동 채점)'는 회원 전용 기능입니다. 로그인 후 이용해 주세요!"),
      h("div", { class: "card", style: "background:var(--lime-soft)" },
        h("b", { style: "color:var(--pri)" }, "💡 로그인하고 내 답안을 올리면 좋은 점"),
        h("ul", { style: "margin:6px 0 0;padding-left:18px;font-size:13px" },
          h("li", {}, "문항별 내 답안을 저장해 두고 언제든 수정 가능"),
          h("li", {}, "관리자 정답 입력 시 자동 채점 후 예상 등급컷에 자동 기입"),
          h("li", {}, "채점 완료 시 사이트 접속 즉시 점수 알림 제공"))),
      h("div", { class: "row", style: "margin-top:12px" },
        h("button", { class: "btn pri grow", onclick: () => { m.close(); openAuth(); } }, "로그인 / 회원가입 하기"),
        h("button", { class: "btn", onclick: () => m.close() }, "닫기")));
    return;
  }
  openAnswerUploadModal(defaultSubjectId);
}
$("#quickAnswerBtn").onclick = () => handleAnswerUploadEntry(S.subject);
$("#bannerAnswerBtn").onclick = () => handleAnswerUploadEntry(S.subject);

async function openAnswerUploadModal(defaultSubjectId) {
  const gradedSubs = allSubjects().filter((s) => s.graded);
  let curSubId = defaultSubjectId && gradedSubs.some((s) => s.id === defaultSubjectId) ? defaultSubjectId : gradedSubs[0].id;
  let qCount = 25;
  let answers = {};

  const root = h("div", {});
  const m = modal("📝 내 답안 올리기 (자동 채점)", root);

  async function loadSaved() {
    try {
      const d = await api("/api/my-answers?subject=" + curSubId);
      answers = d.saved?.answers || {};
      const keys = Object.keys(answers).map(Number).filter((n) => !isNaN(n));
      if (keys.length) qCount = Math.max(25, ...keys);
      draw(d.hasAnswerKey, d.saved?.gradedScore);
    } catch {
      draw(false, null);
    }
  }

  function draw(hasKey, gradedScore) {
    const sel = h("select", { onchange: (e) => { curSubId = e.target.value; answers = {}; loadSaved(); } },
      ...gradedSubs.map((s) => h("option", { value: s.id }, s.name)));
    sel.value = curSubId;

    const grid = h("div", { class: "ans-grid" });
    for (let i = 1; i <= qCount; i++) {
      const inp = h("input", {
        value: answers[i] || "",
        placeholder: "-",
        maxlength: "10",
        oninput: (e) => { answers[i] = e.target.value.trim(); },
      });
      grid.append(h("div", { class: "ans-cell" }, h("span", {}, i + "번"), inp));
    }

    root.replaceChildren(
      h("label", {}, "과목 선택"),
      sel,
      hasKey
        ? h("div", { class: "badge", style: "margin:6px 0" }, "✅ 관리자 정답지 등록됨 · 제출 즉시 자동 채점됩니다")
        : h("div", { class: "badge lime", style: "margin:6px 0" }, "⏳ 정답지 대기중 · 관리자 정답 등록 시 자동 채점 후 알림을 드립니다"),
      gradedScore != null ? h("div", { class: "card highlight" }, h("b", {}, `현재 자동 채점 점수: ${fmtNum(gradedScore)}점 (등급컷 반영됨)`)) : null,
      h("div", { class: "row", style: "justify-content:space-between;margin-top:6px" },
        h("span", { class: "muted" }, "문항별 답안 입력 (객관식 번호 또는 단답)"),
        h("button", { class: "btn sm", onclick: () => { qCount += 5; draw(hasKey, gradedScore); } }, "+ 5문항 추가")),
      grid,
      h("button", { class: "btn pri", style: "width:100%;margin-top:8px", onclick: async () => {
        try {
          const r = await api("/api/my-answers", "POST", { subjectId: curSubId, answers });
          m.close();
          if (r.autoGradedScore != null) {
            const alertM = modal("🎉 자동 채점 및 등급컷 반영 완료!",
              h("p", {}, `제출하신 답안이 즉시 채점되어 ${fmtNum(r.autoGradedScore)}점으로 예상 등급컷 시스템에 자동 기입되었습니다!`),
              h("button", { class: "btn pri", style: "width:100%", onclick: () => { alertM.close(); S.subject = curSubId; S.tab = "score"; render(); } }, "과목 등급컷 확인하기"));
          } else {
            toast("내 답안을 저장했어요! 관리자 정답 입력 시 자동 채점 후 알려드릴게요.");
            render();
          }
        } catch (e) { toast(e.message); }
      } }, "내 답안 저장하기")
    );
  }
  loadSaved();
}

/* ---------- boot ---------- */
async function boot() {
  const [subs, me] = await Promise.all([api("/api/subjects"), api("/api/me")]);
  S.subjects = subs.subjects;
  S.open = subs.open;
  S.me = me.me;
  render();
  if (me.notifications && me.notifications.length > 0) {
    showAutoGradedNotifications(me.notifications);
  } else {
    showPromoModalIfFirstVisit();
  }
}
function allSubjects() { return S.subjects[2] || []; }
function subjName(id) { return (allSubjects().find((s) => s.id === id) || {}).name || id; }

/* ---------- chrome ---------- */
function renderChrome() {
  const ab = $("#authBtn");
  ab.textContent = S.me ? `${S.me.nick}` : "로그인 / 가입";
  ab.onclick = S.me ? openAccount : openAuth;

  const gt = $("#gradeTabs");
  gt.replaceChildren(
    h("button", { class: S.grade === 2 ? "on" : "", onclick: () => { S.grade = 2; render(); } }, "2학년"),
    h("button", { class: S.grade === 3 ? "on" : "", onclick: () => { S.grade = 3; render(); } }, "3학년 (오픈 예정)")
  );

  const mt = $("#mainTabs");
  mt.replaceChildren(
    h("button", { class: S.tab === "score" ? "on" : "", onclick: () => { S.tab = "score"; S.subject = null; render(); } }, "등급컷 대시보드"),
    h("button", { class: S.tab === "community" ? "on" : "", onclick: () => { S.tab = "community"; S.post = null; render(); } }, "커뮤니티"),
    S.me?.role === "admin" ? h("button", { class: S.tab === "admin" ? "on" : "", onclick: () => { S.tab = "admin"; render(); } }, "관리자") : null
  );
  mt.style.display = S.grade === 2 ? "flex" : "none";
}

function render() {
  renderChrome();
  const v = $("#view");
  v.replaceChildren();
  if (S.grade === 3) {
    v.append(h("div", { class: "card" }, h("b", {}, "3학년 등급컷은 오픈 예정이에요."), h("p", { class: "muted" }, "3학년 평가 계획이 확정되면 열릴 예정입니다.")));
    return;
  }
  if (S.tab === "score") return S.subject ? renderSubject(v) : renderScoreList(v);
  if (S.tab === "community") return S.post ? renderPost(v) : renderBoard(v);
  if (S.tab === "admin") return renderAdmin(v);
}

/* ---------- 오늘의 시험 카드 ---------- */
async function renderTodayExams(container) {
  let todayData = { exams: [] };
  try { todayData = await api("/api/today"); } catch {}
  const exams = todayData.exams || [];
  if (!exams.length && S.me?.role !== "admin") return;

  const box = h("div", { class: "card highlight" },
    h("div", { class: "row", style: "justify-content:space-between;margin-bottom:8px" },
      h("div", {},
        h("span", { class: "muted", style: "font-weight:700;color:var(--pri)" }, "📅 오늘의 시험"),
        h("h3", { style: "margin:2px 0 0;font-size:17px" }, "실시간 시험 과목 현황")),
      S.me?.role === "admin"
        ? h("button", { class: "btn sm lime", onclick: () => { S.tab = "admin"; S.adminTab = "today"; render(); } }, "⚙️ 오늘 시험 조정")
        : null)
  );

  if (!exams.length) {
    box.append(h("p", { class: "muted" }, "등록된 오늘의 시험이 없습니다. '오늘 시험 조정'에서 과목을 추가해 주세요."));
  } else {
    for (const ex of exams) {
      const st = ex.stats;
      const diffTxt = ex.topDifficulty ? `${DIFF_LABELS[ex.topDifficulty.level].emoji} ${DIFF_LABELS[ex.topDifficulty.level].text} (${ex.topDifficulty.count}표)` : "투표 대기중";
      box.append(h("div", {
        class: "card item",
        style: "margin-bottom:8px",
        onclick: () => { S.subject = ex.subjectId; render(); }
      },
        h("div", { class: "row" },
          h("b", { style: "font-size:16px" }, ex.subjectName),
          h("span", { class: "badge" }, ex.period),
          h("span", { class: "badge lime" }, ex.status),
          h("div", { class: "grow" }),
          h("span", { class: "muted" }, `점수 입력 ${st.n}명`)),
        h("div", { class: "cuts" },
          ...[0, 1, 2, 3].map((i) => h("div", { class: "cut" }, h("b", {}, (i + 1) + "컷"), h("span", {}, fmtNum(st.cuts[i])))),
          h("div", { class: "cut" }, h("b", {}, "평균"), h("span", {}, fmtNum(st.avg)))),
        h("div", { class: "row", style: "justify-content:space-between;font-size:12px;color:var(--sub)" },
          h("span", {}, `최고 ${fmtNum(st.max)}점 · 최저 ${fmtNum(st.min)}점`),
          h("span", {}, `체감 난이도: ${diffTxt}`))));
    }
  }
  container.append(box);
}

/* ---------- 등급컷 메인 목록 (과목별 최저/최고 & 난이도 투표 포함) ---------- */
async function renderScoreList(v) {
  await renderTodayExams(v);

  v.append(h("p", { class: "muted" }, "과목을 눌러 점수를 입력하고 상세 등급컷과 난이도 투표를 확인하세요. (5등급제 상대평가: 상위 10% · 34% · 66% · 90%)"));
  let sum = {};
  let diffAll = {};
  try {
    const res = await api("/api/summary");
    sum = res.summary || {};
    diffAll = res.difficulty || {};
  } catch {}

  for (const s of allSubjects()) {
    const info = sum[s.id];
    const dInfo = diffAll[s.id];
    let topDiffText = "난이도 투표 없음";
    if (dInfo && dInfo.total > 0) {
      let bestLv = 3, bestCnt = -1;
      for (let lv = 1; lv <= 5; lv++) {
        if ((dInfo.counts[lv] || 0) > bestCnt) { bestCnt = dInfo.counts[lv]; bestLv = lv; }
      }
      topDiffText = `${DIFF_LABELS[bestLv].emoji} ${DIFF_LABELS[bestLv].text} (${dInfo.total}명 참여)`;
    }

    const card = h("div", {
      class: "card item",
      onclick: () => {
        if (!s.graded) return toast("석차등급이 없는 비석차 과목이라 집계하지 않아요.");
        S.subject = s.id;
        render();
      }
    },
      h("div", { class: "row" },
        h("div", { class: "grow" },
          h("b", { style: "font-size:16px" }, s.name), " ",
          h("span", { class: "muted" }, s.credits + "학점")),
        s.graded
          ? h("span", { class: "badge" }, info ? `${info.n}명 참여` : "입력 대기")
          : h("span", { class: "badge lime" }, "비석차")),
      s.graded ? h("div", { class: "stat-mini" },
        h("span", {}, "평균 ", h("b", {}, info ? fmtNum(info.avg) + "점" : "-")),
        h("span", {}, "· 최고 ", h("b", {}, info ? fmtNum(info.max) + "점" : "-")),
        h("span", {}, "· 최저 ", h("b", {}, info ? fmtNum(info.min) + "점" : "-")),
        h("span", {}, "· 체감 난이도: ", h("b", {}, topDiffText))
      ) : null
    );

    // 과목 카드 바로 아래 빠른 5단계 난이도 투표 버튼 배치
    if (s.graded) {
      const quickVoteRow = h("div", {
        class: "row",
        style: "margin-top:8px;padding-top:8px;border-top:1px dashed var(--line);gap:4px",
        onclick: (e) => e.stopPropagation()
      },
        h("span", { class: "muted", style: "font-size:12px;margin-right:4px" }, "난이도 투표:"),
        ...[1, 2, 3, 4, 5].map((lv) => h("button", {
          class: "btn sm",
          style: "padding:3px 8px;font-size:12px",
          onclick: async () => {
            try {
              await api("/api/difficulty", "POST", { subjectId: s.id, level: lv, deviceId });
              toast(`${s.name} 체감 난이도 '${DIFF_LABELS[lv].text}' 투표 완료!`);
              renderScoreList(v.replaceChildren() || v);
            } catch (err) { toast(err.message); }
          }
        }, `${DIFF_LABELS[lv].emoji} ${DIFF_LABELS[lv].text}`))
      );
      card.append(quickVoteRow);
    }

    v.append(card);
  }
}

/* ---------- 과목 상세 화면 (등급컷 + 최저/최고 + 5단계 난이도 투표 + 점수/답안 입력) ---------- */
async function renderSubject(v) {
  const sub = allSubjects().find((s) => s.id === S.subject);
  v.append(h("button", { class: "btn sm", onclick: () => { S.subject = null; render(); } }, "← 과목 목록"));
  const box = h("div", {});
  v.append(box);

  async function load() {
    let d;
    try { d = await api(`/api/stats?subject=${sub.id}&mode=${S.mode}&deviceId=${encodeURIComponent(deviceId)}`); }
    catch (e) { box.replaceChildren(h("p", {}, e.message)); return; }
    const st = d.stats;
    const diff = d.difficulty || { counts: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }, total: 0, mine: null };

    box.replaceChildren(
      h("div", { class: "row", style: "margin:12px 0 6px;justify-content:space-between" },
        h("h2", { style: "margin:0" }, sub.name, " ", h("span", { class: "muted" }, sub.credits + "학점")),
        h("button", { class: "btn sm lime", onclick: () => handleAnswerUploadEntry(sub.id) }, "📝 내 답안 올리기 (자동 채점)")),
      h("div", { class: "row" },
        h("button", { class: "btn sm " + (S.mode === "all" ? "pri" : ""), onclick: () => { S.mode = "all"; load(); } }, "전체"),
        h("button", { class: "btn sm " + (S.mode === "verified" ? "pri" : ""), onclick: () => { S.mode = "verified"; load(); } }, "로그인 인증만")),

      // 예상 등급컷 & 최저/최고 통계 카드
      h("div", { class: "card", style: "margin-top:10px" },
        h("div", { class: "row" },
          h("div", { class: "grow" }, h("span", { class: "muted" }, "입력 인원"), h("div", { style: "font-size:21px;font-weight:800" }, st.n + "명")),
          h("div", { class: "grow" }, h("span", { class: "muted" }, "평균"), h("div", { style: "font-size:21px;font-weight:800" }, fmtNum(st.avg))),
          h("div", { class: "grow" }, h("span", { class: "muted" }, "최고점"), h("div", { style: "font-size:20px;font-weight:800;color:var(--pri)" }, fmtNum(st.max))),
          h("div", { class: "grow" }, h("span", { class: "muted" }, "최저점"), h("div", { style: "font-size:20px;font-weight:800;color:var(--bad)" }, fmtNum(st.min)))),
        h("div", { class: "muted", style: "margin-top:4px" }, `로그인 인증 ${d.counts.verified}명 · 익명 ${d.counts.anon}명`),
        st.n === 0 ? h("p", { class: "muted" }, "아직 입력된 점수가 없어요. 첫 번째로 입력해 보세요!") : [
          h("div", { class: "cuts" },
            ...[0, 1, 2, 3].map((i) => h("div", { class: "cut" }, h("b", {}, (i + 1) + "등급"), h("span", {}, fmtNum(st.cuts[i])), h("b", {}, "이상"))),
            h("div", { class: "cut" }, h("b", {}, "5등급"), h("span", {}, "~"), h("b", {}, "나머지"))),
          !st.enough ? h("div", { class: "badge bad" }, "표본이 적어 참고용이에요 (10명 미만)") : null
        ]),

      d.myInfo ? h("div", { class: "card highlight" },
        h("b", { style: "font-size:16px" }, `내 점수 ${fmtNum(d.myInfo.score)}점 → 예상 ${d.myInfo.grade}등급`),
        h("div", { class: "muted" }, `${st.n}명 중 ${d.myInfo.rank}위`)) : null,

      // 직접 점수 입력 카드
      h("div", { class: "card" },
        h("label", {}, "내 점수 직접 입력 (학기 총점 100점 환산)"),
        h("input", { id: "sc", type: "number", inputmode: "decimal", min: "0", max: "100", step: "0.01", placeholder: "예: 87.5", value: d.mine ?? "" }),
        h("button", { class: "btn pri", style: "width:100%;margin-top:6px", onclick: async () => {
          const val = $("#sc").value;
          if (val === "") return toast("점수를 입력해 주세요.");
          try { await api("/api/scores", "POST", { subjectId: sub.id, score: Number(val), deviceId }); toast("저장했어요!"); load(); }
          catch (e) { toast(e.message); }
        } }, d.mine != null ? "점수 수정" : "점수 입력"),
        h("p", { class: "muted" }, S.me ? "로그인 상태라 인증 점수로 집계돼요. 과목당 1회, 수정 가능." : "비로그인 입력은 기기당 과목당 1회(수정 가능)예요.")),

      // 과목별 5단계 체감 난이도 투표 카드
      h("div", { class: "card" },
        h("div", { class: "row", style: "justify-content:space-between" },
          h("b", {}, "📊 체감 난이도 투표"),
          h("span", { class: "muted" }, `총 ${diff.total}명 참여`)),
        h("div", { class: "diff-grid" },
          ...[1, 2, 3, 4, 5].map((lv) => h("button", {
            class: "diff-btn " + (diff.mine === lv ? "on" : ""),
            onclick: async () => {
              try {
                await api("/api/difficulty", "POST", { subjectId: sub.id, level: lv, deviceId });
                toast(`'${DIFF_LABELS[lv].text}'에 투표했어요!`);
                load();
              } catch (e) { toast(e.message); }
            }
          }, h("b", {}, DIFF_LABELS[lv].emoji), DIFF_LABELS[lv].text))),
        h("div", { class: "diff-bar-wrap" },
          ...[1, 2, 3, 4, 5].map((lv) => {
            const cnt = diff.counts[lv] || 0;
            const pct = diff.total > 0 ? Math.round((cnt / diff.total) * 100) : 0;
            return h("div", { class: "diff-row" },
              h("span", { style: "width:76px" }, `${DIFF_LABELS[lv].emoji} ${DIFF_LABELS[lv].text}`),
              h("div", { class: "diff-track" }, h("div", { class: "diff-fill", style: `width:${pct}%` })),
              h("span", { style: "width:56px;text-align:right", class: "muted" }, `${cnt}표 (${pct}%)`));
          }))),

      S.me?.role === "admin" ? h("button", { class: "btn sm", onclick: () => { S.tab = "admin"; S.adminTab = "scores"; S.adminSubject = sub.id; render(); } }, "이 과목 점수 관리") : null
    );
  }
  load();
}

/* ---------- 커뮤니티 (게시물 반응 추가) ---------- */
async function renderBoard(v) {
  const sel = h("select", { onchange: (e) => { S.cat = e.target.value; render(); } },
    h("option", { value: "free" }, "자유게시판"), ...allSubjects().map((s) => h("option", { value: s.id }, s.name)));
  sel.value = S.cat;
  v.append(h("div", { class: "row" }, h("div", { class: "grow" }, sel),
    h("button", { class: "btn pri", onclick: () => (S.me ? openWrite() : (toast("로그인 후 글을 쓸 수 있어요."), openAuth())) }, "글쓰기")));
  v.append(h("p", { class: "muted" }, "서로 존중해 주세요. 신고가 3건 쌓이면 자동으로 숨겨지고, 반복되면 계정이 정지될 수 있어요."));
  let d;
  try { d = await api("/api/posts?category=" + S.cat); } catch (e) { return v.append(h("p", {}, e.message)); }
  if (!d.posts.length) v.append(h("div", { class: "card muted" }, "아직 글이 없어요. 첫 글을 남겨 보세요!"));
  for (const p of d.posts) v.append(h("div", { class: "card item", onclick: () => { S.post = p.id; render(); } },
    h("div", { class: "row" },
      h("b", { class: "grow" }, p.title, p.hidden ? h("span", { class: "badge bad" }, " 숨김") : null),
      p.likes ? h("span", { class: "badge lime" }, "👍 " + p.likes) : null,
      p.comments ? h("span", { class: "badge" }, "💬 " + p.comments) : null),
    h("div", { class: "muted" }, `${p.author} · ${fmtTime(p.createdAt)}${p.reports ? " · 신고 " + p.reports : ""}`)));
}

function openWrite() {
  const cat = h("select", {}, h("option", { value: "free" }, "자유게시판"), ...allSubjects().map((s) => h("option", { value: s.id }, s.name)));
  cat.value = S.cat;
  const title = h("input", { placeholder: "제목 (60자 이내)", maxlength: "60" });
  const body = h("textarea", { placeholder: "내용 (2000자 이내)", maxlength: "2000" });
  const m = modal("글쓰기", cat, title, body, h("button", { class: "btn pri", style: "width:100%", onclick: async () => {
    try { const r = await api("/api/posts", "POST", { category: cat.value, title: title.value, body: body.value }); S.cat = cat.value; S.post = r.id; m.close(); render(); }
    catch (e) { toast(e.message); }
  } }, "등록"));
}

async function renderPost(v) {
  v.append(h("button", { class: "btn sm", onclick: () => { S.post = null; render(); } }, "← 목록"));
  let d;
  try { d = await api("/api/posts/" + S.post); } catch (e) { return v.append(h("p", {}, e.message)); }
  const p = d.post, isAdmin = S.me?.role === "admin";
  const actions = (type, item) => h("span", {},
    S.me && !item.mine ? h("button", { class: "btn sm", style: "margin-left:6px", onclick: async () => { try { await api("/api/report", "POST", { type, id: item.id }); toast("신고했어요."); } catch (e) { toast(e.message); } } }, "신고") : null,
    item.mine || isAdmin ? h("button", { class: "btn sm danger", style: "margin-left:6px", onclick: async () => {
      if (!confirm("삭제할까요?")) return;
      try { await api(`/api/${type}s/${item.id}`, "DELETE"); if (type === "post") S.post = null; render(); } catch (e) { toast(e.message); }
    } }, "삭제") : null,
    isAdmin ? h("button", { class: "btn sm", style: "margin-left:6px", onclick: async () => { await api("/api/admin/hide", "POST", { type, id: item.id, hidden: !item.hidden }); render(); } }, item.hidden ? "숨김 해제" : "숨기기") : null);

  const rxBar = h("div", { class: "rx-bar" },
    ...["👍", "🔥", "😢", "👏"].map((emoji) => h("button", {
      class: "rx-btn " + ((p.myReactions || []).includes(emoji) ? "on" : ""),
      onclick: async () => {
        if (!S.me) return toast("로그인 후 반응을 남길 수 있어요.");
        try { await api("/api/posts/react", "POST", { postId: p.id, reaction: emoji }); render(); }
        catch (e) { toast(e.message); }
      }
    }, `${emoji} ${(p.reactions && p.reactions[emoji]) || 0}`)));

  v.append(h("div", { class: "card" },
    h("b", { style: "font-size:17px" }, p.title, p.hidden ? h("span", { class: "badge bad" }, " 숨김") : null),
    h("div", { class: "muted" }, `${p.author} · ${fmtTime(p.createdAt)} · ${p.category === "free" ? "자유" : subjName(p.category)}`, actions("post", p)),
    h("pre", {}, p.body),
    rxBar));

  v.append(h("b", {}, `댓글 ${d.comments.length}`));
  for (const c of d.comments) v.append(h("div", { class: "card" },
    h("div", { class: "muted" }, `${c.author} · ${fmtTime(c.createdAt)}${c.hidden ? " · 숨김" : ""}${c.reports ? " · 신고 " + c.reports : ""}`, actions("comment", c)),
    h("pre", {}, c.body)));
  const box = h("textarea", { placeholder: S.me ? "댓글을 입력하세요 (500자 이내)" : "로그인 후 댓글을 쓸 수 있어요", maxlength: "500", style: "min-height:70px" });
  v.append(h("div", { class: "card" }, box, h("button", { class: "btn pri", style: "width:100%", onclick: async () => {
    if (!S.me) return openAuth();
    try { await api("/api/comments", "POST", { postId: p.id, body: box.value }); render(); } catch (e) { toast(e.message); }
  } }, "댓글 등록")));
}

/* ---------- 계정 ---------- */
function openAuth() {
  let signup = false;
  const root = h("div", {});
  const m = modal("로그인 / 가입", root);
  function draw() {
    const u = h("input", { placeholder: "아이디 (영문 소문자·숫자·_ 4~20자)", autocapitalize: "none", autocomplete: "username" });
    const p = h("input", { type: "password", placeholder: "비밀번호 (6자 이상)", autocomplete: signup ? "new-password" : "current-password" });
    const sn = h("input", { placeholder: "학번 (숫자, 예: 20315)", inputmode: "numeric" });
    const rn = h("input", { placeholder: "이름" });
    const ag = h("input", { type: "checkbox", style: "width:auto;margin-right:6px" });
    root.replaceChildren(
      h("div", { class: "row" },
        h("button", { class: "btn sm " + (!signup ? "pri" : ""), onclick: () => { signup = false; draw(); } }, "로그인"),
        h("button", { class: "btn sm " + (signup ? "pri" : ""), onclick: () => { signup = true; draw(); } }, "가입")),
      u, p,
      signup ? [sn, rn,
        h("p", { class: "muted" }, "학번과 이름은 계정 신원 확인(도용·악성 이용 방지) 목적으로만 수집하며, 관리자만 열람할 수 있어요. 다른 학생에게는 '학생1234' 같은 익명 닉네임만 보여요."),
        h("label", { style: "display:flex;align-items:center" }, ag, "위 내용에 동의합니다")] : null,
      h("button", { class: "btn pri", style: "width:100%;margin-top:8px", onclick: async () => {
        try {
          const r = signup
            ? await api("/api/signup", "POST", { username: u.value, password: p.value, studentNo: sn.value, realName: rn.value, agree: ag.checked })
            : await api("/api/login", "POST", { username: u.value, password: p.value });
          S.me = r.me; m.close(); toast(signup ? "가입 완료!" : "로그인했어요.");
          const meRes = await api("/api/me");
          if (meRes.notifications?.length) showAutoGradedNotifications(meRes.notifications);
          render();
        } catch (e) { toast(e.message); }
      } }, signup ? "가입하기" : "로그인"));
  }
  draw();
}
function openAccount() {
  const o = h("input", { type: "password", placeholder: "현재 비밀번호" });
  const n = h("input", { type: "password", placeholder: "새 비밀번호 (6자 이상)" });
  const m = modal(`${S.me.nick} (${S.me.username})`,
    h("b", {}, "비밀번호 변경"), o, n,
    h("button", { class: "btn", style: "width:100%", onclick: async () => {
      try { await api("/api/me/password", "POST", { oldPassword: o.value, newPassword: n.value }); toast("변경했어요."); m.close(); } catch (e) { toast(e.message); }
    } }, "변경"),
    h("button", { class: "btn danger", style: "width:100%;margin-top:10px", onclick: async () => {
      await api("/api/logout", "POST", {}); S.me = null; S.tab = "score"; m.close(); render();
    } }, "로그아웃"));
}

/* ---------- 관리자 (오늘의 시험 조정 + 정답 등록/자동채점 + 회원 + 로그 + 점수) ---------- */
async function renderAdmin(v) {
  const tabs = [
    ["today", "오늘 시험 조정"],
    ["answers", "정답 등록(자동채점)"],
    ["users", "회원"],
    ["logs", "로그"],
    ["scores", "점수"],
  ];
  v.append(h("div", { class: "tabs" }, ...tabs.map(([k, l]) => h("button", { class: S.adminTab === k ? "on" : "", onclick: () => { S.adminTab = k; render(); } }, l))));

  try {
    if (S.adminTab === "today") {
      const sel = h("select", {}, ...allSubjects().filter((s) => s.graded).map((s) => h("option", { value: s.id }, s.name)));
      const per = h("input", { placeholder: "교시 (예: 1교시, 2교시)", value: "1교시" });
      const st = h("select", {}, h("option", { value: "진행중" }, "진행중"), h("option", { value: "종료" }, "종료"), h("option", { value: "예정" }, "예정"));
      v.append(h("div", { class: "card" },
        h("b", {}, "오늘의 시험 과목 추가"),
        h("div", { class: "row", style: "margin-top:6px" },
          h("div", { class: "grow" }, sel),
          h("div", { style: "width:100px" }, per),
          h("div", { style: "width:100px" }, st)),
        h("button", { class: "btn pri", style: "width:100%;margin-top:6px", onclick: async () => {
          try { await api("/api/admin/today", "POST", { subjectId: sel.value, period: per.value, status: st.value }); toast("추가했어요!"); render(); }
          catch (e) { toast(e.message); }
        } }, "오늘의 시험에 등록")));

      const d = await api("/api/today");
      for (const ex of d.exams) {
        v.append(h("div", { class: "card row" },
          h("div", { class: "grow" }, h("b", {}, ex.subjectName), " ", h("span", { class: "badge" }, ex.period), " ", h("span", { class: "badge lime" }, ex.status)),
          h("button", { class: "btn sm", onclick: async () => {
            const nextStatus = ex.status === "진행중" ? "종료" : "진행중";
            await api("/api/admin/today/update", "POST", { id: ex.id, period: ex.period, status: nextStatus });
            render();
          } }, "상태 전환"),
          h("button", { class: "btn sm danger", onclick: async () => {
            await api("/api/admin/today/" + ex.id, "DELETE");
            render();
          } }, "삭제")));
      }
    } else if (S.adminTab === "answers") {
      const gradedSubs = allSubjects().filter((s) => s.graded);
      const sel = h("select", { onchange: (e) => { S.adminSubject = e.target.value; render(); } },
        ...gradedSubs.map((s) => h("option", { value: s.id }, s.name)));
      sel.value = S.adminSubject || gradedSubs[0].id;
      S.adminSubject = sel.value;
      v.append(sel);

      const d = await api("/api/admin/answer-key?subject=" + S.adminSubject);
      let items = d.key.length ? d.key : Array.from({ length: 20 }, (_, i) => ({ q: i + 1, ans: "", pts: 5 }));

      const listBox = h("div", {});
      const drawKey = () => {
        listBox.replaceChildren(...items.map((it, idx) => h("div", { class: "row", style: "margin-bottom:4px" },
          h("b", { style: "width:46px" }, `${it.q}번`),
          h("input", { style: "width:90px", placeholder: "정답", value: it.ans, oninput: (e) => { items[idx].ans = e.target.value; } }),
          h("input", { style: "width:90px", type: "number", step: "0.1", placeholder: "배점", value: it.pts, oninput: (e) => { items[idx].pts = Number(e.target.value); } }),
          h("button", { class: "btn sm danger", onclick: () => { items.splice(idx, 1); drawKey(); } }, "삭제"))));
      };
      drawKey();

      v.append(h("div", { class: "card" },
        h("div", { class: "row", style: "justify-content:space-between;margin-bottom:8px" },
          h("b", {}, `정답지 입력 (현재 답안 제출 학생: ${d.submittedCount}명)`),
          h("button", { class: "btn sm", onclick: () => { items.push({ q: items.length + 1, ans: "", pts: 4 }); drawKey(); } }, "+ 문항 추가")),
        listBox,
        h("button", { class: "btn pri", style: "width:100%;margin-top:8px", onclick: async () => {
          try {
            const valid = items.filter((x) => String(x.ans).trim() !== "");
            const r = await api("/api/admin/answer-key", "POST", { subjectId: S.adminSubject, items: valid });
            toast(`정답 저장 완료! 기존 제출자 ${r.gradedUsers}명 자동 채점 및 등급컷 반영 완료.`);
            render();
          } catch (e) { toast(e.message); }
        } }, "정답 저장 및 제출 학생 일괄 자동 채점")));
    } else if (S.adminTab === "users") {
      const d = await api("/api/admin/users");
      const q = h("input", { placeholder: "아이디·학번·이름 검색" });
      const tb = h("div", {});
      const draw = () => {
        const t = q.value.trim();
        tb.replaceChildren(...d.users.filter((u) => !t || [u.username, u.student_no, u.real_name].some((x) => x.includes(t))).map((u) =>
          h("div", { class: "card" },
            h("div", { class: "row" }, h("b", { class: "grow" }, `${u.real_name} · ${u.student_no}`), u.suspended ? h("span", { class: "badge bad" }, "정지") : null, u.role === "admin" ? h("span", { class: "badge" }, "관리자") : null),
            h("div", { class: "muted" }, `@${u.username} · 가입 ${fmtTime(u.created_at)} · 글 ${u.posts} 댓글 ${u.comments} 점수 ${u.scores}`),
            u.role === "admin" ? null : h("div", { class: "row", style: "margin-top:6px" },
              h("button", { class: "btn sm " + (u.suspended ? "" : "danger"), onclick: async () => { await api("/api/admin/suspend", "POST", { userId: u.id, suspended: !u.suspended }); render(); } }, u.suspended ? "정지 해제" : "정지"),
              h("button", { class: "btn sm", onclick: async () => { const np = prompt("새 임시 비밀번호 (6자 이상)"); if (np) { try { await api("/api/admin/resetpw", "POST", { userId: u.id, newPassword: np }); toast("초기화했어요."); } catch (e) { toast(e.message); } } } }, "비번 초기화"),
              h("button", { class: "btn sm", onclick: () => { S.adminTab = "logs"; S.adminUser = u.id; render(); } }, "활동 로그")))));
      };
      q.oninput = draw; v.append(q, tb); draw();
    } else if (S.adminTab === "logs") {
      const d = await api("/api/admin/logs" + (S.adminUser ? "?user=" + S.adminUser : ""));
      if (S.adminUser) v.append(h("button", { class: "btn sm", onclick: () => { S.adminUser = null; render(); } }, "전체 로그 보기"));
      v.append(h("div", { class: "card" }, h("table", {}, h("tr", {}, h("th", {}, "시간"), h("th", {}, "계정"), h("th", {}, "행동"), h("th", {}, "IP")),
        ...d.logs.map((l) => h("tr", {}, h("td", {}, fmtTime(l.created_at)), h("td", {}, l.username || "-"), h("td", {}, l.action + (l.detail ? " " + l.detail : "")), h("td", { class: "muted" }, (l.ip_hash || "").slice(0, 6)))))));
    } else {
      const sel = h("select", { onchange: (e) => { S.adminSubject = e.target.value; render(); } }, ...allSubjects().filter((s) => s.graded).map((s) => h("option", { value: s.id }, s.name)));
      sel.value = S.adminSubject || allSubjects()[0].id; S.adminSubject = sel.value;
      v.append(sel);
      const d = await api("/api/admin/scores?subject=" + S.adminSubject);
      v.append(h("div", { class: "card" }, h("table", {}, h("tr", {}, h("th", {}, "점수"), h("th", {}, "구분"), h("th", {}, "방식"), h("th", {}, "시간"), h("th", {}, "")),
        ...d.scores.map((s) => h("tr", {}, h("td", {}, fmtNum(s.score)), h("td", {}, s.username ? "@" + s.username : "익명"), h("td", {}, s.source === "auto" ? "자동채점" : "직접입력"), h("td", {}, fmtTime(s.created_at)),
          h("td", {}, h("button", { class: "btn sm danger", onclick: async () => { await api("/api/admin/delscore", "POST", { id: s.id }); render(); } }, "삭제")))))));
    }
  } catch (e) { v.append(h("p", {}, e.message)); }
}

boot();
</script>
</body>
</html>
`;
