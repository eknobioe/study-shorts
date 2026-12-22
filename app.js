/* スキマ勉強ショート：アプリ本体（外部通信なし・localStorage だけ使う） */
(() => {
  "use strict";

  const SUBJECTS = ["すべて", "英語", "数学", "理科", "社会"];
  const SUBJ_CLASS = { "英語": "en", "数学": "ma", "理科": "sc", "社会": "so" };
  const SUBJ_COLOR = { "英語": "#c96442", "数学": "#4a7c9b", "理科": "#5f8a4f", "社会": "#c9962f" };
  // 学年：1〜3＝中1〜中3、4〜6＝高1〜高3（data.js の grade）。0＝全学年
  const GRADES = [1, 2, 3, 4, 5, 6];
  const gradeName = (g) => !g ? "全学年" : g <= 3 ? "中" + g : "高" + (g - 3);
  const GRADE_KEY = "sukima-grade-v1";
  const KEY = "sukima-study-v1";
  const GOAL = 5;
  const XP_FIRST_OK = 10, XP_FIRST_NG = 3, XP_AGAIN_OK = 2, XP_AGAIN_NG = 1;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 小さな道具 ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
  const pad = (n) => String(n).padStart(2, "0");
  const dayStr = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const today = () => dayStr(new Date());
  const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayStr(d); };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- 保存データ（この端末の localStorage だけ） ---------- */
  const defaults = () => ({ xp: 0, streak: 0, lastDay: "", today: { date: "", ids: [] }, subj: {}, seen: {} });
  let S = defaults();
  try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && typeof o === "object") S = Object.assign(defaults(), o); } catch (e) { /* 読めなければ新しく始める */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 保存できなくても動く */ } };
  const todayIds = () => { if (S.today.date !== today()) S.today = { date: today(), ids: [] }; return S.today.ids; };
  const levelOf = (xp) => Math.floor(Math.sqrt(xp / 25)) + 1;
  const levelStart = (L) => 25 * (L - 1) * (L - 1);
  const streakNow = () => (S.lastDay === today() || S.lastDay === yesterday()) ? S.streak : 0;

  /* ---------- 音声（VOICEVOX で作った MP3 を、1つの audio 要素で鳴らす） ---------- */
  const SND_KEY = "sukima-sound-v1";
  const au = new Audio(); au.preload = "auto";
  let soundOn = false, started = false;
  let prefSound = null; // 前回えらんだ音ありなし（ボタンの目印に使うだけ。最初のタップは毎回必要）
  try { prefSound = localStorage.getItem(SND_KEY); } catch (e) { /* 読めなくてもよい */ }
  const savePref = () => { try { localStorage.setItem(SND_KEY, soundOn ? "on" : "off"); } catch (e) { /* 保存できなくても動く */ } };
  const clipUrl = (name) => "audio/" + name + ".mp3";
  let clipName = "";
  function speak(name) { // 頭から鳴らす。読みこめなくても、だまってスライドは進む
    clipName = name;
    if (!soundOn) return;
    try { au.pause(); au.src = clipUrl(name); au.currentTime = 0; const pr = au.play(); if (pr && pr.catch) pr.catch(() => {}); } catch (e) { /* 無音で続ける */ }
  }
  function resume() { // 一時停止からの再開は、続きから鳴らす
    if (!soundOn || !clipName) return;
    if (au.src && au.src.endsWith(clipUrl(clipName)) && !au.ended && !au.error) { const pr = au.play(); if (pr && pr.catch) pr.catch(() => {}); }
    else speak(clipName);
  }
  const silence = () => { try { au.pause(); } catch (e) { /* なにもしない */ } };

  /* ---------- 図をつくる ---------- */
  function viz(v) {
    const w = el("div", "viz v-" + v.t);
    let i = 0;
    const pop = (e) => { e.classList.add("pop"); e.style.setProperty("--i", i++); return e; };
    if (v.t === "eq") {
      v.lines.forEach((l) => w.appendChild(pop(el("div", "line", rich(l)))));
    } else if (v.t === "cards") {
      v.rows.forEach((r) => {
        const row = pop(el("div", "crow"));
        row.append(el("span", "cell", rich(r[0])), el("span", "op", esc(v.op === undefined ? "→" : v.op)), el("span", "cell b2", rich(r[1])));
        w.appendChild(row);
      });
    } else if (v.t === "flow") {
      v.items.forEach((t, k) => {
        if (k) w.appendChild(pop(el("div", "arrow")));
        w.appendChild(pop(el("div", "box", rich(t))));
      });
    } else if (v.t === "list") {
      v.items.forEach((t) => w.appendChild(pop(el("div", "box", rich(t)))));
    } else if (v.t === "bars") {
      const max = v.max || Math.max(...v.rows.map((r) => r[1]));
      v.rows.forEach((r) => {
        const row = pop(el("div", "brow"));
        row.innerHTML = `<span>${esc(r[0])}</span><span class="track"><span class="fill" style="display:block;width:${Math.max(2, r[1] / max * 100)}%"></span></span><span>${esc(r[2])}</span>`;
        w.appendChild(row);
      });
    } else if (v.t === "stack") {
      v.rows.forEach((t) => w.appendChild(pop(el("div", "band", rich(t)))));
    } else {
      w.classList.add("v-svg");
      w.innerHTML = svg(v);
    }
    return w;
  }

  function svg(v) {
    if (v.t === "tri") {
      return `<svg viewBox="0 0 260 200" role="img" aria-label="直角三角形の図">
        <polygon class="shape" points="40,160 220,160 40,25"/>
        <path class="ln" d="M40 140 H60 V160"/>
        <text x="30" y="98" text-anchor="end">${esc(v.a)}</text>
        <text x="130" y="186" text-anchor="middle">${esc(v.b)}</text>
        <text class="hl" x="140" y="84">${esc(v.c)}</text></svg>`;
    }
    if (v.t === "circle") {
      return `<svg viewBox="0 0 200 190" role="img" aria-label="円周角の図">
        <circle class="circ" cx="100" cy="100" r="80"/>
        <line class="ln2" x1="100" y1="100" x2="161" y2="151"/><line class="ln2" x1="100" y1="100" x2="39" y2="151"/>
        <line class="ln" x1="100" y1="20" x2="161" y2="151"/><line class="ln" x1="100" y1="20" x2="39" y2="151"/>
        <circle class="dot" cx="100" cy="100" r="4"/>
        <text x="100" y="12" text-anchor="middle">P</text><text x="176" y="166" text-anchor="middle">A</text>
        <text x="24" y="166" text-anchor="middle">B</text><text x="112" y="94">O</text>
        ${v.center ? `<text class="hl" x="100" y="132" text-anchor="middle">${esc(v.center)}</text>` : ""}
        ${v.inscribed ? `<text x="100" y="56" text-anchor="middle">${esc(v.inscribed)}</text>` : ""}</svg>`;
    }
    if (v.t === "graph") {
      const ax = `<path class="axis" d="M30 190 H225 M30 190 V12"/><text x="214" y="208">x</text><text x="12" y="22">y</text>`;
      let body = "";
      if (v.kind === "prop") body = `<line class="ln2" x1="30" y1="190" x2="205" y2="50"/><circle class="dot" cx="30" cy="190" r="5"/>`;
      if (v.kind === "inv") {
        let d = "";
        for (let u = 0.9; u <= 4.61; u += 0.2) d += (d ? "L" : "M") + (30 + 40 * u).toFixed(1) + " " + (190 - 12 / u * 13).toFixed(1);
        body = `<path class="ln2" d="${d}"/>`;
      }
      if (v.kind === "line") {
        body = `<line class="ln2" x1="50" y1="148" x2="185" y2="22"/>` +
          (v.mark ? `<circle class="dot" cx="50" cy="148" r="6"/><text class="hl" x="60" y="170">(0, 3)</text>` : "");
      }
      const axis = v.kind === "line" ? `<path class="axis" d="M50 190 H225 M50 190 V12"/><text x="214" y="208">x</text><text x="32" y="22">y</text>` : ax;
      return `<svg viewBox="0 0 240 215" role="img" aria-label="グラフ">${axis}${body}<text x="${v.kind === "line" ? 70 : 100}" y="${v.kind === "inv" ? 30 : 46}">${esc(v.label || "")}</text></svg>`;
    }
    return "";
  }

  /* ---------- カード・プレイヤー ---------- */
  let sheetOpen = false;

  class Player {
    constructor(card, s) {
      this.c = card; this.s = s; this.idx = 0; this.t = 0; this.paused = false; this.run = false; this.raf = 0; this.answered = false;
      this.segs = [...card.querySelectorAll(".prog b")];
      this.stage = $(".stage", card); this.cap = $(".cap", card);
    }
    dur(i) { const sl = this.s.slides[i]; return sl.ms || Math.min(8000, Math.max(4800, 1500 + sl.cap.length * 140)); }
    start() {
      if (this.answered) return;
      cancelAnimationFrame(this.raf);
      this.run = true; this.setPaused(false);
      $(".quiz", this.c).hidden = true;
      this.go(0); this.last = performance.now(); this.loop();
    }
    stop() { this.run = false; cancelAnimationFrame(this.raf); silence(); }
    setPaused(b) {
      this.paused = b; $(".paused", this.c).hidden = !b;
      if (b) silence(); else if (this.run) resume();
    }
    toggle() { if (this.run) this.setPaused(!this.paused); }
    go(i) {
      const n = this.s.slides.length;
      this.idx = i; this.t = 0;
      const sl = this.s.slides[i];
      this.stage.innerHTML = "";
      const lab = i === 0 ? "" : i === n - 1 ? "まとめ" : "ポイント" + i;
      if (lab) this.stage.appendChild(el("div", "lab", lab));
      this.stage.appendChild(el("h2", "big", rich(sl.big)));
      if (sl.viz) this.stage.appendChild(viz(sl.viz));
      this.cap.textContent = sl.cap;
      this.fit();
      this.segs.forEach((b, j) => { b.style.transform = "scaleX(" + (j < i ? 1 : 0) + ")"; });
      speak(this.s.id + "-" + (i + 1));
    }
    fit() {   // 背の高い図は、見出しや図の端が切れないように、入る大きさまで縮める（それ以外はそのまま）
      const st = this.stage, k = [...st.children], cs = getComputedStyle(st);
      const room = st.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - parseFloat(cs.rowGap) * (k.length - 1) - 6;
      if (room <= 0) return;
      const high = () => k.reduce((h, e) => h + e.offsetHeight * (e.style.zoom || 1), 0);
      const pic = this.s.slides[this.idx].viz ? k[k.length - 1] : null, low = pic && pic.classList.contains("v-svg") ? 0.56 : 0.76;
      if (pic) for (let z = 1; z > low && high() > room; z -= 0.04) pic.style.zoom = (z - 0.04).toFixed(2);   // まず図だけを縮める（見出しの文字は大きいまま）
      const p = pic ? pic.style.zoom || 1 : 1;
      for (let z = 1; z > 0.7 && high() > room; z -= 0.04) k.forEach((e) => { e.style.zoom = ((z - 0.04) * (e === pic ? p : 1)).toFixed(2); });
    }
    step(d) {
      if (!this.run) return;
      const n = this.s.slides.length, k = this.idx + d;
      if (k < 0) this.go(0); else if (k >= n) this.finish(); else this.go(k);
    }
    loop() {
      this.raf = requestAnimationFrame((now) => {
        const dt = Math.min(100, now - this.last); this.last = now;
        if (this.run && !this.paused && !document.hidden && !sheetOpen) {
          this.t += dt;
          const d = this.dur(this.idx);
          this.segs[this.idx].style.transform = "scaleX(" + Math.min(1, this.t / d) + ")";
          if (this.t >= d) { if (this.idx < this.s.slides.length - 1) this.go(this.idx + 1); else { this.finish(); return; } }
        }
        if (this.run) this.loop();
      });
    }
    finish() {
      this.run = false; silence();
      this.segs.forEach((b) => { b.style.transform = "scaleX(1)"; });
      showQuiz(this);
    }
  }

  let feed, cards = [], current = null, observer = null, filter = "すべて";
  const allShorts = () => (window.PACKS || []).flatMap((p) => p.shorts);
  // リンクで学年とショートを指定できる：?g=j1〜j3・h1〜h3、&s=<id>（YouTube の説明欄から、その学年のアプリが開く）
  let grade = 0, firstId = "";
  try {
    grade = +localStorage.getItem(GRADE_KEY) || 0;
    const u = new URLSearchParams(location.search), m = /^([jh])([1-3])$/.exec(u.get("g") || "");
    if (m) grade = +m[2] + (m[1] === "h" ? 3 : 0);
    firstId = u.get("s") || "";
  } catch (e) { /* 読めなければ全学年 */ }
  if (!GRADES.includes(grade)) grade = 0;
  function setGrade(g) {
    grade = g; firstId = "";
    try { localStorage.setItem(GRADE_KEY, String(g)); } catch (e) { /* 保存できなくても動く */ }
    paintGrade(); renderFeed();
  }
  function paintGrade() {
    $("#gradeSel").value = String(grade);
    document.querySelectorAll("#startGrades .chip").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.g === grade)));
  }

  function ordered() {
    const list = allShorts().filter((s) => (filter === "すべて" || s.subject === filter) && (!grade || s.grade === grade));
    const first = list.find((s) => s.id === firstId);
    if (first) return [first].concat(mixed(list.filter((s) => s !== first)));
    return mixed(list);
  }
  function mixed(list) { // 「すべて」のときは教科をまぜる
    if (filter !== "すべて") return list;
    const groups = {};
    list.forEach((s) => (groups[s.subject] = groups[s.subject] || []).push(s));
    const keys = Object.keys(groups), out = [];
    for (let i = 0; keys.some((k) => groups[k][i]); i++) keys.forEach((k) => { if (groups[k][i]) out.push(groups[k][i]); });
    return out;
  }

  function buildCard(s) {
    const c = el("section", "card s-" + SUBJ_CLASS[s.subject]);
    c.dataset.id = s.id; c.dataset.subject = s.subject; c.setAttribute("aria-label", s.title);
    c.innerHTML = `<div class="bg"><i></i><i></i><i></i></div>
      <div class="prog">${s.slides.map(() => "<span><b></b></span>").join("")}</div>
      <div class="meta"><span class="tag">${gradeName(s.grade)} ${esc(s.course || s.subject)}</span><span class="ttl">${esc(s.title)}</span>
        <button class="snd" type="button" aria-pressed="false">音声 オフ</button></div>
      <div class="stage" role="button" aria-label="タップで一時停止・再開"></div>
      <div class="cap"></div><div class="paused" hidden>一時停止中（タップで再開）</div><div class="quiz" hidden></div>`;
    c._p = new Player(c, s);
    $(".stage", c).addEventListener("click", () => c._p.toggle());
    $(".snd", c).addEventListener("click", toggleSound);
    return c;
  }

  function toggleSound() {
    soundOn = !soundOn; savePref();
    paintSound();
    if (soundOn && current && current._p.run && !current._p.paused) resume(); else silence();
  }
  function paintSound() {
    document.querySelectorAll(".snd").forEach((b) => { b.setAttribute("aria-pressed", String(soundOn)); b.textContent = "音声 " + (soundOn ? "オン" : "オフ"); });
  }

  function buildEnd() {
    const c = el("section", "card end");
    c.innerHTML = `${cards.length ? "<h2>ぜんぶ見たよ！</h2><p>お疲れさま。もう一度見直すと、<br>もっとよく覚えられるよ。</p>"
      : `<h2>準備中だよ</h2><p>${gradeName(grade)}の${esc(filter)}は、まだありません。<br>毎週ふえるので、楽しみにしていてね。</p>`}
      <button class="btn main" type="button" data-act="top">最初にもどる</button>
      <button class="btn" type="button" data-act="stats">きろくを見る</button>`;
    c.addEventListener("click", (e) => {
      const a = e.target.closest("[data-act]"); if (!a) return;
      if (a.dataset.act === "top") feed.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); else openSheet();
    });
    return c;
  }

  function activate(c) {
    if (current === c) return;
    if (current) current._p.stop();
    current = c;
    if (c._p && started) c._p.start();
  }

  function renderFeed() {
    if (current) current._p.stop();
    current = null;
    if (observer) observer.disconnect();
    feed.innerHTML = "";
    cards = ordered().map(buildCard);
    cards.forEach((c) => feed.appendChild(c));
    const end = buildEnd(); feed.appendChild(end);
    feed.scrollTop = 0;
    observer = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting && en.intersectionRatio >= 0.6 && en.target._p) activate(en.target); });
    }, { root: feed, threshold: [0.6] });
    cards.forEach((c) => observer.observe(c));
    paintSound();
  }

  const goCard = (d) => {
    const list = [...feed.children]; const i = list.indexOf(current || list[0]);
    const t = list[Math.max(0, Math.min(list.length - 1, i + d))];
    if (t) t.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  /* ---------- クイズ ---------- */
  function showQuiz(p) {
    const s = p.s, q = s.quiz, c = p.c, box = $(".quiz", c);
    const order = shuffle([0, 1, 2]);
    box.innerHTML = `<div class="qlabel">クイズ</div><h3 class="qq">${esc(q.question)}</h3>
      <div class="choices">${order.map((o, k) => `<button class="choice" type="button" data-o="${o}"><span class="k">${k + 1}</span><span>${esc(q.choices[o])}</span></button>`).join("")}</div>
      <div class="fb" hidden></div>
      <div class="qbtns" hidden><button class="btn main next" type="button">次へ</button><button class="btn again" type="button">もう一度見る</button></div>`;
    box.hidden = false;
    speak(s.id + "-q");
    box.querySelectorAll(".choice").forEach((b) => b.addEventListener("click", () => answer(p, box, +b.dataset.o)));
    $(".next", box).addEventListener("click", () => goCard(1));
    $(".again", box).addEventListener("click", () => { p.answered = false; p.start(); });
  }

  function answer(p, box, o) {
    if (p.answered) return;
    p.answered = true; silence();
    const s = p.s, q = s.quiz, ok = o === q.answer;
    const again = !!S.seen[s.id];
    const gain = ok ? (again ? XP_AGAIN_OK : XP_FIRST_OK) : (again ? XP_AGAIN_NG : XP_FIRST_NG);
    const lvBefore = levelOf(S.xp);
    S.xp += gain;
    S.seen[s.id] = 1;
    const a = S.subj[s.subject] || (S.subj[s.subject] = { c: 0, t: 0 });
    a.t++; if (ok) a.c++;
    const t = today();
    if (S.lastDay !== t) { S.streak = S.lastDay === yesterday() ? S.streak + 1 : 1; S.lastDay = t; }
    const ids = todayIds(); const wasGoal = ids.length >= GOAL;
    if (!ids.includes(s.id)) ids.push(s.id);
    save(); updateHud();

    box.querySelectorAll(".choice").forEach((b) => {
      const bo = +b.dataset.o; b.disabled = true;
      if (bo === q.answer) b.classList.add("right"); else if (bo === o) b.classList.add("wrong"); else b.classList.add("dim");
    });
    const fb = $(".fb", box);
    fb.innerHTML = `<div class="head ${ok ? "ok" : "ng"}">${ok ? "せいかい！" : "おしい！ せいかいは「" + esc(q.choices[q.answer]) + "」"}</div>
      <div>${esc(q.explain)}</div>
      <div class="xp">${ok ? "" : "挑戦ボーナス "}+${gain} XP${again ? "（復習）" : ""}</div>`;
    fb.hidden = false; $(".qbtns", box).hidden = false;
    $(".next", box).focus({ preventScroll: true });
    if (ok) celebrate(box, gain);
    if (levelOf(S.xp) > lvBefore) setTimeout(() => toast("レベルアップ！ Lv." + levelOf(S.xp) + " になったよ", true), 700);
    else if (!wasGoal && ids.length >= GOAL) setTimeout(() => toast("今日の目標 " + GOAL + "本 たっせい！"), 700);
  }

  function celebrate(box, gain) {
    if (reduceMotion) return;
    const pop = el("div", "xp-pop", "+" + gain + " XP");
    box.appendChild(pop); setTimeout(() => pop.remove(), 1400);
    const cols = ["#c96442", "#4a7c9b", "#5f8a4f", "#c9962f", "#2b2118"];
    for (let i = 0; i < 16; i++) {
      const f = el("i", "confetti"); const ang = (Math.PI * 2 * i) / 16 + Math.random() * 0.3, d = 90 + Math.random() * 90;
      f.style.setProperty("--dx", Math.cos(ang) * d + "px"); f.style.setProperty("--dy", Math.sin(ang) * d - 30 + "px");
      f.style.setProperty("--r", Math.round(Math.random() * 540 - 270) + "deg"); f.style.setProperty("--k", cols[i % cols.length]);
      box.appendChild(f); setTimeout(() => f.remove(), 1100);
    }
  }

  /* ---------- 上のバー・トースト・きろく ---------- */
  function updateHud() {
    const n = todayIds().length;
    $("#ring").style.setProperty("--p", Math.min(1, n / GOAL) * 360 + "deg");
    $("#ringNum").textContent = Math.min(n, GOAL);
    $("#lvText").textContent = "Lv" + levelOf(S.xp);
    $("#profileBtn").setAttribute("aria-label", "きろくを見る。レベル" + levelOf(S.xp) + "、今日 " + n + "本");
  }
  let toastTimer = 0;
  function toast(msg, lv) {
    const t = $("#toast"); t.textContent = msg; t.classList.toggle("lvup", !!lv); t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  function openSheet() {
    const L = levelOf(S.xp), a = levelStart(L), b = levelStart(L + 1), n = todayIds().length;
    const rows = SUBJECTS.slice(1).map((sj) => {
      const r = S.subj[sj] || { c: 0, t: 0 }, pct = r.t ? Math.round(r.c / r.t * 100) : 0;
      return `<div class="arow"><span>${sj}</span><span class="track"><span class="fill" style="display:block;width:${pct}%;background:${SUBJ_COLOR[sj]}"></span></span>
        <small>${r.t ? "正答率 " + pct + "%（" + r.c + " / " + r.t + "問）" : "まだ解いていないよ"}</small></div>`;
    }).join("");
    $("#sheetBody").innerHTML = `<div class="lvcard"><div class="big2">Lv.${L}</div>
        <div class="xpbar"><i style="width:${Math.round((S.xp - a) / (b - a) * 100)}%"></i></div>
        <div>あと ${b - S.xp} XP でレベルアップ（合計 ${S.xp} XP）</div></div>
      <div class="stats"><div class="stat"><b>${streakNow()}日</b><span>れんぞく</span></div>
        <div class="stat"><b>${Math.min(n, GOAL)}/${GOAL}</b><span>今日の目標</span></div>
        <div class="stat"><b>${Object.keys(S.seen).length}</b><span>解いたショート</span></div></div>
      <div class="acc"><h3>教科ごとの正答率</h3>${rows}</div>
      <p class="note">きろくは、この端末のブラウザの中だけに保存されます。ログインも通信もありません。</p>
      <p class="note credit">音声：VOICEVOX:No.7／Kokoro-82M（Apache-2.0）</p>
      <button class="reset" type="button" id="resetBtn">きろくを消す</button>`;
    $("#resetBtn").addEventListener("click", () => {
      if (confirm("きろくをすべて消します。よろしいですか？")) { S = defaults(); save(); updateHud(); openSheet(); }
    });
    sheetOpen = true; silence();
    $("#sheet").hidden = false; $("#sheetClose").focus();
  }
  function closeSheet() {
    sheetOpen = false; $("#sheet").hidden = true;
    if (current && current._p.run && !current._p.paused) resume();
  }

  /* ---------- 起動 ---------- */
  function init() {
    feed = $("#feed");
    const chips = $("#chips");
    SUBJECTS.forEach((sj) => {
      const b = el("button", "chip", sj); b.type = "button"; b.dataset.s = sj; b.setAttribute("aria-pressed", String(sj === filter));
      b.addEventListener("click", () => {
        filter = sj;
        chips.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.s === sj)));
        renderFeed();
      });
      chips.appendChild(b);
    });
    const sel = $("#gradeSel");
    [0].concat(GRADES).forEach((g) => {
      const o = el("option", "", gradeName(g)); o.value = String(g); sel.appendChild(o);
      const b = el("button", "chip", gradeName(g)); b.type = "button"; b.dataset.g = String(g);
      b.addEventListener("click", () => setGrade(g));
      $("#startGrades").appendChild(b);
    });
    sel.addEventListener("change", () => { setGrade(+sel.value); sel.blur(); });
    paintGrade();
    $("#profileBtn").addEventListener("click", openSheet);
    $("#sheetClose").addEventListener("click", closeSheet);
    $("#sheetBack").addEventListener("click", closeSheet);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && sheetOpen) { closeSheet(); return; }
      if (e.target.id === "gradeSel") return;
      if (sheetOpen || e.metaKey || e.ctrlKey || e.altKey) return;
      const onBtn = e.target.closest && e.target.closest("button");
      const p = current && current._p;
      if (e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); goCard(1); }
      else if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); goCard(-1); }
      else if (e.key === "ArrowRight" && p) { e.preventDefault(); p.step(1); }
      else if (e.key === "ArrowLeft" && p) { e.preventDefault(); p.step(-1); }
      else if (e.key === " " && p && !onBtn) { e.preventDefault(); p.toggle(); }
      else if (/^[1-3]$/.test(e.key) && p && !$(".quiz", p.c).hidden && !p.answered) { const b = $(".quiz", p.c).querySelectorAll(".choice")[+e.key - 1]; if (b) b.click(); }
    });
    document.addEventListener("visibilitychange", () => { if (document.hidden) silence(); });
    updateHud();
    renderFeed();
    setupStart();
  }

  /* ---------- 最初の「音ありで見る／音なしで見る」（タップで音が出せるようになる） ---------- */
  function setupStart() {
    const box = $("#start"), yes = $("#startSound"), no = $("#startMute");
    if (prefSound === "off") { no.classList.add("main"); yes.classList.remove("main"); }
    const go = (on) => {
      soundOn = on; savePref(); started = true; paintSound();
      box.hidden = true;
      if (current === null && cards[0]) activate(cards[0]);
      else if (current) current._p.start();
    };
    yes.addEventListener("click", () => go(true));
    no.addEventListener("click", () => go(false));
    yes.focus({ preventScroll: true });
  }
  init();
})();
