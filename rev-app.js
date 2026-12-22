/* ---------- state ---------- */
const KEY = "p6rev-v1";
let S = {};
try { S = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { S = {}; }
S.units = S.units || {};
S.writing = S.writing || {};
S.cert = S.cert || null;
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

const ALL_UNITS = UNITS.concat(UNITS2);
const app = document.getElementById("app");
const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}
function norm(s) {
  return String(s).toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").replace(/[.,!?;:]$/, "").trim();
}
function starsFor(id) {
  const u = S.units[id];
  if (!u || !u.total) return 0;
  const r = u.best / u.total;
  if (r >= 0.85) return 3;
  if (r >= 0.6) return 2;
  if (r > 0) return 1;
  return 0;
}
function starStr(n) { return "★★★".slice(0, n) + "☆☆☆".slice(0, 3 - n); }
function overall() {
  let got = 0, all = 0;
  ALL_UNITS.forEach(u => { got += (S.units[u.id] ? S.units[u.id].best : 0); all += u.quiz.length; });
  return all ? Math.round((got / all) * 100) : 0;
}
function totalStars() { return ALL_UNITS.reduce((s, u) => s + starsFor(u.id), 0); }

/* ---------- router ---------- */
let Q = null;
window.addEventListener("hashchange", route);
function go(h) { location.hash = h; }

function route() {
  const raw = (location.hash || "#home").slice(1);
  const p = raw.split("/");
  window.scrollTo(0, 0);
  if (p[0] === "home" || !p[0]) return renderHome();
  if (p[0] === "unit") return renderUnit(p[1], p[2] === "open");
  if (p[0] === "quiz") return startQuiz(p[1], parseInt(p[2] || "0", 10));
  if (p[0] === "writing") return p[1] ? renderWritingTask(p[1]) : renderWritingList();
  if (p[0] === "listening") return p[1] ? renderListeningSet(p[1]) : renderListeningList();
  if (p[0] === "cert") return renderCert(p[1] === "demo");
  return renderHome();
}

/* ---------- home ---------- */
function renderHome() {
  const pct = overall();
  const unitCards = ALL_UNITS.map(u => {
    const st = starsFor(u.id);
    return `<button class="card ${st ? "done" : ""}" data-go="unit/${u.id}">
      <span class="ico">${u.icon}</span>
      <span class="txt">
        <span class="t">${esc(u.title.replace(" – ", ": "))}</span>
        <span class="d">${esc(u.blurb)}</span>
        <span class="stars">${st ? starStr(st) : ""}</span>
      </span>
      <span class="go">›</span>
    </button>`;
  }).join("");

  app.innerHTML = `
  <header class="hero">
    <div class="brand">
      <div class="brand-badge">🎓</div>
      <div>
        <div class="brand-name">Mr. Mohammed Gamal</div>
        <div class="brand-sub">English Teacher</div>
      </div>
    </div>
    <h1>English Revision <span>6th Primary</span></h1>
    <span class="tag">First Term · 6 Units + Big Review</span>
    <div class="ar">مراجعة منهج اللغة الإنجليزية – الصف السادس الابتدائي – الترم الأول</div>
  </header>

  <div class="progress-card">
    <div class="progress-top"><span>My progress</span><span>${totalStars()} / 18 ★</span></div>
    <div class="bar"><i style="width:${pct}%"></i></div>
    <div class="hint" style="margin-top:7px">${pct === 0 ? "Start with Unit 1. You can do it! 💪" : pct < 50 ? "Great start! Keep going 🚀" : pct < 100 ? "You are doing really well! 🌟" : "You finished everything. Amazing! 🏆"}</div>
  </div>

  <div class="sec"><h2>🗺️ My revision map</h2><span class="ar">اختر وحدة وابدأ</span></div>
  <div class="cards">${unitCards}</div>

  <div class="sec"><h2>✏️ Skills &amp; fun</h2><span class="ar">مهارات وأنشطة</span></div>
  <div class="cards">
    <button class="card special" data-go="writing">
      <span class="ico">✍️</span>
      <span class="txt"><span class="t">Writing Skill</span><span class="d">5 paragraphs with model answers</span></span>
      <span class="go">›</span>
    </button>
    <button class="card special" data-go="listening">
      <span class="ico">🎧</span>
      <span class="txt"><span class="t">Listening Practice</span><span class="d">Listen and answer True or False</span></span>
      <span class="go">›</span>
    </button>
    <button class="card special" data-go="quiz/review">
      <span class="ico">🏆</span>
      <span class="txt"><span class="t">Big Review + Certificate</span><span class="d">10 questions from all the units</span></span>
      <span class="go">›</span>
    </button>
  </div>

  <div class="foot">
    <b>Mr. Mohammed Gamal</b><br>English – 6th Primary – First Term<br>
    <span class="ar">ذاكر شوية كل يوم، وهتوصل بسهولة 💚</span>
  </div>`;

  $$("[data-go]").forEach(b => b.addEventListener("click", () => go(b.dataset.go)));
}

