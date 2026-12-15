/* Tez o'yinlar (8 raund, ~2 daqiqa): bugungi gaplar bo'yicha; fon lib/o1.jpg (Pollinations) */
(function () {
  var CSS = ".oy-card{margin:0 16px 8px;height:96px;border-radius:16px;background:url('lib/o1.jpg') center/cover;position:relative;overflow:hidden;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.18)}" +
    ".oy-card:before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,40,20,.7),rgba(0,0,0,.05))}" +
    ".oy-card b{position:absolute;left:14px;top:14px;color:#fff;font-size:19px;font-weight:900;text-shadow:0 2px 6px rgba(0,0,0,.6)}" +
    ".oy-card span{position:absolute;left:14px;bottom:12px;background:#ffc800;color:#5b4500;border-radius:12px;padding:6px 14px;font-weight:900;font-size:14px;border-bottom:3px solid #d8a700}" +
    "#oy{position:fixed;inset:0;z-index:90;background:#1b3a2a url('lib/o1.jpg') center/cover no-repeat;display:flex;flex-direction:column;align-items:center;font-family:Nunito,system-ui,sans-serif;animation:oyin .5s}" +
    "@keyframes oyin{from{opacity:0}to{opacity:1}}" +
    "#oy:before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,0) 35%,rgba(0,0,0,.4))}" +
    "#oy>*{position:relative;z-index:1}" +
    "#oy .oh{width:100%;box-sizing:border-box;display:flex;gap:10px;align-items:center;padding:calc(12px + env(safe-area-inset-top)) 14px 8px}" +
    "#oy .ox{width:40px;height:40px;border:0;border-radius:50%;background:rgba(255,255,255,.85);font-size:18px;cursor:pointer}" +
    "#oy .op2{flex:1;height:14px;border-radius:8px;background:rgba(255,255,255,.35);overflow:hidden}#oy .op2 i{display:block;height:100%;background:#ffc800;border-radius:8px;transition:width .35s}" +
    "#oy .ov{background:rgba(255,255,255,.88);border-radius:14px;padding:6px 12px;font-weight:900;color:#e5334b}" +
    "#oy .oq{width:calc(100% - 28px);max-width:520px;box-sizing:border-box;margin-top:8px;background:rgba(255,255,255,.93);border-radius:22px;padding:18px 14px;text-align:center;box-shadow:0 6px 24px rgba(0,0,0,.35);animation:oup .3s}" +
    "@keyframes oup{from{transform:translateY(14px);opacity:0}to{transform:none;opacity:1}}" +
    "#oy .oq small{display:block;color:#1899d6;font-weight:900;letter-spacing:.04em;margin-bottom:6px;font-size:13px}" +
    "#oy .oq h2{margin:0;font-size:26px;color:#222;line-height:1.3}" +
    "#oy .oq .gap{display:inline-block;min-width:70px;border-bottom:4px dashed #58cc02;margin:0 4px}" +
    "#oy .oq .gap.f{border-bottom-style:solid;color:#2b8a00}" +
    "#oy .osp{width:84px;height:84px;border:0;border-radius:50%;background:#1cb0f6;border-bottom:6px solid #1899d6;color:#fff;font-size:38px;cursor:pointer}" +
    "#oy .om{flex:1;display:flex;align-items:flex-end;justify-content:center;width:100%;pointer-events:none}#oy .om svg{height:min(30vh,220px);filter:drop-shadow(0 8px 10px rgba(0,0,0,.4));transform-origin:50% 100%}" +
    "#oy .om.hop svg{animation:ohop .5s}#oy .om.no svg{animation:osh .45s}" +
    "@keyframes ohop{40%{transform:translateY(-26px) scale(1.05)}}@keyframes osh{25%{transform:translateX(-12px)}75%{transform:translateX(12px)}}" +
    "#oy .oo{width:100%;box-sizing:border-box;display:flex;flex-wrap:wrap;gap:10px;justify-content:center;padding:6px 14px calc(22px + env(safe-area-inset-bottom))}" +
    "#oy .ob{min-width:96px;max-width:100%;padding:13px 18px;border:0;border-bottom:6px solid #b87a18;border-radius:30px;background:#f3b34a;color:#3a2200;font:inherit;font-size:20px;font-weight:900;cursor:pointer;box-shadow:0 4px 10px rgba(0,0,0,.3)}" +
    "#oy .ob.ok{background:#58cc02;border-bottom-color:#46a302;color:#fff}#oy .ob.no{background:#ff6b6b;border-bottom-color:#d33;color:#fff;animation:osh .45s}" +
    "#oy .ol{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;min-height:54px;margin:12px 0 0}" +
    "#oy .ol i{min-width:42px;height:48px;line-height:48px;border-radius:12px;background:#eef7ff;border-bottom:4px solid #bcd;font-style:normal;font-size:24px;font-weight:900;color:#222}" +
    "#oy .oend{margin-top:12vh;text-align:center;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.6)}#oy .oend h1{font-size:34px;margin:6px 0}#oy .oend big{display:block;font-size:64px}" +
    "#oy .og{margin-top:18px;padding:14px 34px;border:0;border-bottom:5px solid #46a302;border-radius:16px;background:#58cc02;color:#fff;font:inherit;font-size:18px;font-weight:900;cursor:pointer}";
  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  var MON = '<svg viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg"><path d="M40 70 L58 28 L78 62Z M160 70 L142 28 L122 62Z" fill="#2f9e6b"/><rect x="28" y="50" width="144" height="170" rx="70" fill="#4cc98a"/><ellipse cx="100" cy="180" rx="50" ry="34" fill="#7fe0ae"/><circle cx="72" cy="104" r="24" fill="#fff"/><circle cx="128" cy="104" r="24" fill="#fff"/><circle cx="75" cy="107" r="11" fill="#222"/><circle cx="125" cy="107" r="11" fill="#222"/><path d="M70 146 Q100 178 130 146 Z" fill="#5a1630"/><path d="M80 146 l6 12 l6 -12 M108 146 l6 12 l6 -12" fill="#fff"/><path d="M82 44 q18 -22 36 0 q-18 12 -36 0z" fill="#ff5c8a"/></svg>';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function sh(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function words(s) { return (s.match(/[A-Za-zА-Яа-яЁё']+/g) || []); }
  function say(t) { try { sayT(t); } catch (e) {} }
  function pool() {
    var L = [], d = window.DAYS && DAYS[DAY - 1];
    if (d && d.i) L = d.i.slice();
    for (var k = 2; L.length < 12 && k <= 6 && window.DAYS && DAYS[DAY - k]; k++) L = L.concat(DAYS[DAY - k].i || []);
    return L;
  }
  function allWords(L, not) { var w = []; L.forEach(function (x) { words(x[1]).forEach(function (y) { if (y.length > 2 && y.toLowerCase() !== not.toLowerCase() && w.indexOf(y) < 0) w.push(y); }); }); return w; }
  function rounds(L) {
    var R = [], base = sh(L), types = ["fill", "listen", "letters", "fill", "listen", "letters", "fill", "listen"], sft = (window.DAY || 0) % 3; types = types.slice(sft).concat(types.slice(0, sft));
    for (var i = 0; i < 8; i++) {
      var it = base[i % base.length], t = types[i];
      if (t === "fill") { var ws = words(it[1]).filter(function (w) { return w.length > 2; }).sort(function (a, b) { return b.length - a.length; }); if (!ws.length) t = "listen"; else { var key = ws[0], op = sh([key].concat(sh(allWords(L, key)).slice(0, 2))); if (op.length < 2) t = "listen"; else R.push({ t: "fill", it: it, key: key, op: op }); } }
      if (t === "letters") { var w2 = words(it[1]).filter(function (w) { return w.length >= 3 && w.length <= 8; }); if (!w2.length) t = "listen"; else R.push({ t: "letters", it: it, key: w2[0] }); }
      if (t === "listen") { var uzs = sh(L.filter(function (x) { return x[2] !== it[2]; })).slice(0, 3).map(function (x) { return x[2]; }); R.push({ t: "listen", it: it, op: sh([it[2]].concat(uzs)), key: it[2] }); }
    }
    return R;
  }
  function open() {
    var L = pool(); if (L.length < 3) return;
    var R = rounds(L), n = 0, hearts = 5, good = 0;
    var el = document.createElement("div"); el.id = "oy"; el.style.backgroundImage = "url('lib/o" + (1 + (window.DAY || 0) % 2) + ".jpg')"; document.body.appendChild(el);
    function close() { try { speechSynthesis.cancel(); } catch (e) {} el.remove(); }
    function head() { return '<div class="oh"><button class="ox" aria-label="Yopish">✕</button><div class="op2"><i style="width:' + Math.round(n / R.length * 100) + '%"></i></div><div class="ov">❤️ ' + hearts + "</div></div>"; }
    function mon() { return '<div class="om">' + MON + "</div>"; }
    function pick(btn, ok, next) {
      var m = el.querySelector(".om");
      if (ok) { btn.classList.add("ok"); good++; if (m) m.classList.add("hop"); setTimeout(next, 750); }
      else { btn.classList.add("no"); hearts--; el.querySelector(".ov").textContent = "❤️ " + hearts; if (m) { m.classList.remove("no"); void m.offsetWidth; m.classList.add("no"); } if (hearts <= 0) setTimeout(end, 700); }
    }
    function step() {
      if (n >= R.length) return end();
      var r = R[n], it = r.it;
      if (r.t === "fill") {
        var q = esc(it[1]).replace(new RegExp(r.key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), '<span class="gap">&nbsp;</span>');
        el.innerHTML = head() + '<div class="oq"><small>Gapni to‘ldir</small><h2>' + q + '</h2><div style="color:#666;margin-top:6px">' + esc(it[2]) + "</div></div>" + mon() + '<div class="oo">' + r.op.map(function (o, i) { return '<button class="ob" data-i="' + i + '">' + esc(o) + "</button>"; }).join("") + "</div>";
        el.querySelectorAll(".ob").forEach(function (b) { b.onclick = function () { var ok = r.op[+b.dataset.i] === r.key; if (ok) { el.querySelector(".gap").innerHTML = esc(r.key); el.querySelector(".gap").className = "gap f"; say(it[1]); } pick(b, ok, function () { n++; step(); }); }; });
      } else if (r.t === "listen") {
        el.innerHTML = head() + '<div class="oq"><small>Eshit va to‘g‘ri tarjimani tanla</small><button class="osp" aria-label="Eshitish">🔊</button></div>' + mon() + '<div class="oo">' + r.op.map(function (o, i) { return '<button class="ob" data-i="' + i + '">' + esc(o) + "</button>"; }).join("") + "</div>";
        el.querySelector(".osp").onclick = function () { say(it[1]); }; setTimeout(function () { say(it[1]); }, 250);
        el.querySelectorAll(".ob").forEach(function (b) { b.onclick = function () { pick(b, r.op[+b.dataset.i] === r.key, function () { n++; step(); }); }; });
      } else {
        var ls = sh(r.key.split("")), got = "";
        el.innerHTML = head() + '<div class="oq"><small>Harflarni to‘g‘ri tartibda bos</small><h2>' + esc(it[2]) + '</h2><div class="ol"></div></div>' + mon() + '<div class="oo"></div>';
        var box = el.querySelector(".ol"), bar = el.querySelector(".oo");
        ls.forEach(function (ch) { var b = document.createElement("button"); b.className = "ob"; b.style.minWidth = "58px"; b.textContent = ch; bar.appendChild(b);
          b.onclick = function () {
            if (r.key[got.length].toLowerCase() === ch.toLowerCase()) { got += ch; b.style.visibility = "hidden"; var i = document.createElement("i"); i.textContent = ch; box.appendChild(i);
              if (got.length === r.key.length) { good++; var m = el.querySelector(".om"); m.classList.add("hop"); say(it[1]); setTimeout(function () { n++; step(); }, 900); } }
            else { b.classList.remove("no"); void b.offsetWidth; b.classList.add("no"); hearts--; el.querySelector(".ov").textContent = "❤️ " + hearts; if (hearts <= 0) setTimeout(end, 600); }
          }; });
      }
      el.querySelector(".ox").onclick = close;
    }
    function end() {
      var win = hearts > 0;
      el.innerHTML = head().replace('style="width:' + Math.round(n / R.length * 100) + '%"', 'style="width:100%"') + '<div class="oend"><big>' + (win ? "🎉" : "💪") + "</big><h1>" + (win ? "Barakalla!" : "Yana urinib ko‘r!") + "</h1><div style=\"font-size:20px\">" + good + " / " + R.length + " to‘g‘ri</div></div>" + mon() + '<div class="oo"><button class="og">' + (win ? "Tayyor ✔" : "Qayta ▶") + "</button></div>";
      el.querySelector(".ox").onclick = close; el.querySelector(".og").onclick = function () { close(); if (!win) open(); };
    }
    step();
  }
  window.oyinOpen = open;
  function inject() {
    try {
      var u = document.querySelector("#app .unit");
      if (u && document.querySelector("#app .path") && !document.querySelector("#app .oy-card") && pool().length >= 3) {
        var c = document.createElement("div"); c.className = "oy-card"; c.innerHTML = "<b>🎮 Tez o‘yin</b><span>O‘ynash ▶</span>"; c.onclick = open;
        var s = document.querySelector("#app .sh-card"); (s || u).parentNode.insertBefore(c, (s || u).nextSibling);
      }
    } catch (e) {}
  }
  var _home = window.home;
  window.home = function () { var r = _home.apply(this, arguments); inject(); return r; };
  inject();
})();
