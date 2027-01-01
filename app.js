/* スキマ勉強ショート：アプリ本体。外部との通信なし。記録はこの端末の localStorage だけ。
   画面は「きょう・単元・復習・きろく」の4つ＋動画を見る画面。動画は mp4 ではなく、engine.js がその場で立体を描き、audio/<id>.mp3 を鳴らす */
(() => {
  'use strict';
  /* ---------- 道具 ---------- */
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), pad = (n) => String(n).padStart(2, '0');
  const day = (add = 0) => { const d = new Date(); d.setDate(d.getDate() + add); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { try { return localStorage.getItem(k) ?? d; } catch { return d; } } }, set(k, v) { try { localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); } catch { /* 保存できなくても動く */ } } };
  // 台本の印 → HTML：**赤** __灰__ x^2 H_2O {1/2} √{3} ___ {漢字|よみ}
  function rich(src) {
    const s = String(src); let i = 0, out = '', red = 0, soft = 0;
    const group = (a) => { if (s[a] !== '{') { let e = a + 1; if (/[-−+]/.test(s[a])) while (/[0-9a-z]/.test(s[e] ?? '')) e++; return [s.slice(a, e), e]; } let d = 0, e = a; do { if (s[e] === '{') d++; if (s[e] === '}') d--; e++; } while (d && e < s.length); return [s.slice(a + 1, e - 1), e]; };
    while (i < s.length) {
      if (s.startsWith('___', i)) { out += '<span class="blank">？</span>'; i += 3; }
      else if (s.startsWith('**', i)) { out += red ? '</b>' : '<b class="red">'; red ^= 1; i += 2; }
      else if (s.startsWith('__', i)) { out += soft ? '</span>' : '<span class="soft">'; soft ^= 1; i += 2; }
      else if (s[i] === '^' || s[i] === '_') { const [x, e] = group(i + 1), t = s[i] === '^' ? 'sup' : 'sub'; out += `<${t}>${rich(x)}</${t}>`; i = e; }
      else if (s[i] === '√' && s[i + 1] === '{') { const [x, e] = group(i + 1); out += `√<span class="root">${rich(x)}</span>`; i = e; }
      else if (s[i] === '{') { const [x, e] = group(i), y = x.indexOf('|'), q = x.indexOf('/'); out += y > 0 ? rich(x.slice(0, y)) : q > 0 ? `<span class="frac"><span>${rich(x.slice(0, q))}</span><span>${rich(x.slice(q + 1))}</span></span>` : rich(x); i = e; }
      else if (s[i] === '\n') { out += '<br>'; i++; }
      else { const c = String.fromCodePoint(s.codePointAt(i)); out += esc(c); i += c.length; }
    }
    return out;
  }
  const said = (s) => rich(s.replace(/\]\]\/?(?=[ぁ-んァ-ヶ一-龠『「])/g, ' ').replace(/\[\[|\]\]/g, '').replace(/。\//g, '。').replace(/\//g, ''));   // せりふを読む文に
  const IC = {
    home: '<path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>', list: '<path d="M4 5h7v6H4zM13 5h7v6h-7zM4 13h7v6H4zM13 13h7v6h-7z"/>', rev: '<path d="M20 12a8 8 0 1 1-2.6-5.9M20 3v5h-5"/>', rec: '<path d="M5 20v-7M12 20V4M19 20v-10"/>',
    play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>', pause: '<path d="M8 5v14M16 5v14"/>', back: '<path d="M18 5.5v13L9 12zM6 5v14" fill="currentColor"/>', next: '<path d="M6 5.5v13l9-6.5zM18 5v14" fill="currentColor"/>', close: '<path d="M6 6l12 12M18 6 6 18"/>', on: '<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>', off: '<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/>', text: '<path d="M5 6h14M5 11h14M5 16h9"/>', ok: '<path d="M5 12.5 10 17.5 19 7"/>', find: '<circle cx="11" cy="11" r="6"/><path d="M15.5 15.5 20 20"/>', fire: '<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-3.500 2-4.500.3 1.500 1 2.300 2 2.500C9.500 9 10.500 5.500 12 3z" fill="currentColor"/>',
  };
  const ic = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

  /* ---------- 教材 ---------- */
  const SUBJ = ['英語', '数学', '理科', '社会'], KEYS = { 英語: 'en', 数学: 'ma', 理科: 'sc', 社会: 'so' }, GRADE = ['全学年', '中1', '中2', '中3', '高1', '高2', '高3'];
  const ALL = (window.PACKS || []).flatMap((p) => p.shorts.map((s) => ({ ...s, subject: p.subject }))), BY = new Map(ALL.map((s) => [s.id, s]));
  const tag = (s) => `${GRADE[s.grade]} ${esc(s.course || s.subject)}`;

  /* ---------- 記録（鍵の名前と前の版の中身は、そのまま引きつぐ） ---------- */
  const KEY = 'sukima-study-v1', GKEY = 'sukima-grade-v1', SKEY = 'sukima-sound-v1', OKEY = 'sukima-option-v1';
  const S = { xp: 0, streak: 0, lastDay: '', today: { date: '', ids: [] }, subj: {}, seen: {}, rev: {}, days: {}, plan: {}, last: null, ...(store.get(KEY, {}) || {}) };
  const O = { rate: 1, size: 0, ...(store.get(OKEY, {}) || {}) }, saveO = () => store.set(OKEY, O), save = () => store.set(KEY, S);
  let sound = store.get(SKEY, 'on') !== 'off', grade = +store.get(GKEY, 0) || 0, askGrade = store.get(GKEY, null) === null;
  const todayIds = () => { if (S.today.date !== day()) S.today = { date: day(), ids: [] }; return S.today.ids; };
  const levelOf = (xp) => Math.floor(Math.sqrt(xp / 25)) + 1, levelAt = (l) => 25 * (l - 1) ** 2;
  const streak = () => (S.lastDay === day() || S.lastDay === day(-1) ? S.streak : 0);
  const STEP = [1, 3, 7, 21];                                        // 正解するたびに、次の復習までの日数をのばす
  const due = () => Object.keys(S.rev).filter((id) => BY.has(id) && S.rev[id].due <= day()).sort((a, b) => (S.rev[a].due < S.rev[b].due ? -1 : 1));
  const state = (id) => (S.rev[id]?.ng ? 'ng' : S.seen[id] ? 'ok' : '');   // ok 正解した・ng 直近でまちがえた
  function record(s, ok) {                                           // クイズに答えたとき
    const first = !S.seen[s.id], add = first ? (ok ? 10 : 3) : ok ? 2 : 1, lv = levelOf(S.xp), q = S.rev[s.id], T = todayIds();
    S.xp += add; S.seen[s.id] = 1; if (!T.includes(s.id)) T.push(s.id); S.days[day()] = (S.days[day()] || 0) + 1;
    const c = (S.subj[s.subject] ??= { c: 0, t: 0 }); c.t++; if (ok) c.c++;
    if (S.lastDay !== day()) { S.streak = S.lastDay === day(-1) ? S.streak + 1 : 1; S.lastDay = day(); }
    const early = q && ok && !q.ng && q.due > day(), n = !ok ? 0 : q?.ng ? 0 : early ? q.n : (q ? q.n + 1 : 0);
    if (ok && n >= STEP.length) delete S.rev[s.id]; else if (!early) S.rev[s.id] = { n, due: day(STEP[n]), ...(ok ? {} : { ng: 1 }) };
    for (const d of Object.keys(S.days)) if (d < day(-70)) delete S.days[d];
    save(); return { add, up: levelOf(S.xp) > lv ? levelOf(S.xp) : 0 };
  }
  const inGrade = (s, g = grade) => !g || s.grade === g;
  // きょうの4本：教科ごとに1本。まだ見ていない順。全部見た教科は、いちばん前に見たものから
  function plan() {
    if (S.plan.date === day() && S.plan.g === grade && S.plan.ids.every((i) => BY.has(i))) return S.plan.ids.map((i) => BY.get(i));
    const ids = SUBJ.map((sub) => { const L = ALL.filter((s) => s.subject === sub && inGrade(s)), n = L.filter((s) => !S.seen[s.id]); return (n[0] || L.sort((a, b) => (S.rev[a.id]?.due || '') < (S.rev[b.id]?.due || '') ? -1 : 1)[0])?.id; }).filter(Boolean);
    S.plan = { date: day(), g: grade, ids }; save(); return ids.map((i) => BY.get(i));
  }

  /* ---------- 画面 ---------- */
  let tab = 'home', sub = '英語', word = '';
  const img = (n, c = '') => `<img class="${c}" src="art/cast-${n}.webp" alt="">`;
  const thumb = (s) => `<span class="th s-${KEYS[s.subject]}"><img src="thumb/${s.id}.webp" alt="" loading="lazy" width="480" height="360"></span>`;
  const mark = (id) => (state(id) === 'ok' ? `<span class="mk ok">${ic('ok')}正解</span>` : state(id) === 'ng' ? '<span class="mk ng">復習しよう</span>' : '');
  const card = (s, big) => `<button class="card s-${KEYS[s.subject]} ${big ? 'big' : ''}" type="button" data-open="${s.id}">${thumb(s)}<span class="ct"><span class="tag">${tag(s)}</span><b class="tt">${esc(s.title)}</b><span class="hk">${rich(s.hook.replace(/\n/g, '　'))}</span>${mark(s.id)}</span></button>`;
  const bar = (v, c = '') => `<span class="bar ${c}"><i style="width:${Math.round(clamp(v, 0, 1) * 100)}%"></i></span>`;
  // テスト前のプリント（BOOTH・有料）の案内。値段と「おうちの人に」を必ず書く。商品を足したら PRINTS に1行足す（絵は art/print-*.webp）
  const PRINTS = [['plan', 'テスト2週間の 計画セット', 9430115, 200], ['anki', '英単語・漢字の 暗記チェック表', 9472568, 200]];
  const prints = () => `<section class="prints"><h2>テスト前の プリント <small>有料・PDF</small></h2>${PRINTS.map(([k, n, id, yen]) => `<a class="pr" href="https://leveluplifts.booth.pm/items/${id}" target="_blank" rel="noopener"><img src="art/print-${k}.webp" alt="" loading="lazy" width="200" height="200"><span><b>${n}</b><small>${yen}円・A4で印刷して 書きこめる</small><i>BOOTHで 中を見る</i></span></a>`).join('')}<p>買うときは、おうちの人に聞いてからね。動画とクイズは、無料だよ。</p></section>`;
  const PAGES = {
    home() {
      const P = plan(), T = todayIds(), done = P.filter((s) => T.includes(s.id)).length, D = due().length, nx = P.find((s) => !T.includes(s.id)), sk = streak(), l = S.last && BY.get(S.last.id);
      const msg = !P.length ? 'この学年の動画は、いま作っているよ。' : done === P.length ? 'きょうの分、ぜんぶ終わり！<br>よくがんばったね。' : done ? `あと${P.length - done}本だよ。<br>その調子！` : Object.keys(S.seen).length ? 'おかえり！<br>1本30秒、いっしょに見よう。' : 'はじめまして！<br>1本30秒で、わかるようになるよ。';
      return `<header class="hero"><div class="stat"><button class="gr" type="button" data-act="grade">${GRADE[grade]}<small>変える</small></button><span class="fire ${sk ? 'on' : ''}">${ic('fire')}${sk}日</span><span class="lv">レベル ${levelOf(S.xp)}</span></div>
        <div class="talk"><p class="say">${msg}</p>${img(done && done === P.length ? 'hi' : 'buddy', 'who')}</div></header>
        <section><h2>きょうの${P.length || 4}本 <small>${done}／${P.length}</small></h2>${bar(P.length ? done / P.length : 0)}
        ${nx ? `<button class="go s-${KEYS[nx.subject]}" type="button" data-open="${nx.id}">${ic('play')}<span><small>${done ? 'つぎは' : 'はじめる'}</small>${esc(nx.title)}</span></button>` : ''}
        <div class="grid">${P.map((s) => card(s, 1)).join('')}</div></section>
        ${l && !S.seen[l.id] && !P.includes(l) ? `<section><h2>つづきから</h2>${card(l)}</section>` : ''}
        ${D ? `<button class="revcall" type="button" data-tab="rev">${img('think')}<span><b>復習が ${D}問 あるよ</b><small>忘れかけた今が、いちばん覚えられる</small></span></button>` : ''}
        <section><h2>教科から えらぶ</h2><div class="subs">${SUBJ.map((x) => { const L = ALL.filter((s) => s.subject === x && inGrade(s)), n = L.filter((s) => S.seen[s.id]).length; return `<button class="sub s-${KEYS[x]}" type="button" data-sub="${x}"><b>${x}</b><small>${n}／${L.length}本</small>${bar(L.length ? n / L.length : 0)}</button>`; }).join('')}</div></section>${prints()}`;
    },
    list() {
      const w = word.trim().toLowerCase(), hit = (s) => !w || [s.title, s.hook, s.course, s.subject, JSON.stringify(s.lines)].join(' ').toLowerCase().includes(w), L = ALL.filter((s) => (w ? hit(s) : s.subject === sub && inGrade(s))), G = {};
      L.forEach((s) => (G[`${GRADE[s.grade]} ${s.course || s.subject}`] ??= []).push(s)); const ks = Object.keys(G).sort((a, b) => G[a][0].grade - G[b][0].grade);
      return `<h1>単元</h1><label class="find">${ic('find')}<input id="find" type="search" placeholder="ことばで さがす（例：光合成）" value="${esc(word)}" aria-label="ことばでさがす"></label>
        <div class="seg" role="group" aria-label="教科">${SUBJ.map((x) => `<button type="button" class="s-${KEYS[x]}" data-sub="${x}" aria-pressed="${!w && x === sub}">${x}</button>`).join('')}</div>
        <div class="grs" role="group" aria-label="学年">${GRADE.map((g, i) => `<button type="button" data-grade="${i}" aria-pressed="${i === grade}">${g}</button>`).join('')}</div>
        <div id="found">${ks.map((k) => `<section><h2>${esc(k)} <small>${G[k].filter((s) => S.seen[s.id]).length}／${G[k].length}本</small></h2>${G[k].map((s) => card(s)).join('')}</section>`).join('') || `<div class="empty">${img('think')}<p>${w ? '見つからなかったよ。<br>べつの ことばで さがしてみて。' : `${GRADE[grade]}の${sub}は、いま作っているよ。<br>まいにち ふえるから、待っていてね。`}</p></div>`}</div>`;
    },
    rev() {
      const D = due(), W = Object.keys(S.rev).filter((id) => BY.has(id) && !D.includes(id)).sort((a, b) => (S.rev[a].due < S.rev[b].due ? -1 : 1)), when = (d) => { const n = Math.round((new Date(d + 'T00:00') - new Date(day() + 'T00:00')) / 864e5); return n === 1 ? 'あした' : `${n}日後`; };
      return `<h1>復習</h1>${D.length ? `<div class="talk"><p class="say">きょうは ${D.length}問。<br>クイズだけで、すぐ終わるよ！</p>${img('buddy', 'who')}</div><button class="go" type="button" data-act="quiz">${ic('play')}<span><small>クイズだけで 復習</small>${Math.min(10, D.length)}問 はじめる</span></button><section><h2>きょうの分</h2>${D.map((i) => card(BY.get(i))).join('')}</section>` : `<div class="empty">${img(W.length ? 'hi' : 'pip')}<p>${W.length ? 'きょうの復習は、ありません。<br>つぎの分は、下のとおりだよ。' : '動画を見てクイズに答えると、<br>忘れたころに、ここに出てくるよ。'}</p></div>`}
        ${W.length ? `<section><h2>これからの分</h2>${W.slice(0, 20).map((i) => `<div class="wait s-${KEYS[BY.get(i).subject]}"><span class="tag">${tag(BY.get(i))}</span><b>${esc(BY.get(i).title)}</b><small>${when(S.rev[i].due)}</small></div>`).join('')}</section>` : ''}`;
    },
    rec() {
      const l = levelOf(S.xp), a = levelAt(l), b = levelAt(l + 1), W = Array.from({ length: 28 }, (_, i) => day(i - 27)), n = Object.keys(S.seen).filter((i) => BY.has(i)).length;
      return `<h1>きろく</h1><div class="box lvbox"><b>レベル ${l}</b><small>つぎのレベルまで あと${b - S.xp}ポイント</small>${bar((S.xp - a) / (b - a))}</div>
        <div class="nums"><div class="box"><b>${streak()}</b><small>れんぞく日数</small></div><div class="box"><b>${n}</b><small>見た動画</small></div><div class="box"><b>${S.xp}</b><small>ポイント</small></div></div>
        <section><h2>この4週間</h2><div class="cal" role="img" aria-label="この4週間で勉強した日は${W.filter((d) => S.days[d]).length}日">${W.map((d) => `<i class="c${Math.min(3, S.days[d] || 0)} ${d === day() ? 'now' : ''}"></i>`).join('')}</div></section>
        <section><h2>教科ごとの正解</h2>${SUBJ.map((x) => { const c = S.subj[x] || { c: 0, t: 0 }; return `<div class="acc s-${KEYS[x]}"><b>${x}</b>${bar(c.t ? c.c / c.t : 0)}<small>${c.t ? `${Math.round(c.c / c.t * 100)}%` : 'まだ'}</small></div>`; }).join('')}</section>
        <section><h2>設定</h2><div class="set"><span>学年</span><button type="button" data-act="grade">${GRADE[grade]}</button></div><div class="set"><span>音</span><button type="button" data-act="sound" aria-pressed="${sound}">${sound ? 'あり' : 'なし'}</button></div><div class="set"><span>話す速さ</span><button type="button" data-act="rate">${O.rate}倍</button></div></section>
        <section class="note"><h2>このアプリについて</h2><p>ログインも、ほかの会社の広告もありません。有料なのは、ホームで案内しているプリントだけです。記録は、この端末のブラウザの中だけに保存されます。</p><p>声：VOICEVOX:四国めたん、VOICEVOX:白上虎太郎、Kokoro-82M（Apache-2.0）<br>イラスト：Noto Emoji（Apache-2.0）ほか　文字：M PLUS Rounded 1c（OFL）<br>立体：three.js（MIT）　地図の形：Natural Earth</p></section>`;
    },
  };
  const TABS = [['home', 'home', 'きょう'], ['list', 'list', '単元'], ['rev', 'rev', '復習'], ['rec', 'rec', 'きろく']];
  function paint(top) {
    $('#page').innerHTML = PAGES[tab](); $('#page').className = 'page p-' + tab; const D = due().length;
    $('#tabs').innerHTML = TABS.map(([k, i, n]) => `<button type="button" data-tab="${k}" ${k === tab ? 'aria-current="page"' : ''}>${ic(i)}<span>${n}</span>${k === 'rev' && D ? `<em>${D}</em>` : ''}</button>`).join(''); if (top) scrollTo(0, 0);
  }
  let tt; const toast = (s) => { const e = $('#toast'); e.textContent = s; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 2200); };
  function sheet(html, cls = '') { closeSheet(); const w = document.createElement('div'); w.className = 'sheet ' + cls; w.innerHTML = `<div class="sh" role="dialog" aria-modal="true">${html}</div>`; w.addEventListener('click', (e) => { if (e.target === w && !cls.includes('must')) closeSheet(); }); document.body.append(w); $('button', w)?.focus({ preventScroll: true }); return w; }
  const closeSheet = () => $('.sheet')?.remove();
  function pickGrade() { sheet(`${askGrade ? img('hi') : ''}<h2>${askGrade ? '学年を えらんでね' : '学年を 変える'}</h2><div class="gp">${GRADE.map((g, i) => `<button type="button" data-grade="${i}" aria-pressed="${!askGrade && i === grade}">${g}</button>`).slice(1).join('')}<button type="button" class="wide" data-grade="0" aria-pressed="${!askGrade && !grade}">全学年</button></div><small>あとから、いつでも変えられます</small>`, askGrade ? 'must' : ''); }
  const setSound = (v) => { sound = v; store.set(SKEY, v ? 'on' : 'off'); au.muted = !v; };
  const RATES = [1, 1.25, 1.5, 0.75], nextRate = () => { O.rate = RATES[(RATES.indexOf(O.rate) + 1) % 4]; saveO(); au.playbackRate = O.rate; };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.open) return play(BY.get(d.open));
    if (d.tab) { tab = d.tab; return paint(1); }
    if (d.sub) { sub = d.sub; word = ''; const same = tab === 'list'; tab = 'list'; return paint(!same); }
    if (d.grade) { grade = +d.grade; askGrade = false; store.set(GKEY, String(grade)); closeSheet(); return paint(); }
    if (d.act === 'grade') return pickGrade();
    if (d.act === 'sound') { setSound(!sound); return paint(); }
    if (d.act === 'rate') { nextRate(); return paint(); }
    if (d.act === 'quiz') return quizRun(due().slice(0, 10).map((i) => BY.get(i)));
  });
  document.addEventListener('input', (e) => { if (e.target.id !== 'find' || e.isComposing) return; word = e.target.value; refind(); });
  document.addEventListener('compositionend', (e) => { if (e.target.id === 'find') { word = e.target.value; refind(); } });
  function refind() { const t = document.createElement('div'); t.innerHTML = PAGES.list(); $('#found').replaceWith($('#found', t)); $('.seg').replaceWith($('.seg', t)); }

  /* ---------- クイズだけの復習 ---------- */
  function quizRun(L) {
    const P = $('#player'); let i = 0, good = 0; P.hidden = false; P.className = 'player qz'; document.body.classList.add('lock');
    const step = () => {
      const s = L[i];
      if (!s) { P.innerHTML = `<div class="qbox end">${img(good === L.length ? 'hi' : 'buddy')}<h2>${L.length}問中 ${good}問 正解！</h2><p>${good === L.length ? 'かんぺき！ つぎは、もっと先の日に出すね。' : 'まちがえた問題は、あしたもう一度出すよ。'}</p><button class="main" type="button" id="qe">おわる</button></div>`; $('#qe').onclick = closePlayer; $('#qe').focus(); return; }
      P.innerHTML = `<div class="ptop"><button type="button" class="x" aria-label="閉じる">${ic('close')}</button>${bar(i / L.length)}<span>${i + 1}／${L.length}</span></div><div class="qbox s-${KEYS[s.subject]}"><span class="tag">${tag(s)}</span><h2>${rich(s.quiz.question)}</h2><div class="chs">${s.quiz.choices.map((c, n) => `<button type="button" data-c="${n}"><i>${'ABC'[n]}</i><span>${rich(c)}</span></button>`).join('')}</div><div class="ans" aria-live="polite"></div></div>`;
      $('.x', P).onclick = closePlayer;
      $$('[data-c]', P).forEach((b) => { b.onclick = () => { const ok = +b.dataset.c === s.quiz.answer; if (ok) good++; const r = record(s, ok); paintChoice(P, s, +b.dataset.c); $('.ans', P).innerHTML = `<div class="res ${ok ? 'ok' : 'ng'}"><b>${ok ? 'せいかい！' : 'おしい！'}<small>＋${r.add}ポイント</small></b><p>${said(s.quiz.explain)}</p></div><button class="main" type="button" id="qn">つぎへ</button><button class="subb" type="button" id="qv">動画で 見直す</button>`; $('#qn').onclick = () => { i++; step(); }; $('#qv').onclick = () => play(s, 0, () => { P.className = 'player qz'; i++; step(); }); $('#qn').focus({ preventScroll: true }); $('#qn').scrollIntoView({ block: 'nearest' }); }; });
    }; step();
  }
  function paintChoice(P, s, n) { $$('[data-c]', P).forEach((b) => { const k = +b.dataset.c; b.disabled = true; b.classList.toggle('ok', k === s.quiz.answer); b.classList.toggle('ng', k === n && n !== s.quiz.answer); }); }

  /* ---------- 動画を見る画面 ---------- */
  const au = new Audio(); au.preload = 'auto'; au.preservesPitch = true; au.muted = !sound;
  const JS = {}, script = (src) => (JS[src] ??= new Promise((r, x) => { const s = document.createElement('script'); s.src = src; s.onload = r; s.onerror = () => { delete JS[src]; x(new Error(src)); }; document.head.append(s); }));
  let show = null, cur = null;
  const SIZES = [720, 540, 400];
  function closePlayer() { stop(); const P = $('#player'); P.hidden = true; P.innerHTML = ''; document.body.classList.remove('lock'); if (history.state?.play) history.back(); paint(); }
  function stop() { if (cur) { cancelAnimationFrame(cur.raf); cur.dead = true; cur = null; } au.pause(); }
  addEventListener('popstate', () => { if (!$('#player').hidden) closePlayer(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && cur?.on) cur.toggle(false); });

  function play(s, tapped = 1, done = null) {
    stop(); closeSheet(); const P = $('#player'), c = cur = { s, t: 0, on: false, ph: 'load', raf: 0, slow: 0, n: 0, done };
    P.hidden = false; P.className = `player s-${KEYS[s.subject]}`; document.body.classList.add('lock'); if (!history.state?.play && location.protocol !== 'file:') try { history.pushState({ play: 1 }, ''); } catch { /* なくてもよい */ }
    P.innerHTML = `<div class="stage"><div class="view" id="view"><img class="wait0" src="thumb/${s.id}.webp" alt=""><canvas id="over" aria-hidden="true"></canvas><button type="button" class="tapzone" aria-label="止める・再開する"></button><div class="center" id="center"><span class="spin" role="status" aria-label="読みこみ中"></span></div></div>
      <div class="ptop"><button type="button" class="x" aria-label="閉じる">${ic('close')}</button><div class="seek" id="seek" role="slider" tabindex="0" aria-label="再生の位置" aria-valuemin="0" aria-valuemax="100"><i></i></div><button type="button" class="rate" aria-label="話す速さ">${O.rate}倍</button></div>
      <div class="qwrap" id="qwrap" hidden></div>
      <div class="ctl" id="ctl"><button type="button" data-k="text" aria-label="文字で読む">${ic('text')}<small>文字で読む</small></button><button type="button" data-k="back" aria-label="1つ前のせりふ">${ic('back')}<small>もう一回</small></button><button type="button" data-k="play" class="pl" aria-label="再生・停止">${ic('pause')}</button><button type="button" data-k="next" aria-label="つぎのせりふ">${ic('next')}<small>つぎへ</small></button><button type="button" data-k="snd" aria-label="音">${ic(sound ? 'on' : 'off')}<small>音</small></button></div></div>`;
    const over = $('#over'), g = over.getContext('2d'), url = `audio/${s.id}.mp3`; let T, clock = 0, last = 0, turn = 0;
    au.muted = !sound; au.src = url; if (tapped) au.play().then(() => { if (!c.on && !c.dead) { au.pause(); au.currentTime = 0; } }, () => {});   // 押した瞬間に鳴らして、あとから音を出せるようにする（iPhone 用）
    S.last = { id: s.id }; save();
    const icon = () => { $('.pl', P).innerHTML = ic(c.on ? 'pause' : 'play'); $('#center').innerHTML = c.on || c.ph === 'quiz' || c.ph === 'end' ? '' : `<span class="bigplay">${ic('play')}</span>`; };
    const seek = (t) => { c.t = clamp(t, 0, T.e); try { au.currentTime = c.t; } catch { /* 音がなくても進む */ } clock = c.t; };
    c.toggle = (v = !c.on) => {
      if (c.ph === 'load' || c.ph === 'quiz') return; if (c.ph === 'end') { again(); return; } c.on = v; last = performance.now(); clock = c.t;
      if (v) { au.playbackRate = O.rate; if (Math.abs(au.currentTime - c.t) > 0.3) au.currentTime = c.t; au.play().catch((e) => { if (e.name === 'NotAllowedError' && !c.dead) { c.on = false; icon(); } }); } else au.pause(); icon();
    };
    const again = () => { c.ph = 'play'; c.answered = c.answered ?? false; show.ans = c.answered ? 'ok' : false; $('#qwrap').hidden = true; $('#ctl').hidden = false; closeSheet(); seek(0); c.toggle(true); };
    const starts = () => { const o = []; for (const q of T.c) if (o[q[2]] === undefined) o[q[2]] = Math.max(0, q[0] - 0.05); return o.filter((x) => x !== undefined && x < T.e); };
    c.jump = (d) => { if (c.ph !== 'play') { if (d < 0 && c.ph === 'quiz') { c.ph = 'play'; show.ans = false; $('#qwrap').hidden = true; $('#ctl').hidden = false; const Z = starts().filter((x) => x < T.q); seek(Z[Z.length - 2]); c.toggle(true); } return; } const Z = starts(), k = Z.findLastIndex ? Z.findLastIndex((x) => x <= c.t + 0.01) : 0; let n = d < 0 ? (c.t - Z[k] > 1.2 ? k : k - 1) : k + 1; n = Math.max(0, n); if (Z[n] === undefined || (!c.answered && Z[n] > T.q)) return seek(c.answered ? T.e - 0.1 : T.q - 0.1); seek(Z[n]); };
    c.pick = (n) => { if (c.ph !== 'quiz' || c.picked != null) return; const ok = n === s.quiz.answer; c.picked = n; c.ok = ok; c.r = record(s, ok); c.answered = true; show.ans = ok ? 'ok' : 'ng'; paintChoice($('#qwrap'), s, n); c.ph = 'play'; seek(T.a); c.toggle(true); if (navigator.vibrate) try { navigator.vibrate(ok ? 30 : [20, 60, 20]); } catch { /* なくてもよい */ } };
    function ask() {
      c.ph = 'quiz'; c.on = false; c.picked = null; au.pause(); turn = performance.now(); show.ans = 'wait'; $('#center').innerHTML = ''; $('#ctl').hidden = true; const q = $('#qwrap'); q.hidden = false;
      q.innerHTML = `<div class="chs">${s.quiz.choices.map((x, i) => `<button type="button" data-c="${i}"><i>${'ABC'[i]}</i><span>${rich(x)}</span></button>`).join('')}</div>`; $$('[data-c]', q).forEach((b) => (b.onclick = () => c.pick(+b.dataset.c)));
    }
    function end() {
      c.ph = 'end'; c.on = false; au.pause(); const L = plan(), T0 = todayIds(), nx = L.find((x) => x !== s && !T0.includes(x.id)) || ALL.find((x) => x.subject === s.subject && x.grade === s.grade && !S.seen[x.id]) || ALL.find((x) => inGrade(x) && !S.seen[x.id]); if (!S.seen[s.id]) { S.last = { id: s.id }; } else if (S.last?.id === s.id) S.last = null; save();
      const q = $('#qwrap'), r = c.r || { add: 0 }; q.hidden = false; $('#ctl').hidden = true; q.innerHTML = `<div class="res ${c.ok ? 'ok' : 'ng'}"><b>${c.ok ? 'せいかい！' : 'おしい！'}${r.add ? `<small>＋${r.add}ポイント</small>` : ''}</b><p>${r.up ? `レベル${r.up}に なったよ！` : c.ok ? '忘れたころに、復習に出すね。' : 'あしたの復習に、入れておいたよ。'}</p></div><p class="why">${said(s.quiz.explain)}</p>
        ${done ? '<button type="button" class="main" id="nx">復習に もどる</button>' : nx ? `<button type="button" class="main s-${KEYS[nx.subject]}" id="nx"><small>つぎは ${tag(nx)}</small>${esc(nx.title)}</button>` : '<button type="button" class="main" id="nx">ホームへ もどる</button>'}<div class="two"><button type="button" class="subb" id="ag">もう一回 見る</button><button type="button" class="subb" id="hm">${done ? 'やめる' : 'ホームへ'}</button></div>`;
      $('#nx').onclick = () => { if (done) { stop(); done(); } else if (nx) play(nx); else closePlayer(); }; $('#ag').onclick = () => { c.r = null; again(); }; $('#hm').onclick = closePlayer; $('#nx').focus({ preventScroll: true });
    }
    function script2() {   // 会話を文字で読む。押した所から再生
      const on = c.on; if (on) c.toggle(false); const w = sheet(`<h2>${esc(s.title)}</h2><div class="chat">${s.lines.map(([h, x], i) => `<button type="button" class="${h[0]}" data-line="${i}">${said(x)}</button>`).join('')}</div><button type="button" class="main" id="cl">とじる</button>`, `read s-${KEYS[s.subject]}`); $('#cl', w).onclick = () => { closeSheet(); if (on) c.toggle(true); };
      $$('[data-line]', w).forEach((b) => (b.onclick = () => { closeSheet(); if (!T || !show || c.ph === 'quiz') return; seek(starts()[+b.dataset.line]); c.ph = 'play'; $('#qwrap').hidden = true; $('#ctl').hidden = false; c.toggle(true); }));
    }
    $('.x', P).onclick = closePlayer; $('.tapzone', P).onclick = () => c.toggle(); $('.rate', P).onclick = (e) => { nextRate(); e.currentTarget.textContent = O.rate + '倍'; clock = c.t; last = performance.now(); };
    $$('[data-k]', P).forEach((b) => (b.onclick = () => ({ text: script2, back: () => c.jump(-1), next: () => c.jump(1), play: () => c.toggle(), snd: () => { setSound(!sound); b.innerHTML = ic(sound ? 'on' : 'off') + '<small>音</small>'; } })[b.dataset.k]()));
    const sk = $('#seek'), drag = (e) => { if (!T || c.ph !== 'play') return; const r = sk.getBoundingClientRect(); seek(Math.min(clamp((e.clientX - r.left) / r.width, 0, 1) * T.e, c.answered ? T.e : T.q - 0.1)); };
    sk.onpointerdown = (e) => { sk.setPointerCapture(e.pointerId); drag(e); sk.onpointermove = drag; }; sk.onpointerup = sk.onpointercancel = () => { sk.onpointermove = null; };
    c.key = (k) => { if ($('.sheet')) return; if (c.ph === 'quiz' && '123'.includes(k)) c.pick(+k - 1); else if (k === ' ') c.toggle(); else if (k === 'ArrowLeft') c.jump(-1); else if (k === 'ArrowRight') c.jump(1); else return; return true; };
    const frame = (now) => {
      if (c.dead) return; c.raf = requestAnimationFrame(frame); if (now - (c.fr ?? 0) < 30) return; const gap = now - (c.fr ?? now); c.fr = now;
      if (c.on) { const dt = Math.min(0.25, (now - last) / 1000) * O.rate; last = now; clock += dt; const a = au.currentTime; if (!au.paused && !au.error && au.readyState > 1) { if (Math.abs(a - clock) > 0.12) clock = a; else clock += (a - clock) * 0.1; } c.t = clock; if (c.ph === 'play' && !c.answered && c.t >= T.q) { c.t = T.q; ask(); } else if (c.t >= T.e) { c.t = T.e; end(); } }
      const t = c.ph === 'quiz' ? T.q + 0.12 + (T.a - T.q - 0.3) * (0.5 - 0.5 * Math.cos((now - turn) / 1000)) : c.t; show.draw(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, over.width, over.height); g.setTransform(over.width / 1080, 0, 0, over.width / 1080, 0, 0); show.over(g, t);
      if (c.seg !== (c.seg = Math.round(c.t / T.e * 200))) { $('i', sk).style.width = c.seg / 2 + '%'; sk.setAttribute('aria-valuenow', Math.round(c.seg / 2)); }
      if (c.on && ++c.n > 20) { c.slow = c.slow * 0.94 + gap * 0.06; if (c.n > 70 && c.slow > 52 && O.size < 2) { O.size++; saveO(); show.size(SIZES[O.size]); c.n = 0; c.slow = 0; } }   // 重い端末では、自動で絵を軽くする
    };
    (async () => {
      try {
        await Promise.all([script('engine.js'), script(`audio/${s.id}.js`)]); T = window.T[s.id]; if (c.dead) return;
        show ??= window.StudyShow({ q: 0.6, w: SIZES[O.size], app: 1, sm: 1024, calm: matchMedia('(prefers-reduced-motion: reduce)').matches }); await show.load(s, T, ''); if (c.dead) return; show.gl.id = 'gl'; show.gl.setAttribute('aria-hidden', 'true'); $('#view').prepend(show.gl); $('.wait0', P).remove(); over.width = 720; over.height = 1280; c.ph = 'play'; c.raf = requestAnimationFrame(frame); if (tapped) c.toggle(true); else { c.t = 0.9; icon(); c.t = 0; }
      } catch (e) { console.warn(e); if (c.dead) return; show = null; $('#center').innerHTML = ''; plain(); }
    })();
    function plain() {   // 立体を出せない端末：文字とクイズで学べるようにする
      c.ph = 'text'; $('#view').innerHTML = ''; $('#ctl').hidden = true; const q = $('#qwrap'); q.hidden = false; q.classList.add('plain'); q.innerHTML = `<p class="soft">この端末では、立体の絵を出せませんでした。文字で読めます。</p><h2>${esc(s.title)}</h2><div class="chat">${s.lines.map(([h, x]) => `<p class="${h[0]}">${said(x)}</p>`).join('')}</div><h2>${rich(s.quiz.question)}</h2><div class="chs">${s.quiz.choices.map((x, i) => `<button type="button" data-c="${i}"><i>${'ABC'[i]}</i><span>${rich(x)}</span></button>`).join('')}</div><div class="ans"></div>`;
      $$('[data-c]', q).forEach((b) => (b.onclick = () => { const n = +b.dataset.c, ok = n === s.quiz.answer, r = record(s, ok); paintChoice(q, s, n); $('.ans', q).innerHTML = `<div class="res ${ok ? 'ok' : 'ng'}"><b>${ok ? 'せいかい！' : 'おしい！'}<small>＋${r.add}ポイント</small></b><p>${said(s.quiz.explain)}</p></div>`; }));
    }
  }
  document.addEventListener('keydown', (e) => { if (e.target.matches?.('input')) return; if (e.key === 'Escape') { if ($('.sheet:not(.must)')) return closeSheet(); if (!$('#player').hidden) return closePlayer(); } if (cur && !(e.key === ' ' && e.target.closest?.('.qwrap,.sheet')) && cur.key?.(e.key)) e.preventDefault(); });

  /* ---------- 始まり ---------- リンク：?g=j1〜j3・h1〜h3、&s=<id>（YouTube の説明欄から、その動画が開く） */
  const q = new URLSearchParams(location.search), m = /^([jh])([1-3])$/.exec(q.get('g') || ''); if (m) { grade = +m[2] + (m[1] === 'h' ? 3 : 0); askGrade = false; store.set(GKEY, String(grade)); }
  if (!(grade >= 0 && grade <= 6)) grade = 0;
  window.APP = { get cur() { return cur; }, get show() { return show; }, S };   // 確かめるとき用
  paint(); const s0 = BY.get(q.get('s')); if (s0) play(s0, 0); else if (askGrade) pickGrade();
})();