/* ---------- unit ---------- */
function renderUnit(id, openAll) {
  const u = ALL_UNITS.find(x => x.id === id);
  if (!u) return go("home");
  const st = starsFor(id);
  const done = S.units[id];

  app.innerHTML = `
  <button class="back" data-go="home">‹ All units</button>
  <div class="panel">
    <div style="font-size:40px;line-height:1">${u.icon}</div>
    <h2 class="title">${esc(u.title)}</h2>
    <div class="subtitle ar">${esc(u.ar)}</div>
    <div class="hint" style="margin-top:6px">${esc(u.blurb)}${st ? " · " + starStr(st) : ""}</div>
  </div>

  <div class="sec"><h2>🔑 Key words</h2><span class="ar">اضغط على الكلمة لترى معناها</span></div>
  <div class="vocab">
    ${u.vocab.map(v => `<button class="vcard ${openAll ? "open" : ""}">
      <span class="w">${esc(v.w)}</span>
      <span class="m">${esc(v.m)}</span>
      <span class="tap">tap to see the meaning</span>
    </button>`).join("")}
  </div>

  <div class="sec"><h2>🧠 Remember</h2><span class="ar">القواعد المهمة</span></div>
  <div class="panel" style="padding:12px 14px">
    ${u.rules.map(r => `<div class="rule"><b>${esc(r.t)}</b> — ${r.b}<span class="eg">e.g. ${r.eg}</span></div>`).join("")}
  </div>

  <button class="btn" data-go="quiz/${u.id}">${done ? "Practise again 💪" : "Start practice ▶"}</button>
  ${done ? `<div class="hint" style="text-align:center;margin-top:8px">Best score: ${done.best} / ${done.total}</div>` : ""}
  `;

  $$(".vcard").forEach(c => c.addEventListener("click", () => c.classList.toggle("open")));
  $$("[data-go]").forEach(b => b.addEventListener("click", () => go(b.dataset.go)));
  $(".back").addEventListener("click", () => go("home"));
}

/* ---------- quiz engine ---------- */
function startQuiz(id, startAt) {
  let items, title, sub;
  if (id === "review") {
    items = REVIEW; title = "🏆 Big Review"; sub = "Questions from all six units";
  } else {
    const u = ALL_UNITS.find(x => x.id === id);
    if (!u) return go("home");
    items = u.quiz; title = u.title; sub = u.blurb;
  }
  Q = {
    id, title, sub, items,
    i: Math.min(Math.max(startAt || 0, 0), items.length - 1),
    correct: 0, answered: false, pick: null, typed: "", chosen: [], ok: false, done: false
  };
  renderQuiz();
}

