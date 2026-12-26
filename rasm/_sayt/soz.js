/* 🖼 So'z darsi: rasmli so'zlar, 5 xil rangli mashq, tezkor ketma-ket. index.html dan Soz.open({...}) bilan ochiladi. */
(function () {
  var SZ = { C: null, W: [], by: {}, st: {}, ov: null, q: [], i: 0, ok: 0, tot: 0, combo: 0, mx: 0, t0: 0, tl: 300, tm: 0, au: {}, pl: null, again: {}, pool: [], idx: -1, rev: false, fin: false, pause: false, xp: 0, lock: false, sess: [] };
  var PER = 7, TIME = 300, DAYS = [1, 1, 3, 7, 14, 30];
  var OKS = ["Ofarin!", "To'g'ri!", "Zo'r!", "Aynan shu!", "Barakalla!", "Juda yaxshi!"], BADS = ["Hechqisi yo'q!", "Deyarli!", "Eslab qol!", "Yana uchratamiz!"];
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function tw(w) { return SZ.C.en ? w.en : w.ru; }
  function img(w) { return '<img src="soz/rasm/' + w.id + '.webp" alt="" draggable="false">'; }
  function key() { return "sz:" + (SZ.C.en ? "en" : "ru") + ":" + (SZ.C.uid || ""); }
  function load() { try { return JSON.parse(localStorage.getItem(key()) || "{}"); } catch (e) { return {}; } }
  function save() { try { localStorage.setItem(key(), JSON.stringify(SZ.st)); } catch (e) {} }
  function spellable(w) { var t = tw(w); return /^[^\s\-]{3,9}$/.test(t); }
  function vib(n) { try { if (navigator.vibrate) navigator.vibrate(n); } catch (e) {} }

  /* ---- ovoz ---- */
  function say(w) {
    var t = tw(w);
    if (!SZ.au[t]) SZ.au[t] = SZ.C.say(t, w);
    return SZ.au[t].then(function (b64) {
      if (!b64) return;
      try { if (SZ.pl) SZ.pl.pause(); SZ.pl = new Audio(SZ.C.aSrc(b64)); var p = SZ.pl.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
    });
  }
  function play(b64) { return new Promise(function (res) { if (!b64) return res(); try { if (SZ.pl) SZ.pl.pause(); var a = SZ.pl = new Audio(SZ.C.aSrc(b64)); a.onended = a.onerror = function () { res(); }; var p = a.play(); if (p && p.catch) p.catch(function () { res(); }); } catch (e) { res(); } }); }
  function sayUz(w) { var t = w.uz; if (!t || !SZ.C.sayu) return Promise.resolve(); var k = "uz:" + t; if (!SZ.au[k]) SZ.au[k] = SZ.C.sayu(t, w); return SZ.au[k]; }
  function sayBoth(w) { var t = tw(w); if (!SZ.au[t]) SZ.au[t] = SZ.C.say(t, w); var u = sayUz(w); return SZ.au[t].then(play).then(function () { return u; }).then(play); }
  function preload(ws) { var i = 0; (function nx() { if (i >= ws.length || !SZ.ov || SZ.ov.style.display === "none") return; var w = ws[i++], t = tw(w); if (!SZ.au[t]) SZ.au[t] = SZ.C.say(t, w); SZ.au[t].then(nx, nx); })(); }

  /* ---- bosh ekran ---- */
  function sozCum(d) { return d <= 0 ? 0 : d <= 45 ? Math.floor(d * 61 / 45) : 61 + d - 45; }
  function cumU(d) { return SZ.C.cum ? SZ.C.cum(d) : sozCum(d); }
  function unlocked() { return Math.min(Math.ceil(SZ.W.length / PER), cumU(SZ.C.done || 0) + 1); }
  function sessWords(n) { return SZ.W.slice(n * PER, n * PER + PER); }
  function dueWords() { var now = Date.now(), a = []; for (var id in (SZ.st.w || {})) { var r = SZ.st.w[id]; if (r[1] <= now && SZ.by[id]) a.push([r[1], SZ.by[id]]); } a.sort(function (x, y) { return x[0] - y[0]; }); return a.map(function (x) { return x[1]; }); }
  function learned() { return Object.keys(SZ.st.w || {}).length; }
  function frame(inner, cls) { var ov = SZ.ov; ov.className = cls || "c-home"; ov.innerHTML = inner; }
  function home() {
    stopTimer(); SZ.fin = false;
    var un = unlocked(), n = Math.ceil(SZ.W.length / PER), ss = SZ.st.s || {}, nextI = -1, h = "";
    for (var i = 0; i < un; i++) if (!ss[i]) { nextI = i; break; }
    var due = dueWords();
    h += '<div class="sz-hd"><button class="sz-x" id="szx" aria-label="Yopish">✕</button><div><h2>So\'z darsi</h2><small>' + learned() + ' / ' + SZ.W.length + ' so\'z o\'rganildi</small></div></div><div class="sz-sc">';
    if (due.length >= 4) h += '<button class="sz-card rev" id="szrev"><span class="pv">' + due.slice(0, 3).map(img).join("") + '</span><b>🔁 Takrorlash</b><small>' + Math.min(10, due.length) + ' ta so\'z eslatish vaqti keldi</small></button>';
    h += '<button class="sz-card alb" id="szalb"><span class="pv">' + shuf(Object.keys(SZ.st.w || {})).slice(0, 3).map(function (id) { return SZ.by[id] ? img(SZ.by[id]) : ""; }).join("") + '</span><b>📒 So\'z albomi</b><small>Yig\'ilgan rasmlar</small></button>';
    for (var k = 0; k < n; k++) {
      var open = k < un, d = ss[k], ws = sessWords(k);
      h += '<button class="sz-card ' + (open ? (k === nextI ? "now" : "ok") : "lock") + '" data-k="' + k + '"' + (open ? "" : " disabled") + '><span class="pv">' + ws.slice(0, 3).map(img).join("") + '</span><b>' + (k + 1) + '-dars · ' + ws.length + ' so\'z</b><small>' +
        (!open ? "🔒 yana " + Math.max(1, k - cumU(SZ.C.done || 0)) + " ta dars tugating" : d ? "✅ " + d[0] + "/" + d[1] + " to'g'ri" : "▶ Boshlash") + '</small></button>';
    }
    h += '</div>';
    frame(h, "c-home");
    $("szx").onclick = close;
    var r = $("szrev"); if (r) r.onclick = function () { startRev(due.slice(0, 10)); };
    $("szalb").onclick = album;
    [].forEach.call(SZ.ov.querySelectorAll(".sz-card[data-k]:not(.lock)"), function (b) { b.onclick = function () { start(+b.dataset.k); }; });
    var cur = SZ.ov.querySelector(".sz-card.now"); if (cur) setTimeout(function () { try { cur.scrollIntoView({ block: "center" }); } catch (e) {} }, 30);
  }
  function album() {
    var due = dueWords(), h = '<div class="sz-hd"><button class="sz-x" id="szx">←</button><div><h2>📒 So\'z albomi</h2><small>' + learned() + ' / ' + SZ.W.length + '</small></div></div><div class="sz-sc">' + (due.length >= 4 ? '<button class="sz-card rev" id="szrev"><span class="pv">' + due.slice(0, 3).map(img).join("") + '</span><b>🔁 Takrorlash</b><small>' + Math.min(10, due.length) + " ta so\'z eslatish vaqti keldi</small></button>" : "") + '<div class="sz-alb">';
    SZ.W.forEach(function (w) { var on = SZ.st.w && SZ.st.w[w.id]; h += '<button class="al' + (on ? " on" : "") + '" data-id="' + w.id + '">' + img(w) + '<b>' + (on ? esc(tw(w)) : "?") + '</b><small>' + (on ? esc(w.uz) : "") + '</small></button>'; });
    frame(h + '</div></div>', "c-home");
    $("szx").onclick = SZ.C.view === "album" ? close : home;
    var rv = $("szrev"); if (rv) rv.onclick = function () { startRev(due.slice(0, 10)); };
    SZ.ov.querySelector(".sz-alb").onclick = function (e) { var b = e.target.closest && e.target.closest(".al.on"); if (b) { b.classList.add("tap"); setTimeout(function () { b.classList.remove("tap"); }, 300); say(SZ.by[b.dataset.id]); } };
  }

  /* ---- sessiya ---- */
  function others(w, n) {
    var seen = {}, out = [], p = shuf(SZ.pool).concat(shuf(SZ.W)); seen[w.id] = 1; seen[w.uz] = 1;
    for (var i = 0; i < p.length && out.length < n; i++) { var x = p[i]; if (!seen[x.id] && !seen[x.uz]) { seen[x.id] = 1; seen[x.uz] = 1; out.push(x); } }
    return out;
  }
  function ex(ws, kinds) { return ws.map(function (w, i) { var t = kinds[i % kinds.length]; if (t === "sp" && !spellable(w)) t = "pw"; return { t: t, w: w }; }); }
  function review(ws, extra) {
    var a = shuf(ws), q = [], m1 = a.slice(0, 4), m2 = a.slice(4, 8);
    q.push({ t: "mt", ws: m1 });
    ex(shuf(ws).slice(0, 3), ["sp"]).forEach(function (x) { q.push(x); });
    ex(shuf(ws).slice(0, 3), ["lp", "pw", "lp"]).forEach(function (x) { q.push(x); });
    if (m2.length >= 3) q.push({ t: "bm", ws: m2 });
    ex(shuf(ws).slice(0, 2), ["tf"]).forEach(function (x) { q.push(x); });
    return q;
  }
  function start(n) {
    var ws = sessWords(n); if (!ws.length) return;
    SZ.rev = false; SZ.idx = n; SZ.pool = ws; SZ.cur = ws;
    var q = [], K = [["pc", "fl"], ["lp", "pw"], ["fl", "pc"], ["lp", "tf"]];
    ws.forEach(function (w, i) {          // har so'z: kartochka → "O'rganaman" bosilsa 2 ta qisqa mashq → keyingi so'z
      q.push({ t: "in", w: w });
      K[i % 4].forEach(function (t) { q.push({ t: t, w: w }); });
    });
    if (ws.length >= 3) q.push({ t: "mm", ws: ws.slice(0, 3) });          // 🃏 oxirida bitta xotira o'yini
    if (ws.length >= 4) q.push({ t: "mt", ws: shuf(ws).slice(0, 4) });
    go(q, ws);
  }
  function startRev(ws) { if (ws.length < 4) return; SZ.rev = true; SZ.idx = -1; SZ.pool = ws; SZ.cur = ws; var q = review(ws); review(shuf(ws)).slice(0, 4).forEach(function (x) { q.push(x); }); go(q, ws); }
  function go(q, ws) {
    SZ.q = q; SZ.i = 0; SZ.ok = 0; SZ.tot = 0; SZ.combo = 0; SZ.mx = 0; SZ.again = {}; SZ.fin = false; SZ.pause = false; SZ.xp = 0; SZ.lock = false; SZ.known = {};
    SZ.t0 = Date.now(); SZ.tl = TIME; startTimer(); preload(ws); show();
  }
  function startTimer() { stopTimer(); SZ.tm = setInterval(function () { if (SZ.pause || SZ.fin) return; SZ.tl = Math.max(0, TIME - Math.floor((Date.now() - SZ.t0 - (SZ.paused || 0)) / 1000)); tick(); }, 500); SZ.paused = 0; }
  function stopTimer() { clearInterval(SZ.tm); SZ.tm = 0; }
  function tick() { var t = $("sztm"), r = $("szrg"); if (t) t.textContent = ("0" + Math.floor(SZ.tl / 60)).slice(-2) + ":" + ("0" + (SZ.tl % 60)).slice(-2); if (r) r.style.strokeDashoffset = String(94.2 * (1 - SZ.tl / TIME)); }
  var COL = { pc: "teal", bm: "green", fl: "pink", mm: "blue", ov: "teal", in: "teal", pp: "teal", pw: "teal", lp: "orange", tf: "blue", mt: "green", sp: "pink" };
  function show() {
    if (SZ.i >= SZ.q.length) return end();
    var s = SZ.q[SZ.i]; SZ.lock = false; SZ.cur1 = s;
    var pct = Math.round(100 * SZ.i / SZ.q.length), lab = SZ.rev ? "Takrorlash" : (SZ.idx + 1) + "-dars";
    frame('<div class="sz-top"><button class="sz-pz" id="szpz" aria-label="Orqaga"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><div class="sz-tm"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" class="bg"/><circle cx="18" cy="18" r="15" class="fg" id="szrg"/></svg><b id="sztm"></b></div></div>' +
      '<div class="sz-combo" id="szcb"></div><div class="sz-body" id="szbd"></div><div class="sz-bot"><span class="up">' + esc(lab) + '</span><b>' + (SZ.i + 1) + '/' + SZ.q.length + '</b><div class="bar"><i style="width:' + pct + '%"></i></div></div><div class="sz-fb" id="szfb"></div>', "c-" + COL[s.t]);
    tick(); $("szpz").onclick = function () { SZ.pause = false; stopTimer(); try { if (SZ.pl) SZ.pl.pause(); } catch (e) {} if (SZ.C.k != null || SZ.C.view === "album") close(); else home(); }; comboShow(false);
    ({ pc: exPC, bm: exBM, fl: exFL, mm: exMM, ov: exOv, in: exIn, pp: exPP, pw: exPW, lp: exLP, tf: exTF, mt: exMT, sp: exSP })[s.t](s);
  }
  function comboShow(pop) { var c = $("szcb"); if (!c) return; c.textContent = SZ.combo >= 3 ? "🔥 " + SZ.combo : ""; c.classList.toggle("pop", !!pop && SZ.combo >= 3); }
  function pause() {
    SZ.pause = true; var t0 = Date.now(), p = document.createElement("div"); p.className = "sz-pa";
    p.innerHTML = '<div><h3>Pauza</h3><button class="sz-b" id="szgo">Davom etish ▶</button><button class="sz-b ghost" id="szq">Chiqish</button></div>'; SZ.ov.appendChild(p);
    $("szgo").onclick = function () { SZ.paused += Date.now() - t0; SZ.pause = false; p.remove(); };
    $("szq").onclick = function () { SZ.pause = false; stopTimer(); if (SZ.C.k != null || SZ.C.view === "album") close(); else home(); };
  }
  function next() { var c = $("szbd"); if (c) c.classList.add("out"); setTimeout(function () { SZ.i++; show(); }, 170); }
  function mark(w, ok) { var r = (SZ.st.w || (SZ.st.w = {}))[w.id] || [0, 0], box = ok ? Math.min(5, r[1] ? r[0] + 1 : 1) : 0; SZ.st.w[w.id] = [box, Date.now() + DAYS[box] * 864e5]; }
  function fb(ok, w, note) {
    var f = $("szfb"); if (!f) return;
    var i0 = SZ.i, go1 = function () { if (SZ.i !== i0 || SZ.fin) return; next(); };
    if (!ok) { setTimeout(go1, 1500); return; }          // xato: oyna chiqmaydi, to'g'ri javob yashil bo'lib turadi
    f.className = "sz-fb show " + (ok ? "good" : "bad");
    f.innerHTML = '<b>' + (ok ? pick(OKS) : pick(BADS)) + '</b><span>' + esc(tw(w)) + ' — ' + esc(w.uz) + '</span>' + (note ? '<em>' + note + '</em>' : "") + (ok ? "" : '<button class="sz-b" id="sznx">Davom ▶</button>');
    setTimeout(go1, 1000);
  }
  function done(ok, w, note) {
    if (SZ.lock) return; SZ.lock = true; SZ.tot++;
    if (ok) { SZ.ok++; SZ.combo++; SZ.mx = Math.max(SZ.mx, SZ.combo); } else { SZ.combo = 0; vib(60); }
    mark(w, ok); save(); comboShow(ok);
    if (!ok && !SZ.again[w.id]) { SZ.again[w.id] = 1; var kinds = ["pp", "pw", "lp"].concat(spellable(w) ? ["sp"] : []), t = pick(kinds); SZ.q.splice(Math.min(SZ.q.length, SZ.i + 4), 0, { t: t, w: w }); }
    say(w); fb(ok, w, note);
  }
  function choose(sel, w, okFn) {
    var c = $("szbd"); if (!c) return;
    c.onclick = function (e) {
      var b = e.target.closest && e.target.closest(sel); if (!b || SZ.lock) return;
      var ok = okFn(b); b.classList.add(ok ? "good" : "bad");
      if (!ok) { var g = c.querySelector(sel + '[data-ok="1"]'); if (g) g.classList.add("good"); }
      [].forEach.call(c.querySelectorAll(sel), function (x) { x.disabled = true; });
      done(ok, w);
    };
  }
  function spBtn() { return '<button class="sz-sp" id="szsp" aria-label="Eshitish">🔊</button>'; }
  function bindSp(w) { var s = $("szsp"); if (s) s.onclick = function () { say(w); }; }
  function opts4(w) { return shuf([w].concat(others(w, 3))); }

  /* ---- mashq turlari ---- */
  function exOv(s) {
    var ws = SZ.cur;
    $("szbd").innerHTML = '<div class="sz-ov"><div class="sz-ovh">Bugungi ' + ws.length + ' ta yangi so\'z</div><div class="sz-ovg">' + ws.map(function (w, i) { return '<button class="sz-ovc" data-i="' + i + '">' + img(w) + '<b>' + esc(tw(w)) + '</b><small>' + esc(w.uz) + '</small></button>'; }).join("") + '</div><div class="sz-two"><button class="kn" id="szall">🔊 Hammasini eshitish</button><button class="ln2" id="szgo2">Boshlash ▶</button></div></div>';
    var run = 0;
    [].forEach.call(document.querySelectorAll(".sz-ovc"), function (b) { b.onclick = function () { run++; sayBoth(ws[+b.dataset.i]); b.classList.add("tap"); setTimeout(function () { b.classList.remove("tap"); }, 400); }; });
    $("szall").onclick = function () { var my = ++run, i = 0; (function nx() { if (my !== run || i >= ws.length || !$("szall")) return; var b = document.querySelectorAll(".sz-ovc")[i]; if (b) b.classList.add("tap"); var p = sayBoth(ws[i]); p.then(function () { if (b) b.classList.remove("tap"); i++; setTimeout(nx, 300); }); })(); };
    $("szgo2").onclick = function () { if (SZ.lock) return; SZ.lock = true; run++; next(); };
  }
  function exIn(s) {          // kartochkani barmoq bilan YASHIRISH (tepa) yoki O'RGANISH (past) tomonga sudrab olib boriladi
    var w = s.w;
    $("szbd").innerHTML = '<div class="dr"><div class="dr-row"><button class="dr-b" id="szh" aria-label="Yashirish"><svg viewBox="0 0 24 24"><path d="M3 12s3.6 5 9 5 9-5 9-5M5 15l-2 3M10 17l-.8 3M14 17l.8 3M19 15l2 3"/></svg></button><span class="dr-t">YASHIRISH</span></div><i class="dr-ln up"></i>' +
      '<div class="dr-card hint" id="szcard"><div class="dr-pic">' + img(w) + '</div><div class="dr-w">' + esc(tw(w)) + '</div><div class="dr-u">' + esc(w.uz) + '</div></div>' +
      '<i class="dr-ln dn"></i><div class="dr-row"><button class="dr-b big" id="szl" aria-label="O\'rganish"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.2c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2M9 9.5v.5M15 9.5v.5"/></svg></button><span class="dr-t">O\'RGANISH</span></div></div>';
    var go1 = function (known) { if (SZ.lock) return; SZ.lock = true; var r = (SZ.st.w || (SZ.st.w = {})); if (known) { r[w.id] = [3, Date.now() + 7 * 864e5]; SZ.known[w.id] = 1; SZ.q = SZ.q.filter(function (x, i) { return i <= SZ.i || x.w !== w || x.t === "in"; }); } else if (!r[w.id]) r[w.id] = [0, Date.now() + 864e5]; save(); next(); };
    var card = $("szcard"), bh = $("szh"), bl = $("szl"), y0 = null, dy = 0, lim = [0, 0], thr = 0, moved = false;
    var fly = function (known) {          // kartochka (rasmi bilan) tugma tomon uchib boradi
      var tb = (known ? bh : bl).getBoundingClientRect(), cb = card.getBoundingClientRect();
      card.style.transition = "transform .28s ease-in, opacity .28s"; card.style.transform = "translateY(" + ((tb.top + tb.height / 2) - (cb.top + cb.height / 2)) + "px) scale(.25)"; card.style.opacity = "0"; vib(15);
      setTimeout(function () { go1(known); }, 260);
    };
    card.onpointerdown = function (e) {
      if (SZ.lock) return; card.classList.remove("hint"); y0 = e.clientY; dy = 0; moved = false; card.style.transition = "none"; try { card.setPointerCapture(e.pointerId); } catch (x) {}
      var cb = card.getBoundingClientRect(), hb = bh.getBoundingClientRect(), lb = bl.getBoundingClientRect();
      lim = [(hb.top + hb.height / 2) - (cb.top + cb.height / 2), (lb.top + lb.height / 2) - (cb.top + cb.height / 2)]; thr = Math.min(70, Math.abs(lim[0]) * 0.5, lim[1] * 0.5);
    };
    card.onpointermove = function (e) {
      if (y0 == null) return; dy = Math.max(lim[0], Math.min(lim[1], e.clientY - y0)); if (Math.abs(dy) > 6) moved = true;
      card.style.transform = "translateY(" + dy + "px) scale(" + (1 - Math.min(0.35, Math.abs(dy) / 500)).toFixed(3) + ")";
      bh.classList.toggle("hot", dy < -thr); bl.classList.toggle("hot", dy > thr);
    };
    card.onpointerup = card.onpointercancel = function () {
      if (y0 == null) return; y0 = null; bh.classList.remove("hot"); bl.classList.remove("hot");
      if (dy < -thr && moved) return fly(true); if (dy > thr && moved) return fly(false);
      card.style.transition = "transform .25s cubic-bezier(.2,1.4,.4,1)"; card.style.transform = ""; if (!moved) say(w);
    };
    bh.onclick = function () { fly(true); }; bl.onclick = function () { fly(false); };
    say(w);
  }
  function exPP(s) {
    var w = s.w, o = opts4(w);
    $("szbd").innerHTML = '<div class="sz-q"><div class="sz-w">' + esc(tw(w)) + '</div>' + spBtn() + '</div><div class="sz-g4">' + o.map(function (x) { return '<button class="sz-pic" data-ok="' + (x.id === w.id ? 1 : 0) + '">' + img(x) + '</button>'; }).join("") + '</div>';
    bindSp(w); choose(".sz-pic", w, function (b) { return b.dataset.ok === "1"; }); say(w);
  }
  function exLP(s) {
    var w = s.w, o = opts4(w);
    $("szbd").innerHTML = '<div class="sz-q big">' + spBtn() + '<div class="sz-cap">Eshiting va to\'g\'ri rasmni tanlang</div></div><div class="sz-g4">' + o.map(function (x) { return '<button class="sz-pic" data-ok="' + (x.id === w.id ? 1 : 0) + '">' + img(x) + '</button>'; }).join("") + '</div>';
    bindSp(w); choose(".sz-pic", w, function (b) { return b.dataset.ok === "1"; }); setTimeout(function () { say(w); }, 250);
  }
  function exPW(s) {
    var w = s.w, o = opts4(w);
    $("szbd").innerHTML = '<div class="sz-q"><div class="sz-bigpic">' + img(w) + '</div>' + spBtn() + '</div><div class="sz-lst">' + o.map(function (x) { return '<button class="sz-op" data-ok="' + (x.id === w.id ? 1 : 0) + '">' + esc(tw(x)) + '</button>'; }).join("") + '</div>';
    bindSp(w); choose(".sz-op", w, function (b) { return b.dataset.ok === "1"; });
  }
  function exTF(s) {
    var w = s.w, same = Math.random() < 0.5, sh = same ? w : others(w, 1)[0] || w;
    $("szbd").innerHTML = '<div class="sz-tf"><div class="cd">' + img(w) + '<small>' + esc(w.uz) + '</small><b>' + esc(tw(sh)) + '</b></div></div><div class="sz-yn"><button class="no" id="szno" aria-label="Noto\'g\'ri">✕</button><span>yoki</span><button class="yes" id="szye" aria-label="To\'g\'ri">✓</button></div>';
    var f = function (yes, b) { if (SZ.lock) return; var ok = yes === (sh.id === w.id); b.classList.add(ok ? "good" : "bad"); done(ok, w, ok ? "" : sh.id === w.id ? "Bu to'g'ri juftlik edi" : "Aslida: " + esc(tw(sh)) + " boshqa narsa"); };
    $("szno").onclick = function () { f(false, this); }; $("szye").onclick = function () { f(true, this); };
  }
  function exMT(s) {
    var ws = s.ws, L = shuf(ws), R = shuf(ws), sel = null, left = ws.length, bad = {}, errs = 0;
    $("szbd").innerHTML = '<div class="sz-cap top">Mos juftlarni toping!</div><div class="sz-mt"><div class="col">' + L.map(function (w) { return '<button class="sz-op" data-id="' + w.id + '" data-s="w">' + esc(tw(w)) + '</button>'; }).join("") + '</div><div class="col">' + R.map(function (w) { return '<button class="sz-pic sm" data-id="' + w.id + '" data-s="p">' + img(w) + '</button>'; }).join("") + '</div></div>';
    var c = $("szbd"); c.onclick = function (e) {
      var b = e.target.closest && e.target.closest("button"); if (!b || b.classList.contains("good") || SZ.lock) return;
      if (b.dataset.s === "w") say(SZ.by[b.dataset.id]);
      if (!sel || sel.dataset.s === b.dataset.s) { if (sel) sel.classList.remove("sel"); sel = b; b.classList.add("sel"); return; }
      var ok = sel.dataset.id === b.dataset.id, a = sel; sel.classList.remove("sel"); sel = null;
      if (ok) { a.classList.add("good"); b.classList.add("good"); if (--left === 0) fin(); }
      else { errs++; bad[a.dataset.id] = bad[b.dataset.id] = 1; vib(40); [a, b].forEach(function (x) { x.classList.add("bad"); setTimeout(function () { x.classList.remove("bad"); }, 450); }); }
    };
    function fin() {
      SZ.lock = true; var all = errs <= 1; SZ.tot++; if (all) { SZ.ok++; SZ.combo++; SZ.mx = Math.max(SZ.mx, SZ.combo); } else SZ.combo = 0;
      ws.forEach(function (w) { mark(w, !bad[w.id]); }); save(); comboShow(all);
      var f = $("szfb"); f.className = "sz-fb show " + (all ? "good" : "bad"); f.innerHTML = '<b>' + (all ? pick(OKS) : pick(BADS)) + '</b><span>' + ws.map(function (w) { return esc(tw(w)) + " — " + esc(w.uz); }).join(" · ") + '</span>';
      setTimeout(function () { if (!SZ.fin) next(); }, all ? 1100 : 1800);
    }
  }
  function exFL(s) {          // 🎈 tushayotgan rasmlar: eshitib to'g'risini ushlang
    var w = s.w, o = opts4(w), ci = Math.floor(Math.random() * 4);
    $("szbd").innerHTML = '<div class="sz-q"><div class="sz-cap">Eshiting va to\'g\'ri rasmni ushlang!</div>' + spBtn() + '</div><div class="sz-fall" id="szfa">' + o.map(function (x, i) { return '<button class="sz-fi" data-ok="' + (x.id === w.id ? 1 : 0) + '" style="left:' + (2 + i * 24.5) + '%;animation-delay:' + ((i + (x.id === w.id ? 0 : 1)) * 0.7).toFixed(1) + 's">' + img(x) + '</button>'; }).join("") + '</div>';
    bindSp(w); var c = $("szfa"), end = function (ok, b) {
      if (SZ.lock) return; if (b) b.classList.add(ok ? "good" : "bad"); [].forEach.call(c.querySelectorAll(".sz-fi"), function (x) { x.style.animationPlayState = "paused"; x.disabled = true; });
      var g = c.querySelector('.sz-fi[data-ok="1"]'); if (!ok && g) g.classList.add("good"); done(ok, w, ok ? "" : b ? "" : "Qochirib yubordingiz");
    };
    c.onclick = function (e) { var b = e.target.closest && e.target.closest(".sz-fi"); if (b) end(b.dataset.ok === "1", b); };
    var g0 = c.querySelector('.sz-fi[data-ok="1"]'); if (g0) g0.addEventListener("animationend", function () { end(false, null); });
    setTimeout(function () { say(w); }, 250);
  }
  function exBM(s) {
    var ws = s.ws, L = shuf(ws), R = shuf(ws), sel = null, left = ws.length, bad = {}, errs = 0;
    var off = function () { return Math.round(Math.random() * 26 - 13); };
    $("szbd").innerHTML = '<div class="sz-mt sz-bm"><div class="col">' + L.map(function (w) { return '<button class="sz-op" style="margin-left:' + off() + 'px" data-id="' + w.id + '" data-s="w">' + esc(tw(w)) + '</button>'; }).join("") + '</div><div class="col">' + R.map(function (w) { return '<button class="sz-pic sm" style="margin-left:' + off() + 'px" data-id="' + w.id + '" data-s="p">' + img(w) + '</button>'; }).join("") + '</div></div>';
    var c = $("szbd"); c.onclick = function (e) {
      var b = e.target.closest && e.target.closest("button"); if (!b || b.classList.contains("good") || SZ.lock) return;
      if (b.dataset.s === "w") say(SZ.by[b.dataset.id]);
      if (!sel || sel.dataset.s === b.dataset.s) { if (sel) sel.classList.remove("sel"); sel = b; b.classList.add("sel"); return; }
      var ok = sel.dataset.id === b.dataset.id, a = sel; sel.classList.remove("sel"); sel = null;
      if (ok) { a.classList.add("good"); b.classList.add("good"); if (--left === 0) fin(); }
      else { errs++; bad[a.dataset.id] = bad[b.dataset.id] = 1; vib(40); [a, b].forEach(function (x) { x.classList.add("bad"); setTimeout(function () { x.classList.remove("bad"); }, 450); }); }
    };
    function fin() {
      SZ.lock = true; var all = errs <= 1; SZ.tot++; if (all) { SZ.ok++; SZ.combo++; SZ.mx = Math.max(SZ.mx, SZ.combo); } else SZ.combo = 0;
      ws.forEach(function (w) { mark(w, !bad[w.id]); }); save(); comboShow(all);
      var f = $("szfb"); f.className = "sz-fb show " + (all ? "good" : "bad"); f.innerHTML = '<b>' + (all ? pick(OKS) : pick(BADS)) + '</b><span>' + ws.map(function (w) { return esc(tw(w)) + " — " + esc(w.uz); }).join(" · ") + '</span>';
      setTimeout(function () { if (!SZ.fin) next(); }, all ? 1100 : 1800);
    }
  }
  function exFL(s) {          // 🎈 tushayotgan rasmlar: eshitib to'g'risini ushlang
    var w = s.w, o = opts4(w), ci = Math.floor(Math.random() * 4);
    $("szbd").innerHTML = '<div class="sz-q"><div class="sz-cap">Eshiting va to\'g\'ri rasmni ushlang!</div>' + spBtn() + '</div><div class="sz-fall" id="szfa">' + o.map(function (x, i) { return '<button class="sz-fi" data-ok="' + (x.id === w.id ? 1 : 0) + '" style="left:' + (2 + i * 24.5) + '%;animation-delay:' + ((i + (x.id === w.id ? 0 : 1)) * 0.7).toFixed(1) + 's">' + img(x) + '</button>'; }).join("") + '</div>';
    bindSp(w); var c = $("szfa"), end = function (ok, b) {
      if (SZ.lock) return; if (b) b.classList.add(ok ? "good" : "bad"); [].forEach.call(c.querySelectorAll(".sz-fi"), function (x) { x.style.animationPlayState = "paused"; x.disabled = true; });
      var g = c.querySelector('.sz-fi[data-ok="1"]'); if (!ok && g) g.classList.add("good"); done(ok, w, ok ? "" : b ? "" : "Qochirib yubordingiz");
    };
    c.onclick = function (e) { var b = e.target.closest && e.target.closest(".sz-fi"); if (b) end(b.dataset.ok === "1", b); };
    var g0 = c.querySelector('.sz-fi[data-ok="1"]'); if (g0) g0.addEventListener("animationend", function () { end(false, null); });
    setTimeout(function () { say(w); }, 250);
  }
  function exPC(s) {          // 4 ta rasm (tagida o'zbekcha nomi), o'rtada so'z: mosini tanlang
    var w = s.w, o = opts4(w);
    $("szbd").innerHTML = '<div class="sz-pcw"><div class="sz-pcg">' + o.map(function (x) { return '<button class="sz-pc" data-ok="' + (x.id === w.id ? 1 : 0) + '">' + img(x) + '<small>' + esc(x.uz) + '</small></button>'; }).join("") + '</div><div class="sz-pcm" id="szpcm">' + esc(tw(w)) + '</div></div>';
    choose(".sz-pc", w, function (b) { return b.dataset.ok === "1"; }); say(w);
    var m = $("szpcm"), x0 = 0, y0 = 0, on = false, mv = false, hit = function (e) { var r = null; [].forEach.call(document.querySelectorAll("#szbd .sz-pc"), function (b) { var q = b.getBoundingClientRect(); if (e.clientX >= q.left && e.clientX <= q.right && e.clientY >= q.top && e.clientY <= q.bottom) r = b; }); return r; };
    m.onpointerdown = function (e) { if (SZ.lock) return; on = true; mv = false; x0 = e.clientX; y0 = e.clientY; m.style.transition = "none"; try { m.setPointerCapture(e.pointerId); } catch (x) {} };
    m.onpointermove = function (e) {
      if (!on) return; var dx = e.clientX - x0, dy = e.clientY - y0; if (Math.abs(dx) + Math.abs(dy) > 8) mv = true;
      m.style.transform = "translate(" + dx + "px," + dy + "px) scale(1.08)"; var h = hit(e);
      [].forEach.call(document.querySelectorAll("#szbd .sz-pc"), function (b) { b.classList.toggle("hot", b === h); });
    };
    m.onpointerup = m.onpointercancel = function (e) {
      if (!on) return; on = false; var h = mv ? hit(e) : null; [].forEach.call(document.querySelectorAll("#szbd .sz-pc"), function (b) { b.classList.remove("hot"); });
      if (h && !SZ.lock) { m.style.opacity = "0"; h.click(); return; }
      m.style.transition = "transform .25s cubic-bezier(.2,1.4,.4,1)"; m.style.transform = ""; if (!mv) say(w);
    };
  }
  function exMM(s) {          // 🃏 xotira: rasm va so'z juftini toping
    var ws = s.ws, cards = shuf(ws.map(function (w) { return { id: w.id, k: "p" }; }).concat(ws.map(function (w) { return { id: w.id, k: "w" }; }))), open = [], left = ws.length, errs = 0, bad = {}, busy = false;
    $("szbd").innerHTML = '<div class="sz-cap top">Juftlarni toping: rasm va so\'z!</div><div class="sz-mm">' + cards.map(function (c, i) { var w = SZ.by[c.id]; return '<button class="sz-mc" data-i="' + i + '"><span class="bk">?</span><span class="fr">' + (c.k === "p" ? img(w) : '<b>' + esc(tw(w)) + '</b>') + '</span></button>'; }).join("") + '</div>';
    var root = $("szbd"); root.onclick = function (e) {
      var b = e.target.closest && e.target.closest(".sz-mc"); if (!b || busy || SZ.lock || b.classList.contains("open") || b.classList.contains("good")) return;
      b.classList.add("open"); var c = cards[+b.dataset.i]; if (c.k === "w") say(SZ.by[c.id]); open.push(b);
      if (open.length < 2) return; busy = true; var a = open[0], d = open[1], ca = cards[+a.dataset.i], cd = cards[+d.dataset.i]; open = [];
      if (ca.id === cd.id && ca.k !== cd.k) { setTimeout(function () { a.classList.add("good"); d.classList.add("good"); busy = false; if (--left === 0) fin(); }, 250); }
      else { errs++; bad[ca.id] = bad[cd.id] = 1; vib(40); setTimeout(function () { a.classList.remove("open"); d.classList.remove("open"); busy = false; }, 800); }
    };
    function fin() {
      SZ.lock = true; var all = errs <= 2; SZ.tot++; if (all) { SZ.ok++; SZ.combo++; SZ.mx = Math.max(SZ.mx, SZ.combo); } else SZ.combo = 0;
      ws.forEach(function (w) { mark(w, !bad[w.id]); }); save(); comboShow(all);
      var f = $("szfb"); f.className = "sz-fb show " + (all ? "good" : "bad"); f.innerHTML = '<b>' + (all ? pick(OKS) : pick(BADS)) + '</b><span>' + ws.map(function (w) { return esc(tw(w)) + " — " + esc(w.uz); }).join(" · ") + '</span>';
      setTimeout(function () { if (!SZ.fin) next(); }, all ? 1100 : 1800);
    }
  }
  function exSP(s) {
    var w = s.w, word = tw(w).toLowerCase(), L = word.split(""), ch = L.map(function (c, i) { return { c: c, j: i }; }), sh = shuf(ch), put = [], tries = 0;
    if (sh.map(function (x) { return x.c; }).join("") === word) sh.reverse();
    $("szbd").innerHTML = '<div class="sz-cap top">Harflarni to\'g\'ri tartibda terib chiqing!</div><div class="sz-q"><div class="sz-bigpic sm">' + img(w) + '</div><div class="sz-cap">' + esc(w.uz) + '</div></div><div class="sz-slots" id="szsl"></div><div class="sz-chs" id="szch"></div>';
    function draw() {
      $("szsl").innerHTML = L.map(function (_, k) { var p = put[k]; return '<button class="sl' + (p != null ? " on" : "") + '" data-k="' + k + '">' + (p != null ? esc(sh[p].c) : "") + '</button>'; }).join("");
      $("szch").innerHTML = sh.map(function (x, j) { return '<button class="ch' + (put.indexOf(j) >= 0 ? " used" : "") + '" data-j="' + j + '">' + esc(x.c) + '</button>'; }).join("");
    }
    draw();
    $("szbd").onclick = function (e) {
      if (SZ.lock) return; var b = e.target.closest && e.target.closest("button"); if (!b) return;
      if (b.classList.contains("ch") && !b.classList.contains("used")) { var k = 0; while (put[k] != null && k < L.length) k++; if (k < L.length) { put[k] = +b.dataset.j; draw(); check(); } }
      else if (b.classList.contains("sl") && put[+b.dataset.k] != null) { put[+b.dataset.k] = null; draw(); }
    };
    function check() {
      for (var k = 0; k < L.length; k++) if (put[k] == null) return;
      var got = put.map(function (p) { return sh[p].c; }).join(""), sl = $("szsl");
      if (got === word) { sl.classList.add("good"); done(true, w); }
      else if (++tries < 2) { sl.classList.add("bad"); vib(40); setTimeout(function () { put = []; draw(); sl.classList.remove("bad"); }, 520); }
      else { sl.classList.add("bad"); put = []; L.forEach(function (_, k) { for (var j = 0; j < sh.length; j++) if (sh[j].c === L[k] && put.indexOf(j) < 0) { put[k] = j; break; } }); draw(); $("szsl").classList.add("bad"); done(false, w); }
    }
  }

  /* ---- tugash ---- */
  function end() {
    SZ.fin = true; stopTimer(); var n = SZ.tot, ok = SZ.ok, pc = n ? ok / n : 0, ms = Date.now() - SZ.t0, ws = SZ.cur, bonus = !SZ.rev && pc >= 0.6;
    if (!SZ.rev) { var ss = SZ.st.s || (SZ.st.s = {}); ss[SZ.idx] = [ok, n]; } save();
    var msg = pc >= 0.85 ? "Ajoyib natija!" : pc >= 0.55 ? "Yaxshi ketyapsan!" : "Xatolar o'zi qaytib keladi.";
    frame('<div class="sz-end"><div class="big">' + ok + '<small>/' + n + '</small></div><div class="msg">' + msg + '</div><div class="chips"><span>⏱ ' + Math.floor(ms / 60000) + ":" + ("0" + Math.floor(ms / 1000) % 60).slice(-2) + '</span><span>🔥 ' + SZ.mx + '</span>' + (bonus ? '<span>⚡ tezlik</span>' : "") + '<span id="szxp">+… XP</span></div>' +
      '<div class="sz-alb mini">' + ws.map(function (w) { return '<div class="al on">' + img(w) + '<b>' + esc(tw(w)) + '</b><small>' + esc(w.uz) + '</small></div>'; }).join("") + '</div><button class="sz-b" id="szok">Davom etish ▶</button></div>', "c-end");
    $("szok").onclick = function () { if (SZ.C.k != null) { close(); if (SZ.C.onDone) SZ.C.onDone(); } else if (SZ.C.view === "album") album(); else home(); };
    var id = SZ.rev ? "r" + new Date().toISOString().slice(0, 10).replace(/-/g, "") : "s" + SZ.idx + (SZ.C.en ? "e" : "r");
    fetch("soz/done", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token: SZ.C.token, id: id, n: n, s: ok, ms: ms }) }).then(function (r) { return r.json(); }).then(function (j) { var x = $("szxp"); if (x) x.textContent = "+" + (j && j.xp != null && !j.old ? j.xp : 0) + " XP"; }).catch(function () { var x = $("szxp"); if (x) x.textContent = ""; });
  }
  function close() { stopTimer(); try { if (SZ.pl) SZ.pl.pause(); } catch (e) {} if (SZ.ov) { SZ.ov.style.display = "none"; SZ.ov.innerHTML = ""; } document.documentElement.classList.remove("sz-on"); }
  function open(C) {
    SZ.C = C; SZ.st = load();
    var ov = $("sz"); if (!ov) { ov = document.createElement("div"); ov.id = "sz"; document.body.appendChild(ov); } SZ.ov = ov;
    ov.style.display = "flex"; document.documentElement.classList.add("sz-on");
    var run = function () { SZ.fin = false; if (C.k != null) start(C.k); else if (C.view === "album") album(); else home(); };
    if (SZ.W.length) return run();
    ov.className = "c-home"; ov.innerHTML = '<div class="sz-load">Yuklanmoqda…</div>';
    fetch("soz/soz.json?v=1").then(function (r) { return r.json(); }).then(function (a) { SZ.W = a; SZ.by = {}; a.forEach(function (w) { SZ.by[w.id] = w; }); run(); }).catch(function () { ov.innerHTML = '<div class="sz-load">Hozir ochilmadi.<br><button class="sz-b" id="szx2">Yopish</button></div>'; $("szx2").onclick = close; });
  }
  window.Soz = { open: open, close: close };
})();