function renderQuiz() {
  if (Q.done) return renderQuizResults();
  const it = Q.items[Q.i];
  const dots = Q.items.map((_, k) => {
    let cls = "";
    if (k < Q.i) cls = Q.marks && Q.marks[k] ? "ok" : "no";
    if (k === Q.i) cls = "now";
    return `<i class="${cls}"></i>`;
  }).join("");

  let body = "";
  if (it.type === "mcq") {
    body = `<div class="opts">${it.opts.map((o, k) => `
      <button class="opt" data-opt="${k}"><span class="k">${"abcd"[k]}</span><span>${esc(o)}</span></button>`).join("")}</div>`;
  } else if (it.type === "type") {
    body = `<input class="answer" id="ans" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type your answer here…" value="${esc(Q.typed)}">`;
  } else if (it.type === "order") {
    body = `<div class="slot" id="slot"></div>
      <div class="words">${it.words.map((w, k) => `<button class="chip" data-word="${k}">${esc(w)}</button>`).join("")}</div>`;
  }

  app.innerHTML = `
  <button class="back" data-quit="1">‹ Exit</button>
  <div class="panel">
    <div class="qtop"><span class="pill">${Q.id === "review" ? "Big Review" : esc(Q.title.split(" – ")[0])}</span>
      <span style="margin-inline-start:auto">${Q.i + 1} / ${Q.items.length}</span></div>
    <div class="qdots">${dots}</div>
    <div class="qtext">${esc(it.q)}</div>
    <div class="qhint">${it.type === "mcq" ? "اختر الإجابة الصحيحة" : it.type === "type" ? "اكتب الإجابة" : "رتّب الكلمات لتكوين جملة"}</div>
    ${body}
    <div class="fb" id="fb"></div>
    <div id="actions"></div>
  </div>`;

  $("[data-quit]").addEventListener("click", () => go(Q.id === "review" ? "home" : "unit/" + Q.id));

  if (it.type === "mcq") {
    $$(".opt").forEach(b => b.addEventListener("click", () => {
      if (Q.answered) return;
      Q.pick = +b.dataset.opt;
      $$(".opt").forEach(x => x.classList.toggle("sel", x === b));
      const cb = $("#check"); if (cb) cb.disabled = false; else showActions("check");
    }));
    showActions("check");
  } else if (it.type === "type") {
    const inp = $("#ans");
    inp.addEventListener("input", () => { Q.typed = inp.value; const cb = $("#check"); if (cb) cb.disabled = !Q.typed.trim(); });
    inp.addEventListener("keydown", e => { if (e.key === "Enter" && !Q.answered) checkAnswer(); });
    showActions("check");
  } else if (it.type === "order") {
    Q.chosen = [];
    paintOrder();
    $$("[data-word]").forEach(b => b.addEventListener("click", () => {
      if (Q.answered) return;
      const k = +b.dataset.word;
      if (Q.chosen.includes(k)) return;
      Q.chosen.push(k); paintOrder(); const cb = $("#check"); if (cb) cb.disabled = false; else showActions("check");
    }));
    showActions("check");
  }
}

function paintOrder() {
  const it = Q.items[Q.i];
  const slot = $("#slot");
  slot.innerHTML = Q.chosen.map((k, pos) => `<button class="chip" data-rm="${pos}">${esc(it.words[k])}</button>`).join("");
  $$("[data-word]").forEach(b => b.classList.toggle("used", Q.chosen.includes(+b.dataset.word)));
  $$("[data-rm]").forEach(b => b.addEventListener("click", () => {
    if (Q.answered) return;
    Q.chosen.splice(+b.dataset.rm, 1); paintOrder(); showActions("check");
  }));
}

function readyToCheck() {
  const it = Q.items[Q.i];
  if (it.type === "mcq") return Q.pick !== null;
  if (it.type === "type") return Q.typed.trim().length > 0;
  return Q.chosen.length > 0;
}
function showActions(state) {
  const a = $("#actions");
  if (state === "check") {
    a.innerHTML = `<button class="btn" id="check">Check answer</button>`;
    $("#check").disabled = !readyToCheck();
    $("#check").addEventListener("click", checkAnswer);
  } else {
    const last = Q.i === Q.items.length - 1;
    a.innerHTML = `<button class="btn" id="next">${last ? "See my score 🎉" : "Next question ›"}</button>`;
    $("#next").addEventListener("click", () => {
      if (Q.i === Q.items.length - 1) { finishQuiz(); }
      else { Q.i++; Q.answered = false; Q.pick = null; Q.typed = ""; Q.chosen = []; renderQuiz(); }
    });
  }
}

function checkAnswer() {
  if (Q.answered) return;
  const it = Q.items[Q.i];
  let ok = false;
  if (it.type === "mcq") {
    if (Q.pick === null) return;
    ok = Q.pick === it.a;
  } else if (it.type === "type") {
    const v = norm(Q.typed);
    if (!v) return;
    ok = it.a.some(x => norm(x) === v);
  } else if (it.type === "order") {
    if (!Q.chosen.length) return;
    ok = norm(Q.chosen.map(k => it.words[k]).join(" ")) === norm(it.a);
  }
  Q.answered = true;
  Q.ok = ok;
  Q.marks = Q.marks || {};
  Q.marks[Q.i] = ok;
  if (ok) Q.correct++;

  if (it.type === "mcq") {
    $$(".opt").forEach((b, k) => {
      b.disabled = true;
      if (k === it.a) b.classList.add("ok");
      else if (k === Q.pick) b.classList.add("no");
      b.classList.remove("sel");
    });
  } else if (it.type === "order") {
    $("#slot").innerHTML = `<span class="chip" style="border-color:${ok ? "#a855f7" : "#ff8f7a"};background:${ok ? "#f3e8ff" : "#fff1ee"}">${esc(it.a)}</span>`;
  } else {
    $("#ans").disabled = true;
    $("#ans").style.borderColor = ok ? "#a855f7" : "#ff8f7a";
  }

  const fb = $("#fb");
  const praise = ok ? ["Great!", "Well done! 🌟", "Perfect! 💚", "You got it! 🎉", "Excellent! ⭐"][Math.floor(Math.random() * 5)]
    : "Not quite – look at the answer.";
  fb.className = "fb show " + (ok ? "good" : "bad");
  fb.innerHTML = `${praise}${it.why ? `<span class="why">${esc(it.why)}</span>` : ""}`;
  showActions("next");
}

function finishQuiz() {
  Q.done = true;
  const total = Q.items.length, best = Q.correct;
  if (Q.id === "review") {
    S.cert = { score: best, total, date: new Date().toISOString().slice(0, 10), name: (S.cert && S.cert.name) || "" };
    save();
  } else {
    const prev = S.units[Q.id] || { best: 0, total };
    S.units[Q.id] = { best: Math.max(prev.best, best), total };
    save();
  }
  renderQuizResults();
}

function renderQuizResults() {
  const total = Q.items.length, best = Q.correct, pct = Math.round((best / total) * 100);
  let praise, face;
  if (pct === 100) { praise = "Perfect score! You are a super star!"; face = "🏆"; }
  else if (pct >= 80) { praise = "Excellent work! You really know this unit."; face = "🌟"; }
  else if (pct >= 60) { praise = "Great job! Just a little more practice."; face = "💪"; }
  else if (pct >= 40) { praise = "Good try! Read the unit again and come back."; face = "🌱"; }
  else { praise = "Every try makes you stronger. Let's try again!"; face = "🤗"; }

  app.innerHTML = `
  <div class="panel" style="text-align:center">
    <div style="font-size:44px">${face}</div>
    <h2 class="title" style="margin-top:4px">${esc(Q.title)}</h2>
    <div class="score-ring" style="--deg:${pct * 3.6}deg"><div><b>${best}/${total}</b><span>${pct}%</span></div></div>
    <div class="praise" style="font-weight:bold;font-size:16px;margin-top:6px">${praise}</div>
    <div class="stars-row">${starStr(pct >= 85 ? 3 : pct >= 60 ? 2 : pct > 0 ? 1 : 0)}</div>
    ${Q.id === "review"
      ? `<button class="btn sun" id="certbtn">🎓 Get my certificate</button>`
      : `<button class="btn" id="again">Practise again ↻</button>`}
    <button class="btn alt" id="backbtn">${Q.id === "review" ? "Back to home" : "Back to the unit"}</button>
  </div>`;

  if ($("#certbtn")) $("#certbtn").addEventListener("click", () => go("cert"));
  if ($("#again")) $("#again").addEventListener("click", () => startQuiz(Q.id, 0));
  $("#backbtn").addEventListener("click", () => go(Q.id === "review" ? "home" : "unit/" + Q.id));
}

/* ---------- writing ---------- */
function renderWritingList() {
  app.innerHTML = `
  <button class="back">‹ Home</button>
  <div class="panel">
    <div style="font-size:36px">✍️</div>
    <h2 class="title">Writing Skill</h2>
    <div class="subtitle ar">اهم الفقرات الانشائية – اكتب ثم قارن بموديل الإجابة</div>
    <div class="hint" style="margin-top:6px">Write at least 30 words, then compare your paragraph with my model answer.</div>
  </div>
  <div class="cards" style="margin-top:12px">
    ${WRITING.map(w => `<button class="card special" data-w="${w.id}">
      <span class="ico">${w.icon}</span>
      <span class="txt"><span class="t">${esc(w.title)}</span><span class="d">40 words · model answer</span></span>
      <span class="go">›</span></button>`).join("")}
  </div>`;
  $(".back").addEventListener("click", () => go("home"));
  $$("[data-w]").forEach(b => b.addEventListener("click", () => go("writing/" + b.dataset.w)));
}

function renderWritingTask(id) {
  const w = WRITING.find(x => x.id === id);
  if (!w) return go("writing");
  const saved = S.writing[id] || "";
  app.innerHTML = `
  <button class="back" id="bk">‹ Writing topics</button>
  <div class="panel">
    <h2 class="title">${esc(w.title)}</h2>
    <div class="hint" style="margin-top:6px">${esc(w.task)}</div>
    <div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:6px">
      ${w.hints.map(h => `<span style="background:#faf5ff;border:2px solid #ddd6fe;border-radius:999px;padding:4px 10px;font-size:12.5px">${esc(h)}</span>`).join("")}
    </div>
    <textarea id="ta" placeholder="Start writing here…">${esc(saved)}</textarea>
    <div class="wc" id="wc">0 words</div>
    <button class="btn" id="show" disabled>Show my model answer 👀</button>
    <div class="model" id="model"><h4>Model answer</h4>${esc(w.model)}
      <div class="hint" style="margin-top:8px">Tick what you did: capital letters, full stops, 40 words, all the ideas.</div>
    </div>
  </div>`;
  const ta = $("#ta"), wc = $("#wc"), btn = $("#show");
  const upd = () => {
    const n = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
    wc.textContent = n + " word" + (n === 1 ? "" : "s") + (n >= 30 ? " ✓" : " (aim for 40)");
    wc.classList.toggle("good", n >= 30);
    btn.disabled = n < 20;
    btn.textContent = n < 20 ? "Write at least 20 words first ✍️" : "Show my model answer 👀";
    S.writing[id] = ta.value; save();
  };
  ta.addEventListener("input", upd);
  upd();
  btn.addEventListener("click", () => { $("#model").classList.add("show"); btn.disabled = true; btn.textContent = "Model answer shown ✓"; });
  $("#bk").addEventListener("click", () => go("writing"));
}

/* ---------- listening ---------- */
function renderListeningList() {
  app.innerHTML = `
  <button class="back" id="bk">‹ Home</button>
  <div class="panel">
    <div style="font-size:36px">🎧</div>
    <h2 class="title">Listening Practice</h2>
    <div class="subtitle ar">استمع ثم اختر صح أو خطأ</div>
    <div class="hint" style="margin-top:6px">Press <b>Listen</b> and read with your ears. You can listen two or three times. Then answer.</div>
  </div>
  <div class="cards" style="margin-top:12px">
    ${LISTENING.map(l => `<button class="card special" data-l="${l.id}">
      <span class="ico">${l.icon}</span>
      <span class="txt"><span class="t">${esc(l.title)}</span><span class="d">4 True / False questions</span></span>
      <span class="go">›</span></button>`).join("")}
  </div>`;
  $("#bk").addEventListener("click", () => go("home"));
  $$("[data-l]").forEach(b => b.addEventListener("click", () => go("listening/" + b.dataset.l)));
}

function renderListeningSet(id) {
  const l = LISTENING.find(x => x.id === id);
  if (!l) return go("listening");
  app.innerHTML = `
  <button class="back" id="bk">‹ Listening</button>
  <div class="panel">
    <h2 class="title">${esc(l.title)}</h2>
    <div class="hint" style="margin-top:4px">${esc(l.intro)}</div>
    <button class="btn" id="play">🔊 Listen</button>
    <button class="btn alt" id="txt">Show the text</button>
    <div class="script" id="sc">${esc(l.script)}</div>
    <div id="items" style="margin-top:6px">
      ${l.items.map((it, k) => `<div class="rule" data-q="${k}">
        <b>${k + 1}.</b> ${esc(it.q)}
        <div style="display:flex;gap:8px;margin-top:8px">
          <button class="chip" data-tf="true" data-k="${k}">True</button>
          <button class="chip" data-tf="false" data-k="${k}">False</button>
        </div>
        <div class="fb" id="f${k}"></div>
      </div>`).join("")}
    </div>
  </div>`;

  $("#bk").addEventListener("click", () => go("listening"));
  $("#txt").addEventListener("click", () => $("#sc").classList.toggle("show"));
  $("#play").addEventListener("click", () => speak(l.script));
  $$("[data-tf]").forEach(b => b.addEventListener("click", () => {
    const k = +b.dataset.k, it = l.items[k], val = b.dataset.tf === "true";
    const box = document.querySelector(`[data-q="${k}"]`);
    if (box.dataset.done) return;
    box.dataset.done = "1";
    const ok = val === it.a;
    $$("[data-tf]", box).forEach(x => { x.classList.add("used"); });
    b.style.background = ok ? "#f3e8ff" : "#fff1ee";
    b.style.borderColor = ok ? "#a855f7" : "#ff8f7a";
    const fb = document.getElementById("f" + k);
    fb.className = "fb show " + (ok ? "good" : "bad");
    fb.innerHTML = (ok ? "Correct! 🌟" : "The answer is " + (it.a ? "True" : "False") + ".") +
      (it.why ? `<span class="why">${esc(it.why)}</span>` : "");
  }));
}

let voiceOn = true;
function speak(text) {
  try {
    if (!("speechSynthesis" in window)) { $("#sc").classList.add("show"); return; }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-GB"; u.rate = 0.92;
    const v = (window.speechSynthesis.getVoices() || []).find(x => /en(-|_)(GB|US)/i.test(x.lang));
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
  } catch (e) { $("#sc").classList.add("show"); }
}

/* ---------- certificate ---------- */
function renderCert(demo) {
  const c = demo ? { score: 8, total: 10, name: "Student Name", date: new Date().toISOString().slice(0, 10) } : S.cert;
  if (!c) {
    app.innerHTML = `<button class="back" id="bk">‹ Home</button>
      <div class="panel" style="text-align:center"><div style="font-size:40px">🏆</div>
      <h2 class="title">Finish the Big Review first</h2>
      <div class="hint">Do the 10 questions, then your certificate will be ready here.</div>
      <button class="btn" id="go">Go to the Big Review</button></div>`;
    $("#bk").addEventListener("click", () => go("home"));
    $("#go").addEventListener("click", () => go("quiz/review"));
    return;
  }
  const pct = Math.round((c.score / c.total) * 100);
  let praise;
  if (pct === 100) praise = "Outstanding! A perfect score. You are a star!";
  else if (pct >= 85) praise = "Excellent work! You know your English very well.";
  else if (pct >= 70) praise = "Very good! Keep practising and you will be perfect.";
  else if (pct >= 50) praise = "Good effort! A little more practice will help you a lot.";
  else praise = "Well done for trying! Practise the units again, you can do it.";

  app.innerHTML = `
  <button class="back noprint" id="bk">‹ Home</button>
  <div class="panel noprint">
    <div class="hint">Write your name for the certificate:</div>
    <input class="name-in" id="nm" placeholder="Your name" value="${esc(c.name || "")}">
    <button class="btn sun" id="print">🖨️ Print / Save as PDF</button>
    <button class="btn alt" id="again">Try the Big Review again</button>
  </div>
  <div class="cert" id="cert">
    <div class="top">Certificate of Achievement</div>
    <div class="line"></div>
    <div class="hint">This certificate is proudly given to</div>
    <div class="who" id="cname">${esc(c.name || "________________")}</div>
    <div class="sc">${c.score} / ${c.total}</div>
    <div class="stars-row">${pct >= 85 ? "★★★" : pct >= 60 ? "★★☆" : "★☆☆"}</div>
    <div class="praise">${praise}</div>
    <div class="line"></div>
    <div class="hint">English Revision – 6th Primary – First Term</div>
    <div class="sig"><b>Mr. Mohammed Gamal</b>English Teacher</div>
    <div class="seal">🏅</div>
  </div>`;

  $("#bk").addEventListener("click", () => go("home"));
  $("#print").addEventListener("click", () => window.print());
  $("#again").addEventListener("click", () => go("quiz/review"));
  $("#nm").addEventListener("input", e => {
    const v = e.target.value;
    $("#cname").textContent = v || "________________";
    if (S.cert) { S.cert.name = v; save(); }
  });
}

route();
